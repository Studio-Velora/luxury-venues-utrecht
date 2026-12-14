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

  // MFA stap
  const [mfaStep, setMfaStep] = useState(false);
  const [factorId, setFactorId] = useState("");
  const [totpCode, setTotpCode] = useState("");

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

    // Controleer of MFA vereist is
    const { data: aal } = await getSupabase().auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal?.nextLevel === "aal2" && aal.nextLevel !== aal.currentLevel) {
      const { data: factors } = await getSupabase().auth.mfa.listFactors();
      const totp = factors?.totp?.[0];
      if (totp) {
        setFactorId(totp.id);
        setMfaStep(true);
        return;
      }
    }

    toast.success("Welkom terug");
    navigate({ to: safeRedirect(redirect), replace: true });
  }

  async function onMfaVerify(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const { data: challenge, error: ce } = await getSupabase().auth.mfa.challenge({ factorId });
    if (ce || !challenge) { setBusy(false); setError(ce?.message ?? "Fout"); return; }
    const { error: ve } = await getSupabase().auth.mfa.verify({
      factorId,
      challengeId: challenge.id,
      code: totpCode.replace(/\s/g, ""),
    });
    setBusy(false);
    if (ve) { setError("Onjuiste code. Probeer het opnieuw."); return; }
    toast.success("Welkom terug");
    navigate({ to: safeRedirect(redirect), replace: true });
  }

  if (mfaStep) {
    return (
      <AuthCard
        eyebrow="Mijn Account"
        title="Verificatie"
        subtitle="Voer de code in uit uw authenticator-app."
      >
        <form onSubmit={onMfaVerify} className="space-y-8" noValidate>
          <Field label="Verificatiecode" htmlFor="mfa-code" error={error}>
            <Input
              id="mfa-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={totpCode}
              onChange={(e) => { setTotpCode(e.target.value); setError(""); }}
              className={fieldClass}
              placeholder="123456"
              autoFocus
            />
          </Field>
          <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy || totpCode.replace(/\s/g, "").length < 6}>
            {busy ? "Verifiëren…" : "Bevestigen"}
          </Button>
          <button type="button" onClick={() => { setMfaStep(false); setTotpCode(""); setError(""); getSupabase().auth.signOut(); }}
            className="w-full text-center text-xs text-muted-foreground hover:text-gold-dark transition-colors">
            Annuleer en log opnieuw in
          </button>
        </form>
      </AuthCard>
    );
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
          <Link to="/wachtwoord-vergeten" className="text-xs text-muted-foreground transition-colors hover:text-gold-dark">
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
