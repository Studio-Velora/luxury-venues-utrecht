import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/site/Reveal";
import { Field, FormSuccess, RecaptchaNotice, areaClass, fieldClass, type FormErrors } from "@/components/site/FormBits";
import { CONTACT } from "@/content/site";
import { getRecaptchaToken } from "@/lib/recaptcha";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/klachtencommissie")({
  head: () =>
    seo({
      title: "Klachtencommissie",
      description:
        "Niet tevreden? Lees de klachtenprocedure van Luxury Venues Utrecht en dien uw klacht in. Reactie binnen 5 werkdagen.",
    }),
  component: KlachtenPage,
});

const STEPS = [
  { t: "Melding", d: "U dient uw klacht in via het formulier of per e-mail, bij voorkeur binnen veertien dagen na uw evenement." },
  { t: "Ontvangstbevestiging", d: "U ontvangt binnen twee werkdagen een bevestiging met een vast aanspreekpunt." },
  { t: "Inhoudelijke reactie", d: "Binnen 5 werkdagen ontvangt u een inhoudelijke reactie en een voorstel voor een oplossing." },
  { t: "Onafhankelijke beoordeling", d: "Komen wij er samen niet uit, dan kunt u de klacht voorleggen aan een onafhankelijke geschillencommissie." },
];

function KlachtenPage() {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const err: FormErrors = {};
    if (String(fd.get("name") ?? "").trim().length < 2) err.name = "Vul uw naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fd.get("email") ?? "").trim())) err.email = "Vul een geldig e-mailadres in.";
    if (String(fd.get("complaint") ?? "").trim().length < 20) err.complaint = "Omschrijf uw klacht (minimaal 20 tekens).";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    await getRecaptchaToken("klacht");
    setBusy(false);
    setDone(true);
    toast.success("Uw klacht is ontvangen");
  }

  return (
    <>
    <div className="pb-20 pt-40 md:pt-48">
      <div className="container-lux">
        <Reveal className="max-w-3xl">
          <p className="eyebrow mb-6">Klachtencommissie</p>
          <h1 className="text-5xl text-foreground md:text-7xl">Uw Ervaring Telt</h1>
          <div className="gold-rule mt-8 w-28" />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Wij doen er alles aan om uw evenement vlekkeloos te laten verlopen. Bent u toch ergens niet tevreden
            over, dan horen wij dat graag. Iedere klacht wordt vertrouwelijk en zorgvuldig behandeld.
          </p>
        </Reveal>
      </div>
    </div>

    <section className="section-y bg-cream">
      <div className="container-lux">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-4xl text-foreground">De procedure</h2>
            <ol className="mt-10 space-y-8">
              {STEPS.map((s, i) => (
                <Reveal key={s.t} delay={i * 0.08}>
                  <li className="flex gap-6 border-b border-border pb-8">
                    <span className="font-display text-4xl text-gold">{i + 1}</span>
                    <div>
                      <h3 className="text-2xl text-foreground">{s.t}</h3>
                      <p className="mt-2 text-muted-foreground">{s.d}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <p className="mt-10 border-l border-gold pl-6 text-foreground/85">
              Reactietijd: <strong className="font-medium text-gold">binnen 5 werkdagen</strong>. U kunt uw
              klacht ook mailen naar{" "}
              <a href={`mailto:${CONTACT.email}`} className="link-gold text-gold">
                {CONTACT.email}
              </a>
              .
            </p>
          </div>

          <Reveal delay={0.15}>
            {done ? (
              <FormSuccess title="Uw klacht is ontvangen">
                <p>U ontvangt binnen twee werkdagen een bevestiging en binnen 5 werkdagen een inhoudelijke reactie.</p>
              </FormSuccess>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8 border border-border bg-card p-8 shadow-sm md:p-12" noValidate>
                <h2 className="text-3xl text-foreground">Klacht indienen</h2>
                <Field label="Naam" htmlFor="k-name" error={errors.name}>
                  <Input id="k-name" name="name" autoComplete="name" maxLength={100} className={fieldClass} />
                </Field>
                <Field label="E-mailadres" htmlFor="k-email" error={errors.email}>
                  <Input id="k-email" name="email" type="email" autoComplete="email" maxLength={255} className={fieldClass} />
                </Field>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Datum evenement" htmlFor="k-date">
                    <Input id="k-date" name="date" type="date" className={fieldClass} />
                  </Field>
                  <Field label="Boekingsnummer (optioneel)" htmlFor="k-ref">
                    <Input id="k-ref" name="reference" maxLength={50} className={fieldClass} />
                  </Field>
                </div>
                <Field label="Omschrijving van uw klacht" htmlFor="k-complaint" error={errors.complaint}>
                  <Textarea id="k-complaint" name="complaint" maxLength={3000} className={areaClass} />
                </Field>
                <RecaptchaNotice />
                <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>
                  Klacht Versturen
                </Button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
    </>
  );
}
