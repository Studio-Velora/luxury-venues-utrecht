import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard, authErrorMessage, safeRedirect } from "@/components/site/AuthCard";
import { Field, fieldClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
  }),
  head: () => ({
    ...seo({ title: "Inloggen", description: "Log in op uw persoonlijke portaal van Luxury Venues Utrecht om uw boekingen en contracten te bekijken." }),
  }),
  component: LoginPage,
});

function LoginPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate({ to: safeRedirect(redirect), replace: true });
  }, [user, loading, redirect, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Vul uw e-mailadres en wachtwoord in.");
      return;
    }
    setBusy(true);
    const { error } = await getSupabase().auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) {
      setError(authErrorMessage(error.message));
      return;
    }
    toast.success("Welkom terug");
    navigate({ to: safeRedirect(redirect), replace: true });
  }

  return (
    <AuthCard
      eyebrow="Mijn Account"
      title="Inloggen"
      subtitle="Toegang tot uw boekingen, contracten en profiel."
      footer={
        <>
          Nog geen account?{" "}
          <Link to="/registreren" className="link-gold text-gold">
            Registreren
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-8" noValidate>
        <Field label="E-mailadres" htmlFor="l-email">
          <Input id="l-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
        </Field>
        <Field label="Wachtwoord" htmlFor="l-password">
          <Input id="l-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={fieldClass} />
        </Field>
        <div className="flex justify-end">
          <Link to="/wachtwoord-vergeten" className="text-xs text-muted-foreground transition-colors hover:text-gold-light">
            Wachtwoord vergeten?
          </Link>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>
          {busy ? "Bezig met inloggen" : "Inloggen"}
        </Button>
      </form>
    </AuthCard>
  );
}
