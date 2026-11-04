import type { LucideIcon } from "lucide-react";
import { Gem, Presentation, PartyPopper, Mic2, Store } from "lucide-react";

import bruiloftenImg from "@/assets/bruiloften.jpg";
import congressenImg from "@/assets/congressen.jpg";
import feestenImg from "@/assets/feesten.jpg";
import lezingenImg from "@/assets/lezingen.jpg";
import beurzenImg from "@/assets/beurzen.jpg";

export type OccasionSlug = "bruiloften" | "congressen" | "feesten" | "lezingen" | "beurzen";

export interface Occasion {
  slug: OccasionSlug;
  name: string;
  icon: LucideIcon;
  short: string;
  image: string;
  heroTitle: string;
  heroSubtitle: string;
  metaDescription: string;
  intro: string[];
  services: string[];
  packagesTitle: string;
  packages: { name: string; tagline: string; features: string[]; featured?: boolean }[];
  testimonial: { quote: string; name: string; context: string };
  faq: { q: string; a: string }[];
}

export const OCCASIONS: Occasion[] = [
  {
    slug: "bruiloften",
    name: "Bruiloften",
    icon: Gem,
    short: "Van ceremonie tot laatste dans, met duizenden bruiloften ervaring.",
    image: bruiloftenImg,
    heroTitle: "Uw Bruiloft, Tot In Elk Detail",
    heroSubtitle: "Een dag die voelt als een droom en herinnerd wordt als een meesterwerk",
    metaDescription:
      "Trouwen in Utrecht bij Luxury Venues: luxe trouwlocatie voor 50 tot 750 gasten, met catering, decoratie en persoonlijke begeleiding.",
    intro: [
      "Luxury Venues is al jaren dé specialist in bruiloften. Wij hebben al duizenden bruiloften mogen hosten en begrijpen als geen ander wat uw speciale dag uniek maakt.",
      "Of u nu droomt van een intiem diner met uw dierbaarsten of van een groots feest met honderden gasten: uw persoonlijke weddingmanager begeleidt u van de eerste bezichtiging tot het moment dat de laatste gast vertrekt. Wij denken mee over draaiboek, tafelschikking, culinaire wensen en tradities, zodat u op uw dag alleen nog hoeft te genieten.",
    ],
    services: [
      "Persoonlijke weddingmanager vanaf het eerste gesprek",
      "Ceremonie, diner en feest onder één dak",
      "Proeverij van het bruiloftsmenu",
      "Halal, vegetarische en glutenvrije menu's",
      "Bloemen, styling en tafeldecoratie op maat",
      "Bruidssuite om u rustig voor te bereiden",
      "Licht, geluid en dansvloer",
      "Samenwerking met geselecteerde fotografen en muzikanten",
    ],
    packagesTitle: "Bruiloftspakketten",
    packages: [
      {
        name: "Basis",
        tagline: "De essentie van een stijlvolle bruiloft",
        features: [
          "Zaalhuur voor 8 uur",
          "Ontvangst met koffie, thee en bonbons",
          "Driegangendiner",
          "Standaard tafelaankleding",
          "Basisgeluid en verlichting",
          "Persoonlijke eventmanager",
        ],
      },
      {
        name: "Comfort",
        tagline: "Alles geregeld, met ruimte voor uw eigen accenten",
        featured: true,
        features: [
          "Zaalhuur voor 10 uur",
          "Champagne-ontvangst",
          "Viergangendiner met proeverij",
          "Bloemstukken en tafelstyling",
          "Bruidssuite",
          "Licht, geluid en dansvloer",
          "Drankarrangement gedurende de avond",
        ],
      },
      {
        name: "Premium",
        tagline: "Het meest complete, onvergetelijke arrangement",
        features: [
          "Zaal exclusief voor de gehele dag",
          "Ceremonie op locatie",
          "Zesgangendiner en dessertbuffet",
          "Volledige decoratie naar eigen ontwerp",
          "Bruidssuite en kleedkamers",
          "Live-entertainment en lichtshow",
          "Premium drankarrangement en late night snack",
          "Dedicated weddingmanager en gastheren",
        ],
      },
    ],
    testimonial: {
      quote:
        "Wij hebben op onze bruiloft geen enkel moment aan de organisatie hoeven denken. Alles klopte, van het eerste glas champagne tot het vuurwerk aan het eind van de avond.",
      name: "Sanne & Thomas de Vries",
      context: "Getrouwd in de Diamond Ballroom",
    },
    faq: [
      {
        q: "Hoe ver van tevoren moeten wij reserveren?",
        a: "Voor zaterdagen in het hoogseizoen adviseren wij twaalf tot achttien maanden van tevoren te reserveren. Doordeweekse data en de wintermaanden zijn vaak korter van tevoren beschikbaar.",
      },
      {
        q: "Kunnen wij ook de ceremonie bij u laten plaatsvinden?",
        a: "Ja. Onze zalen zijn geschikt voor een ceremonie, en wij kunnen een buitengewoon ambtenaar van de burgerlijke stand voor u regelen of samenwerken met uw eigen officiant.",
      },
      {
        q: "Is een proeverij inbegrepen?",
        a: "Bij het Comfort- en Premiumpakket is een proeverij voor het bruidspaar inbegrepen. Bij het Basispakket kunt u deze als optie toevoegen.",
      },
      {
        q: "Mogen wij onze eigen leveranciers meenemen?",
        a: "Fotografen, muzikanten, dj's en stylisten van uw keuze zijn van harte welkom. Voor de catering werken wij uitsluitend met onze eigen keuken, zodat wij de kwaliteit kunnen garanderen.",
      },
      {
        q: "Hoe laat moet het feest eindigen?",
        a: "Standaard eindigt het feest om 01.00 uur. In overleg is verlenging tot 02.00 uur mogelijk.",
      },
    ],
  },
  {
    slug: "congressen",
    name: "Congressen",
    icon: Presentation,
    short: "Zakelijke bijeenkomsten met technische perfectie en allure.",
    image: congressenImg,
    heroTitle: "Congressen Met Allure",
    heroSubtitle: "Een representatieve locatie waar inhoud en beleving samenkomen",
    metaDescription:
      "Congreslocatie in Utrecht voor tot 750 deelnemers: theaterzaal, AV-techniek, catering en volledige organisatie door Luxury Venues.",
    intro: [
      "Een congres verdient een omgeving die net zo professioneel is als uw programma. In onze zalen ontvangt u tot 750 deelnemers in theateropstelling, met plenaire sessies, break-outs en netwerkmomenten naadloos op elkaar afgestemd.",
      "Ons technische team verzorgt licht, geluid, led-wanden en livestreaming, terwijl onze keuken zorgt voor lunches en diners die uw deelnemers scherp en geïnspireerd houden. Centraal gelegen in Utrecht en goed bereikbaar vanuit het hele land.",
    ],
    services: [
      "Theater-, school- en carré-opstellingen",
      "Podium met led-wand en regietafel",
      "Draadloze microfoons en tolkvoorzieningen",
      "Livestream en opname op aanvraag",
      "Registratiebalie en badgeprinting",
      "Break-outruimtes voor workshops",
      "Zakelijke lunches, dinerbuffetten en borrels",
      "Projectleider op locatie",
    ],
    packagesTitle: "Congresarrangementen",
    packages: [
      {
        name: "Basis",
        tagline: "Een professionele dag, compleet verzorgd",
        features: [
          "Zaalhuur voor een dagdeel",
          "Onbeperkt koffie, thee en water",
          "Beamer, scherm en geluid",
          "Twee draadloze microfoons",
          "Technicus bij opbouw",
        ],
      },
      {
        name: "Comfort",
        tagline: "De volledige congresdag zonder zorgen",
        featured: true,
        features: [
          "Zaalhuur voor de gehele dag",
          "Ontvangst met koffie en patisserie",
          "Lunchbuffet en middagpauze",
          "Podium met led-wand",
          "Technicus gedurende de dag",
          "Netwerkborrel na afloop",
        ],
      },
      {
        name: "Premium",
        tagline: "Congres en galadiner in één beleving",
        features: [
          "Exclusief gebruik van de locatie",
          "Plenaire zaal en break-outruimtes",
          "Livestream en professionele opname",
          "Lunch, borrel en driegangen galadiner",
          "Registratiebalie met hostesses",
          "Dedicated projectleider",
        ],
      },
    ],
    testimonial: {
      quote:
        "Onze deelnemers waren unaniem lovend. De techniek liep foutloos en de overgang van congres naar galadiner was indrukwekkend soepel.",
      name: "Pieter van den Berg",
      context: "Congresorganisator, Luxury Ballroom",
    },
    faq: [
      {
        q: "Hoeveel deelnemers kunnen er maximaal aanwezig zijn?",
        a: "In de Luxury Ballroom ontvangen wij tot 750 deelnemers in theateropstelling. Voor kleinere congressen zijn de Diamond en Silver Ballroom met elk 300 plaatsen ideaal.",
      },
      {
        q: "Is er wifi beschikbaar voor alle deelnemers?",
        a: "Ja, wij beschikken over een snel glasvezelnetwerk dat geschikt is voor grote aantallen gelijktijdige gebruikers. Een apart netwerk voor sprekers en livestream is mogelijk.",
      },
      {
        q: "Kunnen jullie het congres livestreamen?",
        a: "Ons AV-team verzorgt livestreams en opnames met meerdere camera's, inclusief regie en ondertiteling op aanvraag.",
      },
      {
        q: "Is de locatie goed bereikbaar met het openbaar vervoer?",
        a: "Onze locatie in Utrecht is goed bereikbaar met openbaar vervoer en per auto. Op eigen terrein is ruime parkeergelegenheid.",
      },
      {
        q: "Kunnen wij een offerte op maat ontvangen?",
        a: "Zeker. Na een kort gesprek over uw programma, aantallen en wensen ontvangt u binnen twee werkdagen een offerte op maat.",
      },
    ],
  },
  {
    slug: "feesten",
    name: "Feesten",
    icon: PartyPopper,
    short: "Verjaardagen, jubilea en galas die nog lang nagloeien.",
    image: feestenImg,
    heroTitle: "Feesten Die Nagloeien",
    heroSubtitle: "Verjaardagen, jubilea en galas in een decor van champagne en kristal",
    metaDescription:
      "Feestlocatie in Utrecht voor verjaardagen, jubilea, verlovingen en galas. Luxe zalen, cocktails, catering en entertainment.",
    intro: [
      "Een mijlpaal verdient een feest dat ertoe doet. Of het nu gaat om een vijftigste verjaardag, een verloving, een jubileum of een bedrijfsgala: wij creëren een avond met een eigen karakter.",
      "Van champagnetoren tot live-band en van walking dinner tot cocktailbar: wij stellen samen met u een programma samen dat past bij de gelegenheid, uw gasten en uw stijl.",
    ],
    services: [
      "Verjaardagen, verlovingen en jubilea",
      "Bedrijfsfeesten en eindejaarsgala's",
      "Walking dinner, buffet of uitgeserveerd diner",
      "Cocktailbar met eigen mixologen",
      "Dj, live-band en entertainment",
      "Thema-aankleding en lichtontwerp",
      "Photobooth en fotografie",
      "Late night snacks",
    ],
    packagesTitle: "Feestarrangementen",
    packages: [
      {
        name: "Basis",
        tagline: "Een sfeervol feest in een luxe setting",
        features: [
          "Zaalhuur voor 5 uur",
          "Welkomstdrankje",
          "Hollands drankarrangement",
          "Bittergarnituur",
          "Dj-set en basisverlichting",
        ],
      },
      {
        name: "Comfort",
        tagline: "Feest, diner en drank perfect op elkaar afgestemd",
        featured: true,
        features: [
          "Zaalhuur voor 6 uur",
          "Champagne-ontvangst",
          "Walking dinner",
          "Uitgebreid drankarrangement",
          "Dj, licht en dansvloer",
          "Tafelstyling",
        ],
      },
      {
        name: "Premium",
        tagline: "Een gala dat nog jaren wordt besproken",
        features: [
          "Exclusief gebruik van de zaal",
          "Champagnetoren en cocktailbar",
          "Viergangendiner",
          "Live-band of artiest naar keuze",
          "Thema-decoratie en lichtshow",
          "Late night snack",
        ],
      },
    ],
    testimonial: {
      quote:
        "Mijn vijftigste verjaardag was een avond om nooit te vergeten. Het team dacht steeds een stap vooruit en liet ons gewoon genieten.",
      name: "Anouk Jansen",
      context: "Verjaardagsfeest, Silver Ballroom",
    },
    faq: [
      {
        q: "Vanaf hoeveel gasten kunnen wij een feest organiseren?",
        a: "Wij organiseren feesten vanaf ongeveer vijftig gasten. Voor kleinere gezelschappen denken wij graag mee over een intieme opstelling in de Silver Ballroom.",
      },
      {
        q: "Mogen wij een eigen dj of band meenemen?",
        a: "Zeker. Wij stemmen vooraf de technische wensen af met uw artiest en zorgen voor stroom, podium en geluid.",
      },
      {
        q: "Kunnen jullie een thema-avond verzorgen?",
        a: "Ons decoratieteam ontwerpt graag een complete thema-aankleding, van Great Gatsby tot een minimalistische black-tie avond.",
      },
      {
        q: "Is er een mogelijkheid voor alcoholvrije cocktails?",
        a: "Onze mixologen maken een volwaardige kaart met alcoholvrije cocktails en mocktails, met dezelfde verfijning als de klassieke variant.",
      },
      {
        q: "Tot hoe laat mag er gefeest worden?",
        a: "Standaard tot 01.00 uur. Verlenging tot 02.00 uur is in overleg mogelijk.",
      },
    ],
  },
  {
    slug: "lezingen",
    name: "Lezingen",
    icon: Mic2,
    short: "Sprekers en publiek in een omgeving die aandacht vraagt.",
    image: lezingenImg,
    heroTitle: "Lezingen In Stilte En Stijl",
    heroSubtitle: "Een podium dat de spreker draagt en het publiek omarmt",
    metaDescription:
      "Locatie voor lezingen, presentaties en symposia in Utrecht. Theateropstelling, uitstekende akoestiek en professionele AV-techniek.",
    intro: [
      "Een goede lezing vraagt om aandacht. Onze zalen bieden uitstekende akoestiek, comfortabele zitplaatsen en een podium dat de spreker in het juiste licht zet.",
      "Of u nu een wetenschappelijk symposium, een inspiratiesessie of een boekpresentatie organiseert: wij zorgen voor een vlekkeloze ontvangst, technische ondersteuning en een passende afsluiting met borrel of diner.",
    ],
    services: [
      "Theateropstelling tot 750 personen",
      "Spreekgestoelte en podiumverlichting",
      "Headset- en handmicrofoons",
      "Presentatietechniek en confidence monitor",
      "Opname en livestream",
      "Greenroom voor sprekers",
      "Koffiepauzes en borrel na afloop",
      "Signeertafel voor boekpresentaties",
    ],
    packagesTitle: "Lezingarrangementen",
    packages: [
      {
        name: "Basis",
        tagline: "Alles voor een geslaagde lezing",
        features: [
          "Zaalhuur voor 3 uur",
          "Theateropstelling",
          "Spreekgestoelte en microfoon",
          "Beamer en scherm",
          "Koffie en thee bij ontvangst",
        ],
      },
      {
        name: "Comfort",
        tagline: "Lezing met pauze en netwerkmoment",
        featured: true,
        features: [
          "Zaalhuur voor 4 uur",
          "Podiumverlichting",
          "Technicus aanwezig",
          "Greenroom voor sprekers",
          "Pauze met patisserie",
          "Borrel na afloop",
        ],
      },
      {
        name: "Premium",
        tagline: "Een avond van inspiratie en ontmoeting",
        features: [
          "Exclusief gebruik van de zaal",
          "Professionele opname",
          "Hostesses en registratie",
          "Walking dinner na afloop",
          "Dedicated eventmanager",
        ],
      },
    ],
    testimonial: {
      quote:
        "Akoestiek, licht en ontvangst waren tot in de puntjes verzorgd. Onze spreker en ons publiek voelden zich direct welkom.",
      name: "Marloes Hendriks",
      context: "Organisator lezing, Diamond Ballroom",
    },
    faq: [
      {
        q: "Is de akoestiek geschikt voor gesproken woord?",
        a: "Onze zalen zijn akoestisch behandeld en uitgerust met een geluidssysteem dat specifiek is afgesteld op spraakverstaanbaarheid.",
      },
      {
        q: "Kunnen sprekers vooraf de techniek testen?",
        a: "Ja, wij plannen standaard een technische soundcheck in voor aanvang, en onze technicus blijft desgewenst gedurende de lezing aanwezig.",
      },
      {
        q: "Is er een ringleiding voor slechthorenden?",
        a: "Ja, al onze zalen beschikken over een ringleiding.",
      },
      {
        q: "Kunnen wij boeken verkopen na de lezing?",
        a: "Wij richten graag een signeertafel en verkoopruimte voor u in.",
      },
      {
        q: "Hoe snel kunnen wij een lezing organiseren?",
        a: "Voor doordeweekse avonden kunnen wij vaak al binnen enkele weken een lezing faciliteren, afhankelijk van de beschikbaarheid.",
      },
    ],
  },
  {
    slug: "beurzen",
    name: "Beurzen",
    icon: Store,
    short: "Exclusieve beurzen en showcases met een premium uitstraling.",
    image: beurzenImg,
    heroTitle: "Beurzen Met Een Premium Uitstraling",
    heroSubtitle: "Een exclusief podium voor uw merk, product of collectie",
    metaDescription:
      "Exclusieve beurslocatie in Utrecht voor showcases, productlanceringen en vakbeurzen tot 1.040 m² met volledige ondersteuning.",
    intro: [
      "Een beurs in onze balzalen voelt als een private showcase. Kristallen kroonluchters, een stijlvolle vloer en flexibele indelingen geven exposanten en bezoekers een ervaring die past bij premium merken.",
      "Wij ondersteunen bij standplattegronden, laad- en lostijden, stroomvoorzieningen en bezoekersregistratie, en verzorgen catering voor exposanten en gasten.",
    ],
    services: [
      "Flexibele indeling tot ruim 1.000 m²",
      "Laad- en losvoorziening",
      "Stroom op elke stand",
      "Bezoekersregistratie",
      "Exposantenlunch en bezoekerscatering",
      "Podium voor presentaties",
      "Beveiliging en garderobe",
      "Projectleider op locatie",
    ],
    packagesTitle: "Beursarrangementen",
    packages: [
      {
        name: "Basis",
        tagline: "Een overzichtelijke showcase",
        features: [
          "Zaalhuur voor één dag",
          "Opbouw op de avond ervoor",
          "Stroomvoorziening",
          "Koffie en thee voor exposanten",
        ],
      },
      {
        name: "Comfort",
        tagline: "Een beursdag met volledige ondersteuning",
        featured: true,
        features: [
          "Zaalhuur voor één dag",
          "Opbouw en afbouw begeleid",
          "Exposantenlunch",
          "Registratiebalie",
          "Podium met geluid",
        ],
      },
      {
        name: "Premium",
        tagline: "Beurs en avondprogramma gecombineerd",
        features: [
          "Meerdaagse beurs",
          "Volledige catering voor bezoekers",
          "Hostesses en garderobe",
          "Netwerkdiner voor exposanten",
          "Dedicated projectleider",
        ],
      },
    ],
    testimonial: {
      quote:
        "Onze lancering kreeg precies de impact die wij zochten. Een locatie die past bij een premium merk.",
      name: "Daan Smit",
      context: "Productlancering, Luxury Ballroom",
    },
    faq: [
      {
        q: "Hoeveel standen passen er in de zaal?",
        a: "Afhankelijk van het formaat plaatsen wij tot ongeveer zestig standen in de Luxury Ballroom. Wij stellen graag een plattegrond voor u op.",
      },
      {
        q: "Is er een laad- en losvoorziening?",
        a: "Ja, wij beschikken over een laad- en losplaats direct naast de zaal.",
      },
      {
        q: "Kunnen wij de avond ervoor opbouwen?",
        a: "In overleg is opbouw op de avond voorafgaand aan de beurs mogelijk.",
      },
      {
        q: "Verzorgen jullie ook catering voor bezoekers?",
        a: "Ja, van koffiebars en lunchcorners tot walking dinners en recepties.",
      },
      {
        q: "Is er beveiliging aanwezig?",
        a: "Wij kunnen beveiliging inzetten tijdens opbouw, beursdagen en de nacht tussen meerdaagse beursdagen.",
      },
    ],
  },
];

export function getOccasion(slug: string) {
  return OCCASIONS.find((o) => o.slug === slug);
}
