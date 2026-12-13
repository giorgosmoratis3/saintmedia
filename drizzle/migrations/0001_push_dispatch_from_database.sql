CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;
ALTER TABLE public.push_config ADD COLUMN IF NOT EXISTS dispatch_secret text NOT NULL DEFAULT encode(extensions.gen_random_bytes(32),'hex');

CREATE OR REPLACE FUNCTION public.dispatch_submission_push()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
DECLARE s text;
BEGIN
 SELECT dispatch_secret INTO s FROM public.push_config WHERE id = 'vapid';
 IF s IS NOT NULL THEN
   PERFORM net.http_post(
     url := 'https://ngcgmecxrdgvzgzyorjw.supabase.co/functions/v1/send-push',
     headers := jsonb_build_object('Content-Type','application/json','x-dispatch-secret', s),
     body := '{}'::jsonb);
 END IF;
 RETURN NULL;
END $function$;
REVOKE EXECUTE ON FUNCTION public.dispatch_submission_push() FROM public, anon, authenticated;

CREATE TRIGGER saint_dispatch_submission AFTER INSERT ON public.collaboration_requests FOR EACH STATEMENT EXECUTE FUNCTION public.dispatch_submission_push();
CREATE TRIGGER saint_dispatch_submission AFTER INSERT ON public.contact_submissions FOR EACH STATEMENT EXECUTE FUNCTION public.dispatch_submission_push();
CREATE TRIGGER saint_dispatch_submission AFTER INSERT ON public.newsletter_subscribers FOR EACH STATEMENT EXECUTE FUNCTION public.dispatch_submission_push();