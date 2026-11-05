import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { AuthCard, authErrorMessage } from "@/components/site/AuthCard";
import { Field, FormSuccess, fieldClass, type FormErrors } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/registreren")({
  head: () => seo({ title: "Registreren", description: "Maak een account aan bij Luxury Venues Utrecht en volg uw aanvragen, boekingen en contracten op één plek." }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", passwordConfirm: "", phone: "" });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [busy, setBusy] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const err: FormErrors = {};
    if (form.name.trim().length < 2) err.name = "Vul uw volledige naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = "Vul een geldig e-mailadres in.";
    if (form.password.length < 8) err.password = "Minimaal 8 tekens.";
    if (form.passwordConfirm !== form.password) err.passwordConfirm = "Wachtwoorden komen niet overeen";
    if (form.phone && !/^[+0-9\s()-]{8,20}$/.test(form.phone.trim())) err.phone = "Vul een geldig telefoonnummer in.";
    if (!terms) err.terms = "U dient akkoord te gaan met de voorwaarden.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/account`,
        data: { full_name: form.name.trim(), phone: form.phone.trim() },
      },
    });
    if (error) {
      setBusy(false);
      setErrors({ form: authErrorMessage(error.message) });
      return;
    }
    if (data.session && data.user) {
      await supabase.from("profiles").upsert({ id: data.user.id, full_name: form.name.trim(), phone: form.phone.trim() || null });
      setBusy(false);
      toast.success("Uw account is aangemaakt");
      navigate({ to: "/account", replace: true });
      return;
    }
    setBusy(false);
    setConfirmEmail(form.email.trim());
  }

  if (confirmEmail) {
    return (
      <div className="flex min-h-svh items-center justify-center px-5 pb-20 pt-36">
        <div className="w-full max-w-lg">
          <FormSuccess title="Bedankt voor uw aanmelding!">
            <p>
              U ontvangt een bevestigingsmail op <strong className="text-foreground">{confirmEmail}</strong>.
            </p>
            <p className="mt-3">Klik op de link in de e-mail om uw account te activeren.</p>
            <p className="mt-3">Controleer ook uw spammap als u de e-mail niet ziet.</p>
          </FormSuccess>
        </div>
      </div>
    );
  }

  return (
    <AuthCard
      eyebrow="Mijn Account"
      title="Registreren"
      subtitle="Volg uw aanvragen, boekingen en contracten op één plek."
      footer={
        <>
          Heeft u al een account?{" "}
          <Link to="/login" className="link-gold text-gold">
            Inloggen
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-7" noValidate>
        <Field label="Volledige naam" htmlFor="r-name" error={errors.name}>
          <Input id="r-name" autoComplete="name" value={form.name} onChange={set("name")} maxLength={100} className={fieldClass} />
        </Field>
        <Field label="E-mailadres" htmlFor="r-email" error={errors.email}>
          <Input id="r-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} maxLength={255} className={fieldClass} />
        </Field>
        <Field label="Wachtwoord" htmlFor="r-password" error={errors.password}>
          <Input id="r-password" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} className={fieldClass} />
        </Field>
        <Field label="Wachtwoord herhalen" htmlFor="r-password2" error={errors.passwordConfirm}>
          <Input id="r-password2" type="password" autoComplete="new-password" value={form.passwordConfirm} onChange={set("passwordConfirm")} className={fieldClass} />
        </Field>
        <Field label="Telefoonnummer" htmlFor="r-phone" error={errors.phone}>
          <Input id="r-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} maxLength={20} className={fieldClass} />
        </Field>
        <div className="space-y-2">
          <label htmlFor="r-terms" className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
            <Checkbox id="r-terms" checked={terms} onCheckedChange={(v) => setTerms(v === true)} className="mt-0.5 border-gold/70 data-[state=checked]:bg-gold data-[state=checked]:text-primary-foreground" />
            <span>
              Ik ga akkoord met de{" "}
              <Link to="/algemene-voorwaarden" className="link-gold text-gold">
                algemene voorwaarden
              </Link>{" "}
              en de{" "}
              <Link to="/privacyverklaring" className="link-gold text-gold">
                privacyverklaring
              </Link>
              .
            </span>
          </label>
          {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}
        </div>
        {errors.form && <p role="alert" className="text-sm text-destructive">{errors.form}</p>}
        <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>
          {busy ? "Account wordt aangemaakt" : "Account Aanmaken"}
        </Button>
      </form>
    </AuthCard>
  );
}
