import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") return new Response(null, { status: 405, headers: corsHeaders });
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Get VAPID keys
    const { data: config, error: configError } = await supabase
      .from("push_config")
      .select("*")
      .eq("id", "vapid")
      .single();

    const provided = req.headers.get("x-dispatch-secret") ?? "";
    if (configError || !config || !config.dispatch_secret || provided.length !== config.dispatch_secret.length || provided !== config.dispatch_secret) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!config.private_key) {
      console.log("No VAPID config found, skipping push notifications");
      return new Response(JSON.stringify({ accepted: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Set VAPID details
    webpush.setVapidDetails(
      "mailto:admin@saintmedia.gr",
      config.public_key,
      config.private_key
    );

    // Get all push subscriptions
    const { data: subscriptions, error: subError } = await supabase
      .from("push_subscriptions")
      .select("*");

    if (subError || !subscriptions || subscriptions.length === 0) {
      console.log("No subscriptions found");
      return new Response(JSON.stringify({ accepted: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Only persisted, server-generated events can produce notifications.
    // Request bodies are intentionally ignored. Concurrent calls claim disjoint batches.
    const { data: events, error: claimError } = await supabase.rpc("claim_submission_push_events");
    if (claimError) throw claimError;
    if (!events?.length) return new Response(JSON.stringify({ accepted: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    const labels: Record<string, string> = {
      collaboration_requests: "Νέο αίτημα συνεργασίας",
      contact_submissions: "Νέο μήνυμα επικοινωνίας",
      newsletter_subscribers: "Νέα εγγραφή στο newsletter",
    };
    const payload = JSON.stringify({
      title: "SaintMedia",
      body: events.length === 1 ? (labels[events[0].kind] || "Νέο αίτημα") : `${events.length} νέες ενημερώσεις`,
    });

    console.log(`Sending push to ${subscriptions.length} subscriptions`);

    const results = await Promise.allSettled(
      subscriptions.map(async (sub) => {
        const pushSubscription = {
          endpoint: sub.endpoint,
          keys: {
            p256dh: sub.p256dh,
            auth: sub.auth,
          },
        };

        try {
          const result = await webpush.sendNotification(pushSubscription, payload);
          console.log(`Push sent to ${sub.id}: status ${result.statusCode}`);
          return { id: sub.id, status: result.statusCode };
        } catch (err: any) {
          console.error(`Failed to send to ${sub.id}:`, err.statusCode, err.body);
          
          // Remove expired/invalid subscriptions
          if (err.statusCode === 410 || err.statusCode === 404) {
            await supabase.from("push_subscriptions").delete().eq("id", sub.id);
            console.log(`Removed expired subscription ${sub.id}`);
          }
          
          return { id: sub.id, error: err.statusCode || String(err) };
        }
      })
    );

    console.log("Push results:", JSON.stringify(results));

    return new Response(JSON.stringify({ accepted: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Unable to process notification." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
