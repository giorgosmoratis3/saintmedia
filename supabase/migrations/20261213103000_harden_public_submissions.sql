BEGIN;
CREATE TABLE IF NOT EXISTS public.pending_push_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 kind text NOT NULL CHECK (kind IN ('collaboration_requests','contact_submissions','newsletter_subscribers')),
 created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.pending_push_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.pending_push_events FROM PUBLIC, anon, authenticated;
CREATE OR REPLACE FUNCTION public.validate_public_submission() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE recent_count integer; identity_count integer; identity_key text;
BEGIN
 NEW.created_at := now();
 NEW.id := gen_random_uuid();
 NEW.email := nullif(lower(btrim(NEW.email)), '');
 IF NEW.email IS NOT NULL AND (length(NEW.email)>254 OR NEW.email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$') THEN
   RAISE EXCEPTION 'Invalid email' USING ERRCODE='22023';
 END IF;
 IF TG_TABLE_NAME = 'newsletter_subscribers' THEN
   IF NEW.email IS NULL THEN RAISE EXCEPTION 'Email required' USING ERRCODE='22023'; END IF;
 ELSE
   NEW.is_read := false;
   NEW.name := nullif(btrim(NEW.name),'');
   NEW.phone := nullif(btrim(NEW.phone),'');
   NEW.message := nullif(btrim(NEW.message),'');
   IF length(NEW.name)>100 OR length(NEW.phone)>40 OR length(NEW.message)>2000 THEN RAISE EXCEPTION 'Invalid submission length' USING ERRCODE='22023'; END IF;
   IF TG_TABLE_NAME='contact_submissions' THEN
     IF NEW.name IS NULL OR NEW.email IS NULL OR NEW.message IS NULL OR length(NEW.business)>200 THEN RAISE EXCEPTION 'Invalid contact submission' USING ERRCODE='22023'; END IF;
   ELSE
     NEW.service_type := btrim(NEW.service_type);
     IF NEW.service_type IS NULL OR length(NEW.service_type) NOT BETWEEN 1 AND 120 OR (NEW.email IS NULL AND (NEW.phone IS NULL OR length(NEW.phone)<4)) THEN RAISE EXCEPTION 'Invalid collaboration request' USING ERRCODE='22023'; END IF;
   END IF;
 END IF;
 PERFORM pg_advisory_xact_lock(hashtext('saintmedia_submission_' || TG_TABLE_NAME));
 EXECUTE format('SELECT count(*) FROM public.%I WHERE created_at > now() - interval ''1 minute''', TG_TABLE_NAME) INTO recent_count;
 IF recent_count >= 30 THEN RAISE EXCEPTION 'Too many submissions. Try again later.' USING ERRCODE='P0001'; END IF;
 IF TG_TABLE_NAME <> 'newsletter_subscribers' THEN
   identity_key := coalesce(NEW.email, NEW.phone);
   EXECUTE format('SELECT count(*) FROM public.%I WHERE created_at > now() - interval ''10 minutes'' AND coalesce(lower(email),phone) = $1', TG_TABLE_NAME) INTO identity_count USING identity_key;
   IF identity_count >= 3 THEN RAISE EXCEPTION 'Too many submissions. Try again later.' USING ERRCODE='P0001'; END IF;
 END IF;
 RETURN NEW;
END $$;
CREATE OR REPLACE FUNCTION public.enqueue_submission_push() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 DELETE FROM public.pending_push_events WHERE created_at < now() - interval '24 hours';
 INSERT INTO public.pending_push_events(kind) VALUES (TG_TABLE_NAME);
 RETURN NEW;
END $$;
CREATE OR REPLACE FUNCTION public.claim_submission_push_events() RETURNS TABLE(kind text)
LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
 DELETE FROM public.pending_push_events e
 WHERE e.id IN (SELECT p.id FROM public.pending_push_events p WHERE p.created_at >= now()-interval '24 hours' ORDER BY p.created_at LIMIT 10 FOR UPDATE SKIP LOCKED)
 RETURNING e.kind;
$$;
REVOKE ALL ON FUNCTION public.validate_public_submission() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.enqueue_submission_push() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.claim_submission_push_events() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.claim_submission_push_events() TO service_role;
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY['collaboration_requests','contact_submissions','newsletter_subscribers'] LOOP
   EXECUTE format('DROP TRIGGER IF EXISTS saint_validate_submission ON public.%I',t);
   EXECUTE format('CREATE TRIGGER saint_validate_submission BEFORE INSERT ON public.%I FOR EACH ROW EXECUTE FUNCTION public.validate_public_submission()',t);
   EXECUTE format('DROP TRIGGER IF EXISTS saint_enqueue_submission ON public.%I',t);
   EXECUTE format('CREATE TRIGGER saint_enqueue_submission AFTER INSERT ON public.%I FOR EACH ROW EXECUTE FUNCTION public.enqueue_submission_push()',t);
 END LOOP;
END $$;
REVOKE TRUNCATE, TRIGGER, REFERENCES ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
COMMIT;