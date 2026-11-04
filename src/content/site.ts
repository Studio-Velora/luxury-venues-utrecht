export const CONTACT = {
  email: "info@luxuryvenues.nl",
  city: "Utrecht",
  country: "Nederland",
  lat: 52.125633,
  lng: 5.0874222,
};

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${CONTACT.lat},${CONTACT.lng}&z=15&output=embed`;

export const OCCASION_LINKS = [
  { to: "/gelegenheden/bruiloften", label: "Bruiloften" },
  { to: "/gelegenheden/congressen", label: "Congressen" },
  { to: "/gelegenheden/feesten", label: "Feesten" },
  { to: "/gelegenheden/lezingen", label: "Lezingen" },
  { to: "/gelegenheden/beurzen", label: "Beurzen" },
] as const;

export const HALL_LINKS = [
  { to: "/zalen/diamond-ballroom", label: "Diamond Ballroom" },
  { to: "/zalen/silver-ballroom", label: "Silver Ballroom" },
  { to: "/zalen/luxury-ballroom", label: "Luxury Ballroom" },
] as const;

/** Every public, indexable path — used for the sitemap. */
export const PUBLIC_PATHS = [
  "/",
  "/zalen",
  ...HALL_LINKS.map((l) => l.to),
  "/gelegenheden",
  ...OCCASION_LINKS.map((l) => l.to),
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
