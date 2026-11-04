import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { FaqList } from "@/components/site/FaqList";
import { CtaBand } from "@/components/site/CtaBand";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/veelgestelde-vragen")({
  head: () =>
    seo({
      title: "Veelgestelde Vragen",
      description:
        "Antwoorden op veelgestelde vragen over Luxury Venues Utrecht: zalen, bruiloften, catering, reserveren en annuleren.",
    }),
  component: FaqPage,
});

const GROUPS = [
  {
    id: "algemeen",
    title: "Algemeen",
    items: [
      { q: "Waar bevindt Luxury Venues zich?", a: "Onze locatie ligt in Utrecht, centraal in Nederland en goed bereikbaar per auto en openbaar vervoer. Op de contactpagina vindt u de kaart." },
      { q: "Kan ik de locatie bezichtigen?", a: "Zeker. Bezichtigingen vinden plaats op afspraak, zodat wij de tijd voor u kunnen nemen. Plan uw afspraak via de evenementenplanner of het contactformulier." },
      { q: "Is er parkeergelegenheid?", a: "Ja, op ons eigen terrein is ruime en gratis parkeergelegenheid voor uw gasten." },
      { q: "Hoe snel ontvang ik een reactie op mijn aanvraag?", a: "Wij reageren binnen één werkdag op iedere aanvraag via de planner of het contactformulier." },
    ],
  },
  {
    id: "bruiloften",
    title: "Bruiloften",
    items: [
      { q: "Kunnen wij bij u trouwen?", a: "Ja, de ceremonie kan in een van onze zalen plaatsvinden. Wij kunnen een buitengewoon ambtenaar van de burgerlijke stand regelen of samenwerken met uw eigen officiant." },
      { q: "Is er een bruidssuite?", a: "Ja, elke zaal beschikt over een luxe kleedkamer waar u zich rustig kunt voorbereiden." },
      { q: "Kunnen culturele tradities worden meegenomen?", a: "Absoluut. Wij hebben ruime ervaring met bruiloften uit uiteenlopende culturen en denken graag mee over tradities, muziek en catering." },
    ],
  },
  {
    id: "zalen",
    title: "Zalen",
    items: [
      { q: "Hoeveel gasten passen er in de zalen?", a: "De Diamond Ballroom en de Silver Ballroom bieden elk plaats aan maximaal 300 gasten. Samen vormen zij de Luxury Ballroom voor maximaal 750 gasten." },
      { q: "Hebben de zalen een eigen ingang?", a: "Ja, iedere zaal heeft een eigen entree, zodat u volledig privé kunt ontvangen." },
      { q: "Zijn de zalen rolstoeltoegankelijk?", a: "Ja. Alle zalen zijn gelijkvloers of per lift bereikbaar en er is aangepast sanitair. Meer informatie vindt u op onze pagina over toegankelijkheid." },
    ],
  },
  {
    id: "catering",
    title: "Catering",
    items: [
      { q: "Mogen wij een eigen cateraar meenemen?", a: "Om de kwaliteit en voedselveiligheid te kunnen garanderen, werken wij uitsluitend met onze eigen keuken." },
      { q: "Is halal catering mogelijk?", a: "Ja, wij bieden volledig halal gecertificeerde menu's die in een gescheiden keukenproces worden bereid." },
      { q: "Hoe gaan jullie om met allergieën?", a: "Iedere allergie of dieetwens wordt per gast geregistreerd en apart bereid. Geef wensen uiterlijk twee weken voor uw evenement door." },
    ],
  },
  {
    id: "annulering",
    title: "Annulering",
    items: [
      { q: "Wat zijn de annuleringsvoorwaarden?", a: "Annuleren is kosteloos tot twaalf maanden voor de datum, met uitzondering van de aanbetaling. Daarna gelden oplopende annuleringskosten zoals beschreven in onze algemene voorwaarden." },
      { q: "Kan ik mijn datum verplaatsen?", a: "Eenmalig verplaatsen naar een beschikbare datum binnen twaalf maanden is in overleg mogelijk zonder extra kosten, mits uiterlijk zes maanden van tevoren aangevraagd." },
      { q: "Wat gebeurt er bij overmacht?", a: "Bij overmacht zoeken wij samen met u naar een passende oplossing, zoals een alternatieve datum. De volledige regeling staat in onze algemene voorwaarden." },
    ],
  },
];

function FaqPage() {
  return (
    <>
      <div className="pb-16 pt-40 md:pt-48">
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-6">Veelgestelde vragen</p>
            <h1 className="text-5xl text-foreground md:text-7xl">Alles Wat U Wilt Weten</h1>
            <div className="gold-rule mt-8 w-28" />
            <p className="mt-8 text-lg text-muted-foreground">
              Staat uw vraag er niet bij?{" "}
              <Link to="/contact" className="link-gold text-gold">
                Neem contact met ons op
              </Link>
              ; wij reageren binnen één werkdag.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="section-y bg-cream">
        <div className="container-lux grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-20">
          <nav aria-label="Categorieën" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-3 lg:flex-col lg:gap-2 lg:border-l lg:border-border-gold/50 lg:pl-5">
              {GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="text-sm text-muted-foreground transition-colors hover:text-gold-dark">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-20">
            {GROUPS.map((g) => (
              <Reveal key={g.id}>
                <section id={g.id} className="scroll-mt-32">
                  <h2 className="mb-8 text-4xl text-foreground">{g.title}</h2>
                  <FaqList items={g.items} idPrefix={g.id} />
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <CtaBand title="Nog een vraag?" text="Ons team helpt u graag persoonlijk verder." to="/contact" label="Neem Contact Op" />
    </>
  );
}
