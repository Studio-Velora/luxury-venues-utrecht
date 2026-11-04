import { createFileRoute } from "@tanstack/react-router";
import { Package, Truck, Clock } from "lucide-react";

import heroImg from "@/assets/decoratie.jpg";
import diamondImg from "@/assets/diamond-ballroom.jpg";
import silverImg from "@/assets/silver-ballroom.jpg";
import bruiloftenImg from "@/assets/bruiloften.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/decoratie")({
  head: () =>
    seo({
      title: "Decoratie",
      description:
        "Decoratie en styling voor uw evenement: Classic, Modern of Floral. Eigen decoratie meebrengen is ook mogelijk.",
    }),
  component: DecoratiePage,
});

const STYLES = [
  {
    name: "Classic",
    image: diamondImg,
    text: "Ivoor, goud en kristal. Lange tafels met kandelaars, gesteven linnen en klassieke bloemstukken van witte rozen. Tijdloos en ingetogen.",
    details: ["Gouden kandelaars", "Ivoorkleurig linnen", "Witte rozen en pioenen"],
  },
  {
    name: "Modern",
    image: silverImg,
    text: "Strakke lijnen, gedempte tinten en sculpturale verlichting. Fluwelen accenten, zwarte servetten en minimalistische centerpieces.",
    details: ["Sculpturale verlichting", "Fluweel en messing", "Monochrome styling"],
  },
  {
    name: "Floral",
    image: bruiloftenImg,
    text: "Overdadige bloemenwolken, cascades van orchideeën en een zee van kaarslicht. Romantisch, uitbundig en volledig op maat ontworpen.",
    details: ["Bloemenbogen en plafondinstallaties", "Orchideeën en hortensia's", "Kaarslicht in glas"],
  },
];

function DecoratiePage() {
  return (
    <>
      <PageHero eyebrow="Decoratie" title="De Kunst Van Sfeer" subtitle="Onze stylisten vertalen uw visie naar een decor dat klopt tot in de kleinste details, van tafelkaart tot plafondinstallatie." image={heroImg} />

      <section className="section-y bg-cream">
        <div className="container-lux">
          <SectionHeading eyebrow="Decoratiestijlen" title="Drie signatuurstijlen" text="Een vertrekpunt voor uw eigen ontwerp. Combineren en aanpassen kan altijd." />
          <div className="mt-20 grid gap-8 lg:grid-cols-3">
            {STYLES.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.12}>
                <article className="group h-full border border-border bg-card">
                  <div className="overflow-hidden">
                    <img src={s.image} alt={`Decoratiestijl ${s.name}`} loading="lazy" width={1600} height={1008} className="img-zoom aspect-[4/5] w-full object-cover" />
                  </div>
                  <div className="p-10">
                    <h3 className="text-5xl text-foreground">{s.name}</h3>
                    <p className="mt-5 leading-relaxed text-muted-foreground">{s.text}</p>
                    <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-foreground/85">
                      {s.details.map((d) => (
                        <li key={d} className="flex items-center gap-3">
                          <span className="h-px w-4 bg-gold" aria-hidden />
                          {d}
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

      <section className="section-y bg-cream border-t border-border-gold">
        <div className="container-lux grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-6">Eigen decoratie</p>
            <h2 className="text-4xl text-foreground md:text-5xl">Uw eigen stijl, van harte welkom</h2>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              Heeft u een eigen stylist, familiestukken of een zelfgemaakt decor? U bent vrij om uw eigen decoratie
              mee te brengen. Ons team helpt bij het opbouwen en zorgt dat alles veilig en volgens de huisregels
              wordt geplaatst.
            </p>
          </Reveal>
          <div className="grid gap-px bg-border-gold/30 sm:grid-cols-3">
            {[
              { icon: Truck, t: "Aanlevering", d: "Aanleveren kan vanaf de ochtend van uw evenement of in overleg de dag ervoor." },
              { icon: Clock, t: "Opbouwtijd", d: "Wij reserveren standaard drie uur opbouwtijd voor uw stylist of leverancier." },
              { icon: Package, t: "Afbouw", d: "Na afloop bewaren wij uw decoratie tot de volgende ochtend 12.00 uur." },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 0.1} className="bg-card p-8">
                <x.icon className="size-6 text-gold" strokeWidth={1.2} aria-hidden />
                <h3 className="mt-6 text-2xl text-foreground">{x.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Bespreek uw decoratiewensen" text="Plan een moodboardsessie met onze stylisten." to="/contact" label="Neem Contact Op" />
    </>
  );
}
