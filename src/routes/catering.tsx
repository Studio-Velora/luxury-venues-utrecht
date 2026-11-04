import { createFileRoute } from "@tanstack/react-router";
import { Leaf, Moon, WheatOff, Milk, Fish, Baby } from "lucide-react";

import heroImg from "@/assets/catering.jpg";
import bruiloftenImg from "@/assets/bruiloften.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/catering")({
  head: () =>
    seo({
      title: "Catering",
      description:
        "Culinaire catering door onze eigen keukenbrigade: buffet, diner en borrel. Halal, vegetarisch en glutenvrij op maat.",
    }),
  component: CateringPage,
});

const OPTIONS = [
  {
    name: "Buffet",
    subtitle: "Overvloed en vrijheid",
    text: "Rijk gevulde buffetten met warme en koude gerechten, live cooking-stations en een dessertbuffet. Ideaal voor grote gezelschappen en gasten die graag zelf kiezen.",
    items: ["Live cooking door onze chefs", "Wereldkeuken of klassiek", "Dessert- en fruitbuffet", "Vanaf 50 gasten"],
  },
  {
    name: "Diner",
    subtitle: "Uitgeserveerd tot in perfectie",
    text: "Een verfijnd diner van drie tot zes gangen, aan tafel geserveerd door ons bedieningsteam. Elk gerecht wordt vooraf met u geproefd en afgestemd.",
    items: ["Drie tot zes gangen", "Proeverij vooraf", "Wijnspijs-arrangement", "Kindermenu beschikbaar"],
  },
  {
    name: "Borrel & Receptie",
    subtitle: "Luchtig en sociaal",
    text: "Fijne hapjes, walking dinners en champagne-ontvangsten. Perfect voor recepties, netwerkmomenten en de overgang van ceremonie naar feest.",
    items: ["Warme en koude amuses", "Walking dinner", "Champagne en cocktails", "Late night snacks"],
  },
];

const DIETS = [
  { icon: Moon, name: "Halal", text: "Volledig halal gecertificeerde gerechten, bereid in een gescheiden keukenproces." },
  { icon: Leaf, name: "Vegetarisch & vegan", text: "Volwaardige plantaardige menu's die niet onderdoen voor de klassieke variant." },
  { icon: WheatOff, name: "Glutenvrij", text: "Glutenvrije bereidingen met aandacht voor kruisbesmetting." },
  { icon: Milk, name: "Lactosevrij", text: "Alternatieven voor zuivel zonder concessies aan smaak." },
  { icon: Fish, name: "Allergieën", text: "Elke allergie wordt per gast geregistreerd en apart bereid." },
  { icon: Baby, name: "Kinderen", text: "Speciale kindermenu's die net zo feestelijk zijn als het diner." },
];

function CateringPage() {
  return (
    <>
      <PageHero eyebrow="Catering" title="Een Culinaire Ervaring" subtitle="Onze keukenbrigade vertaalt seizoensproducten en uw persoonlijke smaak naar gerechten die uw gasten nog lang bijblijven." image={heroImg} />

      <section className="section-y bg-background">
        <div className="container-lux grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-6">Onze keuken</p>
            <h2 className="text-4xl text-foreground md:text-5xl">Smaak is de herinnering die het langst blijft</h2>
            <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Al onze gerechten worden in eigen huis bereid door een team van chefs met ervaring in de
                internationale gastronomie. Wij werken met lokale leveranciers uit de regio Utrecht en kiezen
                bewust voor seizoensgebonden ingrediënten.
              </p>
              <p>
                Tijdens een persoonlijke proeverij stellen wij samen met u het menu samen. Van de eerste amuse tot
                de bruidstaart: elk onderdeel sluit aan bij de sfeer van uw evenement.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="overflow-hidden border border-border-gold/40">
            <img src={bruiloftenImg} alt="Feestelijk gedekte tafel met witte rozen en champagne" loading="lazy" width={1600} height={1008} className="aspect-[4/3] w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-lux">
          <SectionHeading eyebrow="Cateringopties" title="Drie manieren van gastvrijheid" />
          <div className="mt-20 grid gap-6 lg:grid-cols-3">
            {OPTIONS.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.12} className="bg-card border border-border shadow-sm flex h-full flex-col p-10">
                <span className="font-display text-5xl text-gold">0{i + 1}</span>
                <h3 className="mt-8 text-4xl text-foreground">{o.name}</h3>
                <p className="mt-2 font-display text-xl italic text-gold">{o.subtitle}</p>
                <p className="mt-6 flex-1 leading-relaxed text-muted-foreground">{o.text}</p>
                <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-foreground/85">
                  {o.items.map((it) => (
                    <li key={it} className="flex items-center gap-3">
                      <span className="h-px w-4 bg-gold" aria-hidden />
                      {it}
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
          <SectionHeading eyebrow="Dieetwensen" title="Iedere gast aan tafel" text="Wij nemen dieetwensen en allergieën uiterst serieus. Geef ze vooraf door en wij zorgen voor een gelijkwaardig alternatief." />
          <div className="mt-20 grid gap-px bg-border-gold/30 sm:grid-cols-2 lg:grid-cols-3">
            {DIETS.map((d, i) => (
              <Reveal key={d.name} delay={(i % 3) * 0.08} className="bg-background p-10">
                <d.icon className="size-7 text-gold" strokeWidth={1.2} aria-hidden />
                <h3 className="mt-8 text-3xl text-foreground">{d.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Stel uw menu samen" text="Geef in de planner aan dat u catering wenst; wij nodigen u uit voor een proeverij." to="/planner" label="Open de Evenementenplanner" />
    </>
  );
}
