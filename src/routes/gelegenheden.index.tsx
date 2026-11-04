import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImg from "@/assets/feesten.jpg";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { OCCASIONS } from "@/content/occasions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/gelegenheden/")({
  head: () =>
    seo({
      title: "Gelegenheden",
      description:
        "Bruiloften, congressen, feesten, lezingen en beurzen in Utrecht. Ontdek hoe Luxury Venues elke gelegenheid tot een belevenis maakt.",
    }),
  component: GelegenhedenPage,
});

function GelegenhedenPage() {
  return (
    <>
      <PageHero
        eyebrow="Gelegenheden"
        title="Elk Moment Een Eigen Decor"
        subtitle="Vijf gelegenheden, vijf werelden. Ontdek hoe wij uw bijeenkomst laten aansluiten bij wat u wilt vieren, delen of presenteren."
        image={heroImg}
      />
      <section className="section-y">
        <div className="container-lux space-y-6">
          {OCCASIONS.map((o, i) => (
            <Reveal key={o.slug}>
              <Link
                to="/gelegenheden/$slug"
                params={{ slug: o.slug }}
                className="group relative grid min-h-[28rem] overflow-hidden border border-border transition-colors duration-700 hover:border-gold/60 md:grid-cols-2"
              >
                <div className={`relative min-h-72 overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <img src={o.image} alt={o.name} loading="lazy" width={1600} height={1008} className="img-zoom absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-col justify-center bg-surface p-10 md:p-16">
                  <div className="flex items-center gap-4">
                    <o.icon className="size-6 text-gold" strokeWidth={1.2} aria-hidden />
                    <span className="eyebrow">0{i + 1}</span>
                  </div>
                  <h2 className="mt-8 text-5xl text-cream md:text-6xl">{o.name}</h2>
                  <p className="mt-4 font-display text-2xl italic text-gold-light">{o.heroSubtitle}</p>
                  <p className="mt-6 leading-relaxed text-muted-foreground">{o.intro[0]}</p>
                  <span className="link-gold mt-10 inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
                    Ontdek {o.name.toLowerCase()} <ArrowRight className="size-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="pb-8 text-center">
        <Button asChild variant="goldOutline" size="lg">
          <Link to="/zalen">Bekijk onze zalen</Link>
        </Button>
      </section>
      <CtaBand title="Vertel ons over uw gelegenheid" text="Wij denken graag met u mee, van eerste idee tot laatste detail." to="/planner" label="Plan Uw Evenement" />
    </>
  );
}
