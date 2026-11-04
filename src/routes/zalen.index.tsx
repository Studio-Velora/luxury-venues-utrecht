import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImg from "@/assets/luxury-ballroom.jpg";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { HALLS } from "@/content/halls";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/zalen/")({
  head: () =>
    seo({
      title: "Onze Zalen",
      description:
        "Ontdek de Diamond, Silver en Luxury Ballroom in Utrecht: luxe zalen voor 50 tot 750 gasten, elk met eigen ingang.",
    }),
  component: ZalenPage,
});

function ZalenPage() {
  return (
    <>
      <PageHero
        eyebrow="Zalen"
        title="Onze Zalen"
        subtitle="Drie balzalen met elk een eigen karakter, een eigen entree en dezelfde belofte: uw gasten voelen zich vanaf het eerste moment welkom."
        image={heroImg}
      />
      <section className="section-y bg-background">
        <div className="container-lux space-y-28 md:space-y-40">
          {HALLS.map((hall, i) => (
            <article key={hall.slug} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <Link to="/zalen/$slug" params={{ slug: hall.slug }} className="group block overflow-hidden border border-border-gold/40">
                  <img src={hall.image} alt={hall.name} loading="lazy" width={1600} height={1008} className="img-zoom aspect-[4/3] w-full object-cover" />
                </Link>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="eyebrow mb-5">0{i + 1} · Tot {hall.maxGuests} gasten</p>
                <h2 className="text-5xl text-foreground md:text-6xl">{hall.name}</h2>
                <p className="mt-5 font-display text-2xl italic text-gold">{hall.tagline}</p>
                <p className="mt-6 leading-relaxed text-muted-foreground">{hall.intro}</p>
                <dl className="mt-10 divide-y divide-border border-y border-border">
                  {hall.specs.map((s) => (
                    <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                      <dt className="eyebrow text-[0.6rem] text-muted-foreground">{s.label}</dt>
                      <dd className="text-right text-sm text-foreground">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Button asChild variant="gold" size="lg">
                    <Link to="/zalen/$slug" params={{ slug: hall.slug }}>
                      Bekijk de zaal <ArrowRight />
                    </Link>
                  </Button>
                  <Button asChild variant="goldOutline" size="lg">
                    <Link to="/planner">Beschikbaarheid</Link>
                  </Button>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <CtaBand
        title="Twijfelt u welke zaal het beste past?"
        text="Vertel ons het aantal gasten en de gelegenheid; wij adviseren u persoonlijk."
        to="/planner"
        label="Open de Evenementenplanner"
      />
    </>
  );
}
