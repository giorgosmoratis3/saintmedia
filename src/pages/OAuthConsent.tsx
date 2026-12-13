import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type OAuthResult = { data: any; error: { message: string } | null };
type OAuthApi = {
  getAuthorizationDetails: (id: string) => Promise<OAuthResult>;
  approveAuthorization: (id: string) => Promise<OAuthResult>;
  denyAuthorization: (id: string) => Promise<OAuthResult>;
};
const oauth = () => (supabase.auth as unknown as { oauth: OAuthApi }).oauth;

const card = "max-w-md w-full rounded-3xl bg-white/10 backdrop-blur-[60px] border border-white/20 p-8 text-white";

export default function OAuthConsent() {
  const [params] = useSearchParams();
  const authorizationId = params.get("authorization_id") ?? "";
  const [details, setDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!authorizationId) return setError("Λείπει το αίτημα σύνδεσης.");
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        const next = window.location.pathname + window.location.search;
        window.location.href = "/admin-auth?next=" + encodeURIComponent(next);
        return;
      }
      try {
        const { data, error } = await oauth().getAuthorizationDetails(authorizationId);
        if (!active) return;
        if (error) return setError(error.message);
        const immediate = data?.redirect_url ?? data?.redirect_to;
        if (immediate && !data?.client) { window.location.href = immediate; return; }
        setDetails(data);
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : "Άγνωστο σφάλμα");
      }
    })();
    return () => { active = false; };
  }, [authorizationId]);

  async function decide(approve: boolean) {
    setBusy(true);
    try {
      const { data, error } = approve
        ? await oauth().approveAuthorization(authorizationId)
        : await oauth().denyAuthorization(authorizationId);
      if (error) { setBusy(false); return setError(error.message); }
      const target = data?.redirect_url ?? data?.redirect_to;
      if (!target) { setBusy(false); return setError("Δεν επιστράφηκε διεύθυνση επιστροφής."); }
      window.location.href = target;
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : "Άγνωστο σφάλμα");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#1a1a1a] p-4">
      <div className={card}>
        {error ? (
          <p>Δεν ήταν δυνατή η φόρτωση του αιτήματος: {error}</p>
        ) : !details ? (
          <p>Φόρτωση…</p>
        ) : (
          <>
            <h1 className="text-2xl font-semibold mb-3">Σύνδεση του {details.client?.name ?? "εφαρμογής"}</h1>
            <p className="text-white/70 mb-6">Η εφαρμογή θα μπορεί να χρησιμοποιεί το SaintMedia εκ μέρους σου.</p>
            <div className="flex gap-3">
              <button disabled={busy} onClick={() => decide(true)} className="flex-1 rounded-xl bg-blue-600 py-2 font-medium disabled:opacity-50">Έγκριση</button>
              <button disabled={busy} onClick={() => decide(false)} className="flex-1 rounded-xl bg-white/10 py-2 font-medium disabled:opacity-50">Απόρριψη</button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
