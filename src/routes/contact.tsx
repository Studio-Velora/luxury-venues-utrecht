import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, LoaderCircle, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Reveal } from "@/components/site/Reveal";
import { MapEmbed } from "@/components/site/MapEmbed";
import { Field, FormSuccess, RecaptchaNotice, areaClass, fieldClass, type FormErrors } from "@/components/site/FormBits";
import { CONTACT } from "@/content/site";
import { getRecaptchaToken } from "@/lib/recaptcha";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact",
      description:
        "Neem contact op met Luxury Venues Utrecht via info@luxuryvenues.nl of het contactformulier. Wij reageren binnen 1 werkdag.",
    }),
  component: ContactPage,
});

const SUBJECTS = ["Bruiloft", "Zakelijk evenement", "Feest", "Bezichtiging", "Catering", "Overig"];

function ContactPage() {
  const [subject, setSubject] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const err: FormErrors = {};
    if (String(fd.get("name") ?? "").trim().length < 2) err.name = "Vul uw naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fd.get("email") ?? "").trim())) err.email = "Vul een geldig e-mailadres in.";
    if (!subject) err.subject = "Kies een onderwerp.";
    if (String(fd.get("message") ?? "").trim().length < 10) err.message = "Schrijf een bericht (minimaal 10 tekens).";
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    try {
      const recaptchaToken = await getRecaptchaToken("contact");
      if (!recaptchaToken) throw new Error("reCAPTCHA kon niet worden uitgevoerd");

      const response = await fetch("https://xqizhrzjwqoxlxnjufrh.supabase.co/functions/v1/send-contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(fd.get("name") ?? "").trim(),
          email: String(fd.get("email") ?? "").trim(),
          phone: String(fd.get("phone") ?? "").trim(),
          subject,
          message: String(fd.get("message") ?? "").trim(),
          recaptchaToken,
        }),
      });

      if (!response.ok) throw new Error(`Versturen mislukt met status ${response.status}`);

      setDone(true);
      toast.success("Bericht verzonden", { description: "Wij reageren binnen 1 werkdag." });
    } catch {
      setErrors({
        form: "Er is iets misgegaan. Probeer het opnieuw of mail ons direct op info@luxuryvenues.nl",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
    <div className="pb-20 pt-40 md:pt-48">
      <div className="container-lux">
        <Reveal className="max-w-3xl">
          <p className="eyebrow mb-6">Contact</p>
          <h1 className="text-5xl text-foreground md:text-7xl">Laten Wij Kennismaken</h1>
          <div className="gold-rule mt-8 w-28" />
          <p className="mt-8 text-lg text-muted-foreground">
            Heeft u een vraag, wilt u een bezichtiging plannen of uw evenement bespreken? Wij horen graag van u.
          </p>
        </Reveal>
      </div>
    </div>

    <section className="section-y bg-cream">
      <div className="container-lux">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Reveal className="space-y-10">
            <div className="flex gap-5">
              <Mail className="mt-1 size-5 text-gold" strokeWidth={1.3} aria-hidden />
              <div>
                <p className="eyebrow text-[0.6rem] text-muted-foreground">E-mail</p>
                <a href={`mailto:${CONTACT.email}`} className="link-gold mt-2 inline-block font-display text-2xl text-foreground">
                  {CONTACT.email}
                </a>
              </div>
            </div>
            <div className="flex gap-5">
              <MapPin className="mt-1 size-5 text-gold" strokeWidth={1.3} aria-hidden />
              <div>
                <p className="eyebrow text-[0.6rem] text-muted-foreground">Locatie</p>
                <p className="mt-2 font-display text-2xl text-foreground">
                  {CONTACT.address}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{CONTACT.postalCode} {CONTACT.city}</p>
                <p className="mt-1 text-sm text-muted-foreground">Bezichtiging uitsluitend op afspraak</p>
              </div>
            </div>
            <div className="flex gap-5">
              <Clock className="mt-1 size-5 text-gold" strokeWidth={1.3} aria-hidden />
              <div>
                <p className="eyebrow text-[0.6rem] text-muted-foreground">Reactietijd</p>
                <p className="mt-2 font-display text-2xl text-foreground">Wij reageren binnen 1 werkdag</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            {done ? (
              <FormSuccess title="Dank u wel voor uw bericht">
                <p>Wij reageren binnen 1 werkdag op uw bericht.</p>
              </FormSuccess>
            ) : (
              <>
                <form onSubmit={onSubmit} className="grid gap-8 border border-border bg-card p-8 shadow-sm md:grid-cols-2 md:p-12" noValidate>
                  <Field label="Naam" htmlFor="c-name" error={errors.name}>
                    <Input id="c-name" name="name" autoComplete="name" maxLength={100} className={fieldClass} />
                  </Field>
                  <Field label="E-mailadres" htmlFor="c-email" error={errors.email}>
                    <Input id="c-email" name="email" type="email" autoComplete="email" maxLength={255} className={fieldClass} />
                  </Field>
                  <Field label="Telefoonnummer" htmlFor="c-phone">
                    <Input id="c-phone" name="phone" type="tel" autoComplete="tel" maxLength={20} className={fieldClass} />
                  </Field>
                  <Field label="Onderwerp" htmlFor="c-subject" error={errors.subject}>
                    <Select value={subject} onValueChange={setSubject}>
                      <SelectTrigger id="c-subject" className={fieldClass}>
                        <SelectValue placeholder="Kies een onderwerp" />
                      </SelectTrigger>
                      <SelectContent>
                        {SUBJECTS.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Bericht" htmlFor="c-message" error={errors.message} className="md:col-span-2">
                    <Textarea id="c-message" name="message" maxLength={2000} className={areaClass} />
                  </Field>
                  <div className="flex flex-col gap-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
                    <RecaptchaNotice />
                    <Button type="submit" variant="gold" size="lg" disabled={busy} aria-busy={busy}>
                      {busy && <LoaderCircle className="animate-spin" aria-hidden />}
                      {busy ? "Versturen..." : "Verstuur Bericht"}
                    </Button>
                  </div>
                </form>
                {errors.form && (
                  <p className="mt-4 text-sm text-destructive" role="alert">
                    {errors.form}
                  </p>
                )}
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>

    <section className="section-y">
      <div className="container-lux">
        <Reveal>
          <MapEmbed />
        </Reveal>
      </div>
    </section>
    </>
  );
}
