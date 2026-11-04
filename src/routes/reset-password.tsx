import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard, authErrorMessage } from "@/components/site/AuthCard";
import { Field, fieldClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    ...seo({ title: "Nieuw wachtwoord", description: "Stel een nieuw wachtwoord in voor uw Luxury Venues account." }),
  }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setReady(true);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password.length < 8) return setError("Minimaal 8 tekens.");
    if (password !== confirm) return setError("De wachtwoorden komen niet overeen.");
    setBusy(true);
    const { error } = await getSupabase().auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(authErrorMessage(error.message));
    toast.success("Uw wachtwoord is gewijzigd");
    navigate({ to: "/account", replace: true });
  }

  return (
    <AuthCard
      eyebrow="Mijn Account"
      title="Nieuw wachtwoord"
      footer={
        <Link to="/login" className="link-gold text-gold">
          Terug naar inloggen
        </Link>
      }
    >
      {ready ? (
        <form onSubmit={onSubmit} className="space-y-8" noValidate>
          <Field label="Nieuw wachtwoord" htmlFor="n-password">
            <Input id="n-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className={fieldClass} />
          </Field>
          <Field label="Herhaal wachtwoord" htmlFor="n-confirm" error={error}>
            <Input id="n-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={fieldClass} />
          </Field>
          <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>
            Wachtwoord Opslaan
          </Button>
        </form>
      ) : (
        <p className="text-center text-sm text-muted-foreground">
          Open deze pagina via de link in de e-mail die u van ons heeft ontvangen. Is de link verlopen?{" "}
          <Link to="/wachtwoord-vergeten" className="link-gold text-gold">
            Vraag een nieuwe aan
          </Link>
          .
        </p>
      )}
    </AuthCard>
  );
}
