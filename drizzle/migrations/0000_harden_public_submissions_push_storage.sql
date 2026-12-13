DROP POLICY IF EXISTS "Anyone can submit collaboration requests" ON public.collaboration_requests;
CREATE POLICY "Anyone can submit collaboration requests" ON public.collaboration_requests FOR INSERT TO anon, authenticated
WITH CHECK (is_read = false AND length(btrim(service_type)) BETWEEN 1 AND 120 AND (email IS NOT NULL OR phone IS NOT NULL));

DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact form" ON public.contact_submissions FOR INSERT TO anon, authenticated
WITH CHECK (is_read = false AND length(btrim(name)) BETWEEN 1 AND 100 AND length(btrim(message)) BETWEEN 1 AND 2000 AND length(email) BETWEEN 3 AND 254);

DROP POLICY IF EXISTS "Anyone can subscribe" ON public.newsletter_subscribers;
CREATE POLICY "Anyone can subscribe" ON public.newsletter_subscribers FOR INSERT TO anon, authenticated
WITH CHECK (length(email) BETWEEN 3 AND 254 AND position('@' in email) > 1);

DROP POLICY IF EXISTS "Partner logos are publicly viewable" ON public.partner_logos;
CREATE POLICY "Visible partner logos are publicly viewable" ON public.partner_logos FOR SELECT
USING (is_visible = true OR public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Anyone can read site content" ON public.site_content;
CREATE POLICY "Anyone can read public site sections" ON public.site_content FOR SELECT
USING (section IN ('footer','services','why_us','contact','portfolio','hero') OR public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Anyone can view portfolio videos" ON storage.objects;

CREATE OR REPLACE FUNCTION public.enqueue_submission_push()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
BEGIN
 DELETE FROM public.pending_push_events WHERE created_at < now() - interval '24 hours';
 IF NOT EXISTS (SELECT 1 FROM public.pending_push_events WHERE kind = TG_TABLE_NAME) THEN
   INSERT INTO public.pending_push_events(kind) VALUES (TG_TABLE_NAME);
 END IF;
 RETURN NEW;
END $function$;