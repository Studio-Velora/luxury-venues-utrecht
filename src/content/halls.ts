import diamondImg from "@/assets/diamond-ballroom.jpg";
import silverImg from "@/assets/silver-ballroom.jpg";
import luxuryImg from "@/assets/luxury-ballroom.jpg";

export type HallSlug = "diamond-ballroom" | "silver-ballroom" | "luxury-ballroom";

export interface Hall {
  slug: HallSlug;
  name: string;
  short: string;
  tagline: string;
  image: string;
  maxGuests: number;
  intro: string;
  description: string[];
  specs: { label: string; value: string }[];
  features: string[];
  setups: { name: string; guests: string }[];
}

export const HALLS: Hall[] = [
  {
    slug: "diamond-ballroom",
    name: "Diamond Ballroom",
    short: "Diamond",
    tagline: "Tijdloze elegantie voor uw meest bijzondere moment",
    image: diamondImg,
    maxGuests: 300,
    intro:
      "Kristallen kroonluchters, spiegelwanden en een vloer die het licht weerkaatst: een zaal die schittert zoals zijn naam belooft.",
    description: [
      "De Diamond Ballroom straalt een ingetogen elegantie uit die uw gasten onmiddellijk betovert. Geïnspireerd op de tijdloze schoonheid en schittering van een diamant. Capaciteit: tot 300 gasten.",
      "Hoge plafonds met handgemaakte kroonluchters, ivoorkleurige wanden en subtiele gouden details vormen het decor voor huwelijksdiners, galadiners en jubilea waarbij niets aan het toeval wordt overgelaten. Dankzij de dimbare sfeerverlichting verandert de zaal moeiteloos van een lichte ceremonieruimte overdag in een intiem avondpodium.",
      "Een eigen entree met foyer zorgt ervoor dat uw gasten worden ontvangen alsof zij de enigen in het huis zijn. Uw persoonlijke eventmanager stemt elk detail af, van de eerste ontvangst tot de laatste dans.",
    ],
    specs: [
      { label: "Capaciteit", value: "Tot 300 gasten" },
      { label: "Oppervlakte", value: "540 m²" },
      { label: "Plafondhoogte", value: "6,2 meter" },
      { label: "Lichtinval", value: "Daglicht, volledig verduisterbaar" },
      { label: "Eigen ingang", value: "Ja, met privéfoyer" },
    ],
    features: [
      "Catering op maat door onze eigen keukenbrigade",
      "Ruimte voor eigen decoratie en styling",
      "Professionele AV-installatie met geluid, licht en beamer",
      "Twee luxe kleedkamers voor bruidspaar of sprekers",
      "Dansvloer en podium op aanvraag",
      "Privébar en champagnecorner",
      "Rolstoeltoegankelijk met lift en aangepast sanitair",
      "Gratis parkeren voor uw gasten op eigen terrein",
    ],
    setups: [
      { name: "Cabaret", guests: "200 gasten" },
      { name: "Diner", guests: "280 gasten" },
      { name: "Theater", guests: "300 gasten" },
      { name: "Receptie", guests: "300 gasten" },
    ],
  },
  {
    slug: "silver-ballroom",
    name: "Silver Ballroom",
    short: "Silver",
    tagline: "Een speelse verfijning voor intieme bijeenkomsten",
    image: silverImg,
    maxGuests: 300,
    intro:
      "Warme champagnetinten, zacht fluweel en moderne lichtsculpturen: de Silver Ballroom voelt als een besloten salon.",
    description: [
      "De Silver Ballroom combineert een speelse verfijning met de geborgenheid van een private dining room. Fluwelen gordijnen, zilveren accenten en eigentijdse kroonluchters creëren een sfeer die tegelijk luxueus en ontspannen is. Capaciteit: tot 300 gasten.",
      "De zaal is geliefd bij bruidsparen die kiezen voor een intiem diner, bij bedrijven die een exclusieve relatieavond organiseren en bij families die een mijlpaal vieren in stijl. Het flexibele interieur leent zich voor zowel lange tafels als ronde dinertafels en een lounge-opstelling.",
      "Ook de Silver Ballroom beschikt over een eigen ingang, waardoor u volledig ongestoord kunt ontvangen, dineren en feesten.",
    ],
    specs: [
      { label: "Capaciteit", value: "Tot 300 gasten" },
      { label: "Oppervlakte", value: "500 m²" },
      { label: "Plafondhoogte", value: "5,4 meter" },
      { label: "Lichtinval", value: "Gedempt daglicht, verduisterbaar" },
      { label: "Eigen ingang", value: "Ja, met garderobe" },
    ],
    features: [
      "Catering op maat, van walking dinner tot zesgangendiner",
      "Ruimte voor eigen decoratie en styling",
      "Geïntegreerde AV-installatie met draadloze microfoons",
      "Luxe kleedkamer met spiegelwand",
      "Loungehoek met fluwelen zitmeubelen",
      "Privébar met eigen bartender",
      "Rolstoeltoegankelijk met aangepast sanitair",
      "Gratis parkeren voor uw gasten op eigen terrein",
    ],
    setups: [
      { name: "Cabaret", guests: "180 gasten" },
      { name: "Diner", guests: "260 gasten" },
      { name: "Theater", guests: "300 gasten" },
      { name: "Receptie", guests: "300 gasten" },
    ],
  },
  {
    slug: "luxury-ballroom",
    name: "Luxury Ballroom",
    short: "Luxury",
    tagline: "Grandeur en elegantie in perfecte harmonie",
    image: luxuryImg,
    maxGuests: 750,
    intro:
      "Wanneer de wanden tussen Diamond en Silver verdwijnen, ontstaat een van de meest indrukwekkende balzalen van Nederland.",
    description: [
      "De combinatie van Diamond en Silver Ballrooms vormt de weergaloze Luxury Ballroom voor maximaal 750 gasten.",
      "Een reeks kristallen kroonluchters, een podium met theaterverlichting en een vloeroppervlak van ruim duizend vierkante meter maken deze zaal tot het decor bij uitstek voor grote bruiloften, galadiners, congressen en productlanceringen. De ruimte is volledig naar wens in te delen, met aparte zones voor ceremonie, diner en feest.",
      "Achter de schermen werkt een volledig team van eventmanagers, technici, koks en gastheren en gastvrouwen samen om een evenement van deze omvang met dezelfde persoonlijke aandacht te verzorgen als een intiem diner.",
    ],
    specs: [
      { label: "Capaciteit", value: "Tot 750 gasten" },
      { label: "Oppervlakte", value: "1.040 m²" },
      { label: "Plafondhoogte", value: "6,2 meter" },
      { label: "Lichtinval", value: "Daglicht, volledig verduisterbaar" },
      { label: "Eigen ingang", value: "Ja, twee entrees met foyer" },
    ],
    features: [
      "Catering voor grote aantallen, met meerdere buffetlijnen of serveergangen",
      "Volledige vrijheid in decoratie en zonering",
      "Theaterpodium met licht, geluid en led-wand",
      "Meerdere kleedkamers en een greenroom",
      "Twee bars en een champagnelounge",
      "Garderobe met bemanning",
      "Rolstoeltoegankelijk met lift en aangepast sanitair",
      "Ruime parkeergelegenheid op eigen terrein",
    ],
    setups: [
      { name: "Cabaret", guests: "480 gasten" },
      { name: "Diner", guests: "640 gasten" },
      { name: "Theater", guests: "750 gasten" },
      { name: "Receptie", guests: "750 gasten" },
    ],
  },
];

export function getHall(slug: string) {
  return HALLS.find((h) => h.slug === slug);
}

/** Largest capacity of any single hall. */
export const MAX_VENUE_GUESTS = 750;

/** True when the hall can host this many guests. */
export function hallFits(slug: HallSlug, guests: number): boolean {
  const hall = getHall(slug);
  return !!hall && guests > 0 && guests <= hall.maxGuests;
}

/**
 * Suggests a hall for a guest count: up to 150 the intimate Silver Ballroom,
 * up to 300 the Diamond Ballroom, up to 750 the Luxury Ballroom, otherwise none.
 */
export function suggestHall(guests: number): HallSlug | null {
  if (!Number.isFinite(guests) || guests <= 0) return null;
  if (guests <= 150) return "silver-ballroom";
  if (guests <= 300) return "diamond-ballroom";
  if (guests <= MAX_VENUE_GUESTS) return "luxury-ballroom";
  return null;
}
