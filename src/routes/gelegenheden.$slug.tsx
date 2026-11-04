import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Quote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, GoldDivider } from "@/components/site/SectionHeading";
import { FaqList } from "@/components/site/FaqList";
import { CtaBand } from "@/components/site/CtaBand";
import { getOccasion } from "@/content/occasions";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gelegenheden/$slug")({
  loader: ({ params }) => {
    const occasion = getOccasion(params.slug);
    if (!occasion) throw notFound();
    return { slug: occasion.slug };
  },
  head: ({ loaderData }) => {
    const o = loaderData ? getOccasion(loaderData.slug) : undefined;
    if (!o) return { meta: [{ title: "Gelegenheid niet gevonden | Luxury Venues Utrecht" }, { name: "robots", content: "noindex" }] };
    return seo({ title: o.name, description: o.metaDescription });
  },
  component: OccasionPage,
});

function OccasionPage() {
  const { slug } = Route.useLoaderData();
  const o = getOccasion(slug)!;

  return (
    <>
      <PageHero eyebrow={`Gelegenheden · ${o.name}`} title={o.heroTitle} subtitle={o.heroSubtitle} image={o.image}>
        <Button asChild variant="gold" size="xl">
          <Link to="/planner">Plan Uw Evenement</Link>
        </Button>
        <Button asChild variant="goldOutline" size="xl">
          <Link to="/contact">Neem Contact Op</Link>
        </Button>
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-lux grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-6">{o.name}</p>
            <h2 className="text-4xl text-foreground md:text-5xl">{o.intro[0]}</h2>
          </Reveal>
          <Reveal delay={0.15} className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:pt-12">
            {o.intro.slice(1).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream border-t border-border-gold">
        <div className="container-lux">
          <SectionHeading eyebrow="Inbegrepen" title="Onze diensten" />
          <ul className="mt-16 grid gap-px bg-border-gold/30 sm:grid-cols-2 lg:grid-cols-4">
            {o.services.map((s, i) => (
              <Reveal key={s} delay={(i % 4) * 0.06} className="bg-card">
                <li className="flex h-full flex-col gap-6 p-8">
                  <span className="font-display text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-foreground/80">{s}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-lux">
          <SectionHeading eyebrow="Pakketten" title={o.packagesTitle} text="Elk pakket is een vertrekpunt. Wij stemmen alles af op uw wensen, aantallen en budget. Een persoonlijk voorstel ontvangt u op aanvraag." />
          <div className="mt-20 grid gap-6 lg:grid-cols-3">
            {o.packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.12}>
                <div
                  className={cn(
                    "flex h-full flex-col border p-10 transition-colors duration-700",
                    p.featured ? "gold-frame bg-card" : "border-border bg-background hover:border-gold/50",
                  )}
                >
                  {p.featured && <p className="eyebrow mb-6 text-[0.58rem]">Meest gekozen</p>}
                  <h3 className="text-5xl text-foreground">{p.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.tagline}</p>
                  <div className="gold-rule my-8 w-16" />
                  <ul className="flex-1 space-y-4">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-foreground/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant={p.featured ? "gold" : "goldOutline"} size="lg" className="mt-10 w-full">
                    <Link to="/contact">Neem Contact Op</Link>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-y border-border bg-card">
        <div className="container-lux text-center">
          <Reveal>
            <Quote className="mx-auto size-10 text-gold" strokeWidth={1} aria-hidden />
            <blockquote className="mx-auto mt-8 max-w-3xl font-display text-3xl italic leading-snug text-foreground md:text-5xl">
              {o.testimonial.quote}
            </blockquote>
            <GoldDivider className="mt-10" />
            <p className="mt-6 text-foreground">{o.testimonial.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{o.testimonial.context}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-lux grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading align="left" eyebrow="Veelgestelde vragen" title={`Vragen over ${o.name.toLowerCase()}`} text="Staat uw vraag er niet tussen? Ons team beantwoordt hem graag persoonlijk." />
          <Reveal delay={0.1}>
            <FaqList items={o.faq} idPrefix={o.slug} />
          </Reveal>
        </div>
      </section>

      <CtaBand title={`Begin met het plannen van uw ${o.name.toLowerCase().replace(/en$/, "")}`} to="/planner" label="Open de Evenementenplanner" />
    </>
  );
}
