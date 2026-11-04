import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartHandshake, Sparkles, Quote } from "lucide-react";

import heroImg from "@/assets/over-ons.jpg";
import ballroomImg from "@/assets/hero-ballroom.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, GoldDivider } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/over-ons")({
  head: () =>
    seo({
      title: "Over Ons",
      description:
        "Opgericht in 2000 met één droom: mensen een onvergetelijke dag bezorgen. Maak kennis met Luxury Venues Utrecht en CEO Arie Omar.",
    }),
  component: OverOnsPage,
});

const TIMELINE = [
  { year: "2000", text: "Oprichting van Luxury Venues in Utrecht met de eerste balzaal." },
  { year: "2008", text: "Opening van de Silver Ballroom en uitbreiding van de eigen keuken." },
  { year: "2015", text: "Introductie van de Luxury Ballroom voor evenementen tot 750 gasten." },
  { year: "2025", text: "Meer dan duizend evenementen per jaar en een vernieuwd duurzaamheidsprogramma." },
];

const VALUES = [
  { icon: Award, name: "Kwaliteit", text: "Van het linnen op tafel tot de techniek achter het podium: wij kiezen alleen voor het beste en controleren elk detail persoonlijk." },
  { icon: HeartHandshake, name: "Service", text: "Een vast aanspreekpunt, korte lijnen en een team dat vooruitdenkt. Wij regelen het, zodat u kunt genieten." },
  { icon: Sparkles, name: "Passie", text: "Na ruim vijfentwintig jaar raakt ieder evenement ons nog steeds. Die liefde voor het vak proeft u in alles." },
];

const TEAM = [
  { initials: "AO", name: "Arie Omar", role: "CEO & oprichter" },
  { initials: "SL", name: "Sophie Lambrecht", role: "Head of Events" },
  { initials: "MK", name: "Mourad Kaddouri", role: "Executive Chef" },
  { initials: "EV", name: "Eline Verhoeven", role: "Senior Weddingmanager" },
  { initials: "TB", name: "Tim Brouwer", role: "Hoofd Techniek" },
  { initials: "NR", name: "Nadia Rahimi", role: "Lead Stylist" },
];

function OverOnsPage() {
  return (
    <>
      <PageHero eyebrow="Over Ons" title="Gastvrijheid Als Levenswerk" subtitle="Een familiebedrijf met de allure van een grand hotel en de warmte van een thuiskomst." image={heroImg} />

      <section className="section-y bg-cream">
        <div className="container-lux grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-6">Geschiedenis</p>
            <h2 className="text-4xl text-foreground md:text-5xl">Opgericht in 2000 met één droom: mensen een onvergetelijke dag bezorgen</h2>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              Wat begon als een enkele zaal in Utrecht, groeide uit tot een begrip in de Nederlandse
              evenementenwereld. Generaties bruidsparen, bedrijven en families vonden bij ons het decor voor hun
              belangrijkste momenten. Onze filosofie is in al die jaren niet veranderd: elk evenement is uniek en
              verdient een team dat het ook zo behandelt.
            </p>
          </Reveal>
          <ol className="relative space-y-10 border-l border-border-gold/60 pl-10 lg:pt-6">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.1}>
                <li className="relative">
                  <span className="absolute -left-[2.85rem] top-2 size-2.5 rotate-45 bg-gold" aria-hidden />
                  <p className="font-display text-4xl text-gold">{t.year}</p>
                  <p className="mt-2 text-muted-foreground">{t.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-card">
        <div className="container-lux grid items-center gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal className="relative">
            <div className="overflow-hidden border border-border-gold/50">
              <img src={ballroomImg} alt="Balzaal van Luxury Venues" loading="lazy" width={1920} height={1088} className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="bg-card border border-border shadow-sm absolute -bottom-8 -right-4 px-8 py-6 md:-right-8">
              <p className="font-display text-2xl text-foreground">Arie Omar</p>
              <p className="eyebrow mt-1 text-[0.58rem]">CEO Luxury Venues</p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <Quote className="size-10 text-gold" strokeWidth={1} aria-hidden />
            <blockquote className="mt-8 font-display text-4xl italic leading-tight text-foreground md:text-5xl">
              We think for you, we think with you, we think of you.
            </blockquote>
            <GoldDivider className="mt-10 justify-start" />
            <div className="mt-10 space-y-5 leading-relaxed text-muted-foreground">
              <p>
                “Voor mij begint gastvrijheid lang voordat de eerste gast binnenkomt. In de gesprekken, in het
                luisteren naar wat iemand écht belangrijk vindt. Wij denken voor u, zodat u nergens aan hoeft te
                denken. Wij denken met u, omdat het uw dag is. En wij denken aan u, ook op de momenten dat u het
                niet ziet.”
              </p>
              <p>
                Onder leiding van Arie Omar groeide Luxury Venues uit tot een locatie waar internationale allure en
                Nederlandse nuchterheid samenkomen. Zijn visie: elke gast moet zich de belangrijkste persoon in de
                zaal voelen.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-lux">
          <SectionHeading eyebrow="Onze waarden" title="Drie pijlers onder alles wat wij doen" />
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.name} delay={i * 0.12} className="bg-card border border-border shadow-sm h-full p-10 text-center">
                <v.icon className="mx-auto size-8 text-gold" strokeWidth={1.1} aria-hidden />
                <h3 className="mt-8 text-4xl text-foreground">{v.name}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-cream border-t border-border-gold">
        <div className="container-lux">
          <SectionHeading eyebrow="Het team" title="De mensen achter uw evenement" text="Een vast team van specialisten dat elkaar blind begrijpt." />
          <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-3">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.1} className="group border border-border bg-card p-8 text-center transition-colors duration-700 hover:border-gold/60 md:p-12">
                <div className="mx-auto flex size-24 items-center justify-center rounded-full border border-gold/60 font-display text-3xl text-gold transition-colors duration-700 group-hover:bg-gold group-hover:text-primary-foreground md:size-28">
                  {m.initials}
                </div>
                <p className="mt-8 font-display text-2xl text-foreground">{m.name}</p>
                <p className="eyebrow mt-2 text-[0.58rem] text-muted-foreground">{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Maak persoonlijk kennis" text="Plan een rondleiding en ervaar onze zalen zelf." to="/planner" label="Afspraak Maken" />
    </>
  );
}
