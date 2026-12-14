import { useState, useEffect, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard, authErrorMessage } from "@/components/site/AuthCard";
import { Field, fieldClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    ...seo({ title: "Nieuw wachtwoord instellen", description: "Stel een nieuw wachtwoord in voor uw Luxury Venues account." }),
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Supabase verwerkt het recovery token uit de URL hash automatisch
    // en triggert PASSWORD_RECOVERY event — daarna is de sessie actief
    const { data: { subscription } } = getSupabase().auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") {
        setReady(true);
      }
    });

    // Fallback: als de pagina al een sessie heeft (token al verwerkt)
    getSupabase().auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password.length < 8) { setError("Wachtwoord moet minimaal 8 tekens zijn."); return; }
    if (password !== confirm) { setError("Wachtwoorden komen niet overeen."); return; }
    setError("");
    setBusy(true);
    const { error } = await getSupabase().auth.updateUser({ password });
    setBusy(false);
    if (error) { setError(authErrorMessage(error.message)); return; }
    navigate({ to: "/account" });
  }

  if (!ready) {
    return (
      <AuthCard eyebrow="Mijn Account" title="Wachtwoord instellen">
        <p className="text-center text-muted-foreground">Link wordt geverifieerd…</p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      eyebrow="Mijn Account"
      title="Nieuw wachtwoord instellen"
      subtitle="Kies een nieuw wachtwoord voor uw account."
    >
      <form onSubmit={onSubmit} className="space-y-6" noValidate>
        <Field label="Nieuw wachtwoord" htmlFor="rp-password" error={error}>
          <Input
            id="rp-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass}
            placeholder="Minimaal 8 tekens"
          />
        </Field>
        <Field label="Herhaal wachtwoord" htmlFor="rp-confirm">
          <Input
            id="rp-confirm"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={fieldClass}
          />
        </Field>
        <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>
          {busy ? "Opslaan…" : "Wachtwoord opslaan"}
        </Button>
      </form>
    </AuthCard>
  );
}
