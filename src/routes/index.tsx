import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";

import heroImg from "@/assets/hero-ballroom.jpg";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, GoldDivider } from "@/components/site/SectionHeading";
import { ReviewCard } from "@/components/site/ReviewCard";
import { MapEmbed } from "@/components/site/MapEmbed";
import { HALLS } from "@/content/halls";
import { OCCASIONS } from "@/content/occasions";
import { REVIEWS } from "@/content/reviews";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Luxury Venues Utrecht | Luxe trouw- en evenementenlocatie",
      description:
        "Waar uw droom werkelijkheid wordt. Exclusieve balzalen in Utrecht voor bruiloften, congressen en feesten tot 750 gasten, sinds 2000.",
    }),
  component: HomePage,
});

const STATS = [
  { value: "750", label: "Gasten Capaciteit" },
  { value: "25+", label: "Jaar Ervaring" },
  { value: "1000+", label: "Evenementen" },
];

function HomePage() {
  return (
    <>
      <section className="relative flex min-h-svh items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Balzaal van Luxury Venues met kristallen kroonluchters en gedekte tafels"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1088}
          fetchPriority="high"
        />
        <div className="bg-hero-overlay absolute inset-0" aria-hidden />
        <div className="container-lux relative z-10 pt-24 text-center">
          <Reveal y={40}>
            <p className="eyebrow mb-8">Luxury Venues Utrecht</p>
            <h1 className="mx-auto max-w-5xl text-5xl leading-[1.02] text-cream sm:text-7xl md:text-8xl lg:text-[7.5rem]">
              Waar Uw Droom <em className="text-gold-gradient font-light">Werkelijkheid</em> Wordt
            </h1>
            <GoldDivider className="mt-10" />
            <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg">
              Luxury Venues Utrecht — specialist in bruiloften en exclusieve evenementen sinds 2000
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild variant="goldOutline" size="xl">
                <Link to="/zalen">Ontdek Onze Zalen</Link>
              </Button>
              <Button asChild variant="gold" size="xl">
                <Link to="/planner">Plan Uw Evenement</Link>
              </Button>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex" aria-hidden>
          <span className="eyebrow text-[0.55rem] text-cream/60">Scroll</span>
          <span className="h-14 w-px bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Intro strip */}
      <section className="section-y border-b border-border">
        <div className="container-lux grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="eyebrow mb-6">Sinds 2000</p>
            <h2 className="text-4xl text-cream md:text-6xl">
              Al meer dan 25 jaar de specialist in onvergetelijke momenten
            </h2>
            <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
              Wat begon met één droom, groeide uit tot een van de meest gewilde evenementenlocaties van
              Nederland. Wij combineren de grandeur van klassieke balzalen met een persoonlijke service
              die u alleen vindt bij een familiebedrijf.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-px bg-border-gold/40 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.12} className="bg-background px-6 py-10 text-center">
                <p className="text-gold-gradient font-display text-6xl md:text-7xl">{s.value}</p>
                <p className="eyebrow mt-4 text-[0.6rem] text-muted-foreground">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Zalen */}
      <section className="section-y">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Onze Zalen"
            title="Drie zalen, één standaard: perfectie"
            text="Van een intiem diner tot een gala voor 750 gasten. Elke zaal heeft een eigen karakter en een eigen ingang."
          />
          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {HALLS.map((hall, i) => (
              <Reveal key={hall.slug} delay={i * 0.12}>
                <Link
                  to="/zalen/$slug"
                  params={{ slug: hall.slug }}
                  className="group block h-full border border-border bg-surface transition-colors duration-700 hover:border-gold/60"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={hall.image} alt={hall.name} loading="lazy" width={1600} height={1008} className="img-zoom h-full w-full object-cover" />
                    <div className="bg-veil absolute inset-0" aria-hidden />
                    <span className="eyebrow absolute left-6 top-6 border border-gold/60 bg-background/60 px-3 py-1.5 text-[0.58rem] backdrop-blur">
                      Tot {hall.maxGuests} gasten
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl text-cream">{hall.name}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{hall.intro}</p>
                    <span className="link-gold mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
                      Meer Informatie <ArrowRight className="size-3.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gelegenheden */}
      <section className="section-y bg-surface">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Gelegenheden"
            title="Voor elk moment dat ertoe doet"
            text="Bruiloften, congressen, feesten, lezingen en beurzen: wij kennen de eisen van elke gelegenheid tot in detail."
          />
          <div className="mt-20 grid gap-px bg-border-gold/30 sm:grid-cols-2 lg:grid-cols-5">
            {OCCASIONS.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.08} className="bg-surface">
                <Link
                  to="/gelegenheden/$slug"
                  params={{ slug: o.slug }}
                  className="group flex h-full flex-col p-8 transition-colors duration-700 hover:bg-background"
                >
                  <o.icon className="size-7 text-gold transition-transform duration-700 group-hover:-translate-y-1" strokeWidth={1.2} aria-hidden />
                  <h3 className="mt-10 text-2xl text-cream">{o.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{o.short}</p>
                  <ArrowRight className="mt-8 size-4 text-gold opacity-0 transition-all duration-700 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CEO quote */}
      <section className="section-y relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-64 max-w-3xl -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" aria-hidden />
        <div className="container-lux relative text-center">
          <Reveal>
            <Quote className="mx-auto size-12 text-gold" strokeWidth={1} aria-hidden />
            <blockquote className="mx-auto mt-10 max-w-4xl font-display text-4xl italic leading-tight text-cream md:text-6xl">
              We think for you, we think with you, we think of you.
            </blockquote>
            <GoldDivider className="mt-12" />
            <p className="mt-8 font-display text-2xl text-gold-light">Arie Omar</p>
            <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">CEO Luxury Venues</p>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-y border-t border-border">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Ervaringen"
            title="Wat onze gasten vertellen"
            text="Gemiddeld 4.9 / 5 gebaseerd op meer dan 200 beoordelingen."
          />
          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.slice(0, 6).map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 0.1}>
                <ReviewCard review={r} />
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button asChild variant="goldOutline" size="lg">
              <Link to="/reviews">Alle Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Planner CTA */}
      <section className="section-y">
        <div className="container-lux">
          <Reveal className="gold-frame relative overflow-hidden bg-surface px-6 py-20 text-center md:py-28">
            <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            <p className="eyebrow mb-6">Evenementenplanner</p>
            <h2 className="mx-auto max-w-3xl text-4xl text-cream md:text-7xl">Start uw planningsproces</h2>
            <p className="mx-auto mt-8 max-w-xl text-muted-foreground">
              In vijf rustige stappen stelt u uw evenement samen. Wij nemen binnen één werkdag persoonlijk
              contact met u op.
            </p>
            <Button asChild variant="gold" size="xl" className="mt-12">
              <Link to="/planner">
                Open de Evenementenplanner <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="pb-24 md:pb-32">
        <div className="container-lux">
          <SectionHeading eyebrow="Utrecht" title="Onze Locatie" text="Centraal gelegen in het hart van Nederland, met ruime parkeergelegenheid op eigen terrein." />
          <Reveal className="mt-16">
            <MapEmbed />
          </Reveal>
        </div>
      </section>
    </>
  );
}
