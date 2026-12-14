import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

import heroImg from "@/assets/hero-ballroom.jpg";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, GoldDivider } from "@/components/site/SectionHeading";
import { ReviewCard } from "@/components/site/ReviewCard";
import { MapEmbed } from "@/components/site/MapEmbed";
import { HALLS } from "@/content/halls";
import { OCCASIONS } from "@/content/occasions";
import { REVIEWS } from "@/content/reviews";
import { seo } from "@/lib/seo";

function AnimatedStat({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const numericPart = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!inView) return;
    const el = displayRef.current;
    if (!el) return;
    const startTime = performance.now() + delay * 1000;
    const duration = 2000;
    let raf: number;
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * numericPart) + suffix;
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, numericPart, suffix, delay]);

  return (
    <div ref={ref} className="bg-background px-4 py-10 text-center">
      <p className="text-gold-gradient whitespace-nowrap font-display text-5xl xl:text-6xl">
        <span ref={displayRef}>0{suffix}</span>
      </p>
      <p className="eyebrow mt-4 text-[0.6rem] text-muted-foreground">{label}</p>
    </div>
  );
}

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

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-cream">
      <div className="container-lux grid items-center gap-12 pb-16 pt-32 lg:min-h-svh lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-36">
        <Reveal y={40} className="relative z-10">
          <p className="eyebrow mb-8">Luxury Venues Utrecht</p>
          <h1 className="max-w-2xl text-4xl leading-[1.02] text-foreground sm:text-6xl lg:text-7xl xl:text-[6.25rem]">
            Waar Uw Droom <em className="text-gold-gradient font-light">Werkelijkheid</em> Wordt
          </h1>
          <GoldDivider className="mt-10 justify-start" />
          <p className="mt-10 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Luxury Venues Utrecht — specialist in bruiloften en exclusieve evenementen sinds 2000
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <Link to="/planner">Plan Uw Evenement</Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl">
              <Link to="/zalen">Ontdek Onze Zalen</Link>
            </Button>
          </div>
        </Reveal>
        <div className="relative aspect-[4/3] overflow-hidden lg:absolute lg:bottom-0 lg:right-0 lg:top-24 lg:aspect-auto lg:w-[48%]">
          <motion.img
            src={heroImg}
            alt="Balzaal van Luxury Venues met kristallen kroonluchters en gedekte tafels"
            className="h-[115%] w-full object-cover"
            style={{ y: imgY, top: "-7.5%" }}
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            width={1920}
            height={1088}
            fetchPriority="high"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-6 left-6 border border-border-gold/60 bg-card px-6 py-4 shadow-soft md:bottom-10 md:left-10"
          >
            <p className="font-display text-2xl text-foreground">Tot 750 gasten</p>
            <p className="eyebrow mt-1 text-[0.58rem]">Drie balzalen · Utrecht</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Intro strip */}
      <section className="section-y bg-background">
        <div className="container-lux grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="eyebrow mb-6">Sinds 2000</p>
            <h2 className="text-4xl text-foreground md:text-6xl">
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
              <AnimatedStat key={s.label} value={s.value} label={s.label} delay={i * 0.3} />
            ))}
          </div>
        </div>
      </section>

      {/* Zalen */}
      <section className="section-y bg-cream">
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
                  className="group block h-full overflow-hidden rounded-sm border border-border bg-card shadow-sm transition-all duration-700 hover:border-gold hover:shadow-[var(--shadow-gold)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={hall.image} alt={hall.name} loading="lazy" width={1600} height={1008} className="img-zoom h-full w-full object-cover" />
                    <span className="eyebrow absolute left-6 top-6 border border-gold/60 bg-card/90 px-3 py-1.5 text-[0.58rem] backdrop-blur">
                      Tot {hall.maxGuests} gasten
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl text-foreground">{hall.name}</h3>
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
      <section className="section-y bg-background">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Gelegenheden"
            title="Voor elk moment dat ertoe doet"
            text="Bruiloften, congressen, feesten, lezingen en beurzen: wij kennen de eisen van elke gelegenheid tot in detail."
          />
          <div className="mt-20 grid gap-px bg-border-gold/30 sm:grid-cols-2 lg:grid-cols-5">
            {OCCASIONS.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.08} className="bg-background">
                <Link
                  to="/gelegenheden/$slug"
                  params={{ slug: o.slug }}
                  className="group flex h-full flex-col p-8 transition-colors duration-700 hover:bg-accent"
                >
                  <o.icon className="size-7 text-gold transition-transform duration-700 group-hover:-translate-y-1" strokeWidth={1.2} aria-hidden />
                  <h3 className="mt-10 text-2xl text-foreground">{o.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{o.short}</p>
                  <ArrowRight className="mt-8 size-4 text-gold opacity-0 transition-all duration-700 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CEO quote */}
      <section className="section-y relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-64 max-w-3xl -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" aria-hidden />
        <div className="container-lux relative text-center">
          <Reveal>
            <Quote className="mx-auto size-12 text-gold" strokeWidth={1} aria-hidden />
            <blockquote className="mx-auto mt-10 max-w-4xl font-display text-4xl italic leading-tight text-foreground md:text-6xl">
              We think for you, we think with you, we think of you.
            </blockquote>
            <GoldDivider className="mt-12" />
            <p className="mt-8 font-display text-2xl text-gold">Arie Omar</p>
            <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">CEO Luxury Venues</p>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-y bg-background">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Ervaringen"
            title="Wat onze gasten vertellen"
            text="Lees wat onze gasten over hun ervaring bij Luxury Venues Utrecht vertellen."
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
      <section className="section-y bg-cream">
        <div className="container-lux">
          <Reveal className="gold-frame relative overflow-hidden bg-card px-6 py-20 text-center md:py-28">
            <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            <p className="eyebrow mb-6">Evenementenplanner</p>
            <h2 className="mx-auto max-w-3xl text-4xl text-foreground md:text-7xl">Start uw planningsproces</h2>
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
      <section className="section-y bg-background">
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
