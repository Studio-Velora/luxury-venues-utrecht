import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, ShieldOff, Smartphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getSupabase } from "@/lib/supabase";
import { fieldClass, Field } from "@/components/site/FormBits";

export const Route = createFileRoute("/account/beveiliging")({
  component: BeveiligingPage,
});

type Step = "overview" | "enroll-qr" | "enroll-verify" | "unenroll-confirm";

function BeveiligingPage() {
  const [step, setStep] = useState<Step>("overview");
  const [factors, setFactors] = useState<{ id: string; friendly_name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrollData, setEnrollData] = useState<{ factorId: string; qr: string; secret: string } | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function laadFactors() {
    const { data } = await getSupabase().auth.mfa.listFactors();
    setFactors(data?.totp ?? []);
    setLoading(false);
  }

  useEffect(() => { laadFactors(); }, []);

  async function startInschrijving() {
    setBusy(true);
    setError("");
    const { data, error } = await getSupabase().auth.mfa.enroll({ factorType: "totp", friendlyName: "Authenticator" });
    setBusy(false);
    if (error || !data) { setError(error?.message ?? "Kon 2FA niet starten"); return; }
    setEnrollData({ factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
    setStep("enroll-qr");
  }

  async function verifyEnroll() {
    if (!enrollData) return;
    setBusy(true);
    setError("");
    const { data: challenge, error: ce } = await getSupabase().auth.mfa.challenge({ factorId: enrollData.factorId });
    if (ce || !challenge) { setBusy(false); setError(ce?.message ?? "Fout"); return; }
    const { error: ve } = await getSupabase().auth.mfa.verify({
      factorId: enrollData.factorId,
      challengeId: challenge.id,
      code: code.replace(/\s/g, ""),
    });
    setBusy(false);
    if (ve) { setError("Onjuiste code. Probeer het opnieuw."); return; }
    toast.success("Tweestapsverificatie ingeschakeld");
    setCode("");
    setEnrollData(null);
    setStep("overview");
    laadFactors();
  }

  async function uitschrijven(factorId: string) {
    setBusy(true);
    const { error } = await getSupabase().auth.mfa.unenroll({ factorId });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Tweestapsverificatie uitgeschakeld");
    laadFactors();
    setStep("overview");
  }

  const heeftTotp = factors.length > 0;

  return (
    <div className="max-w-xl">
      <p className="eyebrow text-[0.58rem]">Mijn Account</p>
      <h1 className="mt-4 font-display text-5xl font-normal text-foreground">Beveiliging</h1>

      {loading ? (
        <p className="mt-10 text-muted-foreground">Laden…</p>
      ) : step === "overview" ? (
        <div className="mt-10 border border-border rounded-none bg-card p-8">
          <div className="flex items-center gap-3 mb-6">
            {heeftTotp ? (
              <ShieldCheck className="size-7 text-gold shrink-0" />
            ) : (
              <ShieldOff className="size-7 text-muted-foreground shrink-0" />
            )}
            <div>
              <p className="font-medium text-foreground">Tweestapsverificatie</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {heeftTotp
                  ? "Ingeschakeld — uw account is extra beveiligd."
                  : "Uitgeschakeld — schakel 2FA in voor extra beveiliging."}
              </p>
            </div>
          </div>

          {heeftTotp ? (
            <div className="space-y-4">
              {factors.map((f) => (
                <div key={f.id} className="flex items-center justify-between gap-4 py-3 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Smartphone className="size-4 text-muted-foreground" />
                    {f.friendly_name}
                  </div>
                  <Button variant="goldOutline" size="sm" onClick={() => uitschrijven(f.id)} disabled={busy}>
                    Verwijderen
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <Button variant="gold" size="lg" onClick={startInschrijving} disabled={busy} className="mt-2">
              {busy ? "Bezig…" : "2FA inschakelen"}
            </Button>
          )}
        </div>
      ) : step === "enroll-qr" && enrollData ? (
        <div className="mt-10 border border-border bg-card p-8">
          <h2 className="font-display text-2xl font-normal text-foreground">Scan de QR-code</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Open uw authenticator-app (bijv. Google Authenticator of Authy) en scan de onderstaande QR-code.
          </p>
          <div className="mt-6 flex justify-center">
            <img src={enrollData.qr} alt="2FA QR-code" className="size-48 border border-border p-2 bg-white" />
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Geen QR-scanner? Voer deze sleutel handmatig in:
          </p>
          <p className="mt-1 text-center font-mono text-xs tracking-widest text-foreground break-all">
            {enrollData.secret}
          </p>
          <div className="mt-8 flex gap-3">
            <Button variant="gold" size="lg" className="flex-1" onClick={() => setStep("enroll-verify")}>
              Volgende
            </Button>
            <Button variant="goldOutline" size="lg" onClick={() => { setStep("overview"); setEnrollData(null); }}>
              Annuleer
            </Button>
          </div>
        </div>
      ) : step === "enroll-verify" && enrollData ? (
        <div className="mt-10 border border-border bg-card p-8">
          <h2 className="font-display text-2xl font-normal text-foreground">Code bevestigen</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Voer de 6-cijferige code in die uw authenticator-app toont.
          </p>
          <div className="mt-6">
            <Field label="Verificatiecode" htmlFor="totp-code" error={error}>
              <Input
                id="totp-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(e) => { setCode(e.target.value); setError(""); }}
                className={fieldClass}
                placeholder="123456"
                autoFocus
              />
            </Field>
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="gold" size="lg" className="flex-1" onClick={verifyEnroll} disabled={busy || code.replace(/\s/g, "").length < 6}>
              {busy ? "Verifiëren…" : "Bevestigen"}
            </Button>
            <Button variant="goldOutline" size="lg" onClick={() => setStep("enroll-qr")}>
              Terug
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
