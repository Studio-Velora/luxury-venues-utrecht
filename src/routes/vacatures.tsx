import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Field, FormSuccess, RecaptchaNotice, areaClass, fieldClass, type FormErrors } from "@/components/site/FormBits";
import { getRecaptchaToken } from "@/lib/recaptcha";
import { seo } from "@/lib/seo";
import heroImg from "@/assets/over-ons.jpg";

export const Route = createFileRoute("/vacatures")({
  head: () =>
    seo({
      title: "Vacatures",
      description:
        "Werken bij Luxury Venues Utrecht: bekijk vacatures voor eventcoördinator, gastheer of gastvrouw en keukenhulp en solliciteer direct.",
    }),
  component: VacaturesPage,
});

const JOBS = [
  {
    title: "Eventcoördinator",
    hours: "32 tot 40 uur per week",
    text: "Als eventcoördinator bent u het vaste aanspreekpunt voor bruidsparen en zakelijke klanten. U vertaalt wensen naar een draaiboek, stuurt leveranciers aan en bent op de dag zelf de rust in de zaal.",
    points: ["Minimaal drie jaar ervaring in events of hospitality", "Uitstekende communicatieve vaardigheden in Nederlands en Engels", "Flexibel inzetbaar, ook in weekenden"],
  },
  {
    title: "Gastheer / Gastvrouw",
    hours: "16 tot 32 uur per week",
    text: "U ontvangt onze gasten met warmte en verfijning. Van champagne-ontvangst tot uitgeserveerd diner: u zorgt dat iedere gast zich bijzonder voelt.",
    points: ["Ervaring in de horeca is een pré", "Representatief en servicegericht", "Beschikbaar op avonden en in weekenden"],
  },
  {
    title: "Keukenhulp",
    hours: "24 tot 38 uur per week",
    text: "U ondersteunt onze keukenbrigade bij de voorbereiding en uitgifte van gerechten voor evenementen tot 750 gasten. Een ideale plek om te groeien in een professionele keuken.",
    points: ["Kennis van HACCP is een pré", "Nauwkeurig en stressbestendig", "Leergierig en een teamspeler"],
  },
];

function VacaturesPage() {
  const [role, setRole] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const err: FormErrors = {};
    if (!role) err.role = "Kies een functie.";
    if (String(fd.get("name") ?? "").trim().length < 2) err.name = "Vul uw naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fd.get("email") ?? "").trim())) err.email = "Vul een geldig e-mailadres in.";
    if (String(fd.get("motivation") ?? "").trim().length < 20) err.motivation = "Schrijf een korte motivatie (minimaal 20 tekens).";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    await getRecaptchaToken("vacature");
    setBusy(false);
    setDone(true);
    toast.success("Sollicitatie ontvangen");
  }

  return (
    <>
      <PageHero eyebrow="Vacatures" title="Werken Bij Luxury Venues" subtitle="Word onderdeel van een team dat elke dag werkt aan de mooiste momenten in het leven van anderen." image={heroImg} size="compact" />

      <section className="section-y bg-background">
        <div className="container-lux">
          <SectionHeading eyebrow="Openstaande functies" title="Huidige vacatures" />
          <div className="mt-16 space-y-6">
            {JOBS.map((j, i) => (
              <Reveal key={j.title} delay={i * 0.08}>
                <article className="grid gap-8 border border-border bg-card p-8 transition-colors duration-700 hover:border-gold/50 md:grid-cols-[1fr_1.4fr] md:p-12">
                  <div>
                    <h3 className="text-4xl text-foreground">{j.title}</h3>
                    <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="size-4 text-gold" aria-hidden /> {j.hours}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4 text-gold" aria-hidden /> Utrecht
                    </p>
                  </div>
                  <div>
                    <p className="leading-relaxed text-muted-foreground">{j.text}</p>
                    <ul className="mt-6 space-y-2 text-sm text-foreground/85">
                      {j.points.map((p) => (
                        <li key={p} className="flex items-center gap-3">
                          <span className="h-px w-4 bg-gold" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-cream" id="solliciteren">
        <div className="container-lux max-w-3xl">
          <SectionHeading eyebrow="Solliciteren" title="Solliciteer direct" text="Wij reageren binnen vijf werkdagen op iedere sollicitatie." />
          <div className="mt-16">
            {done ? (
              <FormSuccess title="Dank voor uw sollicitatie">
                <p>Wij hebben uw sollicitatie ontvangen en nemen binnen vijf werkdagen contact met u op.</p>
              </FormSuccess>
            ) : (
              <form onSubmit={onSubmit} className="bg-card border border-border shadow-sm grid gap-8 p-8 md:grid-cols-2 md:p-12" noValidate>
                <Field label="Functie" htmlFor="role" error={errors.role} className="md:col-span-2">
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger id="role" className={fieldClass}>
                      <SelectValue placeholder="Kies een functie" />
                    </SelectTrigger>
                    <SelectContent>
                      {JOBS.map((j) => (
                        <SelectItem key={j.title} value={j.title}>
                          {j.title}
                        </SelectItem>
                      ))}
                      <SelectItem value="Open sollicitatie">Open sollicitatie</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Naam" htmlFor="name" error={errors.name}>
                  <Input id="name" name="name" autoComplete="name" maxLength={100} className={fieldClass} />
                </Field>
                <Field label="E-mailadres" htmlFor="email" error={errors.email}>
                  <Input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={fieldClass} />
                </Field>
                <Field label="Telefoonnummer" htmlFor="phone" className="md:col-span-2">
                  <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} className={fieldClass} />
                </Field>
                <Field label="Motivatie" htmlFor="motivation" error={errors.motivation} className="md:col-span-2">
                  <Textarea id="motivation" name="motivation" maxLength={2000} className={areaClass} placeholder="Vertel ons waarom u bij Luxury Venues wilt werken" />
                </Field>
                <div className="flex flex-col gap-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <RecaptchaNotice />
                  <Button type="submit" variant="gold" size="lg" disabled={busy}>
                    Verstuur Sollicitatie
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
