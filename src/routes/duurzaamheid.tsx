import { createFileRoute } from "@tanstack/react-router";
import { Sprout, Zap, Recycle, HandHeart, BadgeCheck } from "lucide-react";

import heroImg from "@/assets/decoratie.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/duurzaamheid")({
  head: () =>
    seo({
      title: "Luxury Sustainability",
      description:
        "Luxe en duurzaamheid gaan samen bij Luxury Venues Utrecht: lokale inkoop, energiebesparing, afvalreductie en betrokkenheid bij de gemeenschap.",
    }),
  component: DuurzaamheidPage,
});

const PILLARS = [
  { icon: Sprout, name: "Lokale Inkoop", text: "Het merendeel van onze ingrediënten komt van boeren, telers en makers uit de regio Utrecht. Kortere ketens, meer smaak en eerlijke prijzen voor producenten.", points: ["Seizoensgebonden menu's", "Vaste regionale leveranciers", "Plantaardige opties op elk menu"] },
  { icon: Zap, name: "Energiebesparing", text: "Onze zalen zijn volledig voorzien van led-verlichting en slimme klimaatregeling. Wij investeren continu in het verlagen van ons energieverbruik.", points: ["Volledig led-verlichting", "Groene stroom", "Slimme klimaatbeheersing per zaal"] },
  { icon: Recycle, name: "Afvalreductie", text: "Van nauwkeurige portieplanning tot afvalscheiding in zeven stromen: wij werken elke dag aan minder verspilling.", points: ["Voedselverspilling actief gemeten", "Geen plastic wegwerpservies", "Herbruikbare decoratie-elementen"] },
  { icon: HandHeart, name: "Gemeenschap", text: "Wij geven terug aan de stad die ons groot maakte. Overgebleven, onaangeroerd voedsel gaat in overleg naar lokale initiatieven en wij bieden leerwerkplekken aan.", points: ["Samenwerking met lokale voedselinitiatieven", "Leerwerktrajecten in keuken en bediening", "Steun aan Utrechtse goede doelen"] },
];

const CERTS = [
  { name: "Green Key", text: "Internationaal keurmerk voor duurzame bedrijven in de recreatie- en evenementensector (in aanvraag)." },
  { name: "ISO 20121", text: "Werkwijze afgestemd op de internationale norm voor duurzaam evenementenmanagement." },
  { name: "MVO-verklaring", text: "Jaarlijkse verantwoording over onze voortgang op het gebied van maatschappelijk verantwoord ondernemen." },
];

function DuurzaamheidPage() {
  return (
    <>
      <PageHero eyebrow="Duurzaamheid" title="Luxury Sustainability" subtitle="Wij geloven dat ware luxe verantwoordelijk is. Onvergetelijke evenementen, met respect voor mens, stad en planeet." image={heroImg} />

      <section className="section-y bg-cream">
        <div className="container-lux">
          <SectionHeading eyebrow="Vier pijlers" title="Duurzaam zonder concessies" text="Uw gasten merken geen verschil in beleving. Wel in de impact die wij samen maken." />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 0.12} className="bg-card border border-border shadow-sm h-full p-10 md:p-12">
                <p.icon className="size-8 text-gold" strokeWidth={1.1} aria-hidden />
                <h3 className="mt-8 text-4xl text-foreground">{p.name}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{p.text}</p>
                <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-foreground/85">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3">
                      <span className="h-px w-4 bg-gold" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-lux">
          <SectionHeading eyebrow="Certificeringen" title="Aantoonbaar verantwoord" />
          <div className="mt-16 grid gap-px bg-border-gold/30 md:grid-cols-3">
            {CERTS.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.1} className="bg-card p-10 text-center">
                <BadgeCheck className="mx-auto size-8 text-gold" strokeWidth={1.1} aria-hidden />
                <h3 className="mt-6 text-3xl text-foreground">{c.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Een duurzaam evenement organiseren?" text="Vraag naar onze duurzame menu's en decoratie-opties." to="/contact" label="Neem Contact Op" />
    </>
  );
}
