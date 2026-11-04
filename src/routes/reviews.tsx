import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ReviewCard, Stars } from "@/components/site/ReviewCard";
import { MapEmbed } from "@/components/site/MapEmbed";
import { CtaBand } from "@/components/site/CtaBand";
import { REVIEWS } from "@/content/reviews";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/reviews")({
  head: () =>
    seo({
      title: "Reviews",
      description:
        "Lees ervaringen van bruidsparen en organisatoren. Luxury Venues Utrecht scoort 4.9 / 5 gebaseerd op meer dan 200 beoordelingen.",
    }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <section className="pb-16 pt-40 md:pt-48">
        <div className="container-lux text-center">
          <Reveal>
            <p className="eyebrow mb-6">Reviews</p>
            <h1 className="text-5xl text-cream md:text-7xl">Ervaringen Van Onze Gasten</h1>
            <div className="mx-auto mt-14 inline-flex flex-col items-center gap-4 border border-border-gold/60 px-12 py-10">
              <p className="text-gold-gradient font-display text-8xl leading-none">4.9</p>
              <Stars />
              <p className="text-sm text-muted-foreground">4.9 / 5 gebaseerd op 200+ beoordelingen</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y section-light">
        <div className="container-lux grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.08}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-12 pt-24 md:pt-32">
        <div className="container-lux">
          <SectionHeading eyebrow="Bezoek ons" title="Ervaar het zelf" text="Plan een rondleiding en ontdek waarom onze gasten zo lovend zijn." />
          <Reveal className="mt-16">
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <CtaBand title="Schrijf uw eigen verhaal bij ons" to="/planner" label="Plan Uw Evenement" />
    </>
  );
}
