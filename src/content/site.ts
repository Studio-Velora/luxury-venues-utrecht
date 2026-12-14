export const CONTACT = {
  email: "info@luxuryvenues.nl",
  phone: "0638797250",
  address: "Californiëdreef 16-18",
  postalCode: "3565 BL",
  city: "Utrecht",
  country: "Nederland",
  kvk: "76603156",
  lat: 52.125633,
  lng: 5.0874222,
};

export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${CONTACT.lat},${CONTACT.lng}&z=16&hl=nl&output=embed`;

export const OCCASION_LINKS = [
  { slug: "bruiloften", label: "Bruiloften" },
  { slug: "congressen", label: "Congressen" },
  { slug: "feesten", label: "Feesten" },
  { slug: "lezingen", label: "Lezingen" },
  { slug: "beurzen", label: "Beurzen" },
] as const;

export const HALL_LINKS = [
  { slug: "diamond-ballroom", label: "Diamond Ballroom" },
  { slug: "silver-ballroom", label: "Silver Ballroom" },
  { slug: "luxury-ballroom", label: "Luxury Ballroom" },
] as const;

/** Every public, indexable path — used for the sitemap. */
export const PUBLIC_PATHS = [
  "/",
  "/zalen",
  ...HALL_LINKS.map((l) => `/zalen/${l.slug}`),
  "/gelegenheden",
  ...OCCASION_LINKS.map((l) => `/gelegenheden/${l.slug}`),
  "/catering",
  "/decoratie",
  "/over-ons",
  "/planner",
  "/reviews",
  "/vacatures",
  "/duurzaamheid",
  "/veelgestelde-vragen",
  "/klachtencommissie",
  "/contact",
  "/algemene-voorwaarden",
  "/privacyverklaring",
  "/toegankelijkheid",
];
