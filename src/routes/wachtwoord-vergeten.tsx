import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard, authErrorMessage } from "@/components/site/AuthCard";
import { Field, fieldClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/wachtwoord-vergeten")({
  head: () => ({
    ...seo({ title: "Wachtwoord vergeten", description: "Vraag een link aan om het wachtwoord van uw Luxury Venues account opnieuw in te stellen." }),
  }),
  component: ForgotPage,
});

function ForgotPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Vul een geldig e-mailadres in.");
      return;
    }
    setBusy(true);
    const { error } = await getSupabase().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    if (error) {
      setError(authErrorMessage(error.message));
      return;
    }
    setSent(true);
  }

  return (
    <AuthCard
      eyebrow="Mijn Account"
      title="Wachtwoord vergeten"
      subtitle={sent ? undefined : "Wij sturen u een link om een nieuw wachtwoord in te stellen."}
      footer={
        <Link to="/login" className="link-gold text-gold">
          Terug naar inloggen
        </Link>
      }
    >
      {sent ? (
        <p className="text-center text-muted-foreground" role="status">
          Als er een account bestaat voor <strong className="text-foreground">{email}</strong>, ontvangt u binnen enkele minuten een
          e-mail met een link om uw wachtwoord opnieuw in te stellen.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-8" noValidate>
          <Field label="E-mailadres" htmlFor="f-email" error={error}>
            <Input id="f-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
          </Field>
          <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>
            Verstuur Link
          </Button>
        </form>
      )}
    </AuthCard>
  );
}
