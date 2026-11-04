import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { HALLS, getHall } from "@/content/halls";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/zalen/$slug")({
  loader: ({ params }) => {
    const hall = getHall(params.slug);
    if (!hall) throw notFound();
    return { slug: hall.slug };
  },
  head: ({ loaderData }) => {
    const hall = loaderData ? getHall(loaderData.slug) : undefined;
    if (!hall) return { meta: [{ title: "Zaal niet gevonden | Luxury Venues Utrecht" }, { name: "robots", content: "noindex" }] };
    return seo({ title: hall.name, description: `${hall.tagline}. ${hall.name} in Utrecht voor tot ${hall.maxGuests} gasten.` });
  },
  component: HallPage,
});

function HallPage() {
  const { slug } = Route.useLoaderData();
  const hall = getHall(slug)!;
  const others = HALLS.filter((h) => h.slug !== hall.slug);

  return (
    <>
      <PageHero eyebrow={`Zalen · Tot ${hall.maxGuests} gasten`} title={hall.name} subtitle={hall.tagline} image={hall.image} size="full">
        <Button asChild variant="gold" size="xl">
          <Link to="/planner">Beschikbaarheid Controleren</Link>
        </Button>
      </PageHero>

      <section className="section-y bg-background">
        <div className="container-lux grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-6">De zaal</p>
            <h2 className="font-display text-4xl italic text-gold md:text-5xl">{hall.tagline}</h2>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
              {hall.description.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15} className="self-start border border-border-gold bg-card p-8 shadow-sm md:p-10">
            <p className="eyebrow mb-6">Specificaties</p>
            <dl className="divide-y divide-border">
              {hall.specs.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="text-right text-sm text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-lux">
          <SectionHeading eyebrow="Voorzieningen" title="Alles binnen handbereik" />
          <ul className="mt-16 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {hall.features.map((f, i) => (
              <Reveal key={f} delay={(i % 2) * 0.08}>
                <li className="flex items-start gap-4 border-b border-border pb-6">
                  <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                  <span className="text-foreground/90">{f}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-lux">
          <SectionHeading eyebrow="Opstellingen" title="Capaciteit per opstelling" />
          <Reveal className="mx-auto mt-16 max-w-3xl">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Capaciteit van de {hall.name} per opstelling</caption>
              <thead>
                <tr className="border-b border-gold/50">
                  <th scope="col" className="eyebrow py-4 text-[0.62rem]">Opstelling</th>
                  <th scope="col" className="eyebrow py-4 text-right text-[0.62rem]">Maximaal</th>
                </tr>
              </thead>
              <tbody>
                {hall.setups.map((s) => (
                  <tr key={s.name} className="border-b border-border">
                    <td className="py-5 font-display text-2xl text-foreground">{s.name}</td>
                    <td className="py-5 text-right text-foreground/80">{s.guests}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-lux">
          <p className="eyebrow mb-8 text-center">Ontdek ook</p>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((h) => (
              <Link key={h.slug} to="/zalen/$slug" params={{ slug: h.slug }} className="group relative block aspect-[16/9] overflow-hidden border border-border">
                <img src={h.image} alt={h.name} loading="lazy" width={1600} height={1008} className="img-zoom absolute inset-0 h-full w-full object-cover" />
                <div className="bg-veil absolute inset-0" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
                  <div>
                    <h3 className="text-3xl text-on-image">{h.name}</h3>
                    <p className="mt-1 text-sm text-on-image/80">Tot {h.maxGuests} gasten</p>
                  </div>
                  <ArrowRight className="size-5 text-on-image transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Is de ${hall.name} beschikbaar op uw datum?`}
        text="Controleer de beschikbaarheid en ontvang binnen één werkdag een persoonlijk voorstel."
        to="/planner"
        label="Beschikbaarheid Controleren"
      />
    </>
  );
}
