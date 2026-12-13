import { Link } from "@tanstack/react-router";
import { CONTACT, HALL_LINKS, OCCASION_LINKS } from "@/content/site";

const INFO_LINKS = [
  { to: "/catering", label: "Catering" },
  { to: "/decoratie", label: "Decoratie" },
  { to: "/over-ons", label: "Over Ons" },
  { to: "/reviews", label: "Reviews" },
  { to: "/duurzaamheid", label: "Duurzaamheid" },
  { to: "/vacatures", label: "Vacatures" },
  { to: "/veelgestelde-vragen", label: "Veelgestelde Vragen" },
  { to: "/klachtencommissie", label: "Klachtencommissie" },
  { to: "/toegankelijkheid", label: "Toegankelijkheid" },
] as const;

const linkCls = "text-sm text-muted-foreground transition-colors duration-500 hover:text-gold-dark";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border-gold/40 bg-cream">
      <div className="container-lux py-20">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-border pb-14 md:flex-row md:items-end">
          <div>
            <p className="font-display text-4xl text-gold md:text-5xl">Luxury Venues</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="h-px w-12 bg-gold/70" />
              <span className="eyebrow text-[0.6rem]">Utrecht · Sinds 2000</span>
            </div>
          </div>
          <p className="max-w-sm font-display text-xl italic text-foreground/70">
            “We think for you, we think with you, we think of you.”
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 pt-14 md:grid-cols-4">
          <div>
            <h3 className="eyebrow mb-6 font-sans">Zalen</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/zalen" className={linkCls}>
                  Alle zalen
                </Link>
              </li>
              {HALL_LINKS.map((l) => (
                <li key={l.slug}>
                  <Link to="/zalen/$slug" params={{ slug: l.slug }} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-6 font-sans">Gelegenheden</h3>
            <ul className="space-y-3">
              {OCCASION_LINKS.map((l) => (
                <li key={l.slug}>
                  <Link to="/gelegenheden/$slug" params={{ slug: l.slug }} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-6 font-sans">Informatie</h3>
            <ul className="space-y-3">
              {INFO_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-6 font-sans">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${CONTACT.email}`} className={linkCls}>
                  {CONTACT.email}
                </a>
              </li>
              <li>
                {CONTACT.city}, {CONTACT.country}
              </li>
              <li>Bezichtiging uitsluitend op afspraak</li>
              <li className="pt-2 text-xs text-muted-foreground/70">
                {CONTACT.address}, {CONTACT.postalCode} {CONTACT.city}
              </li>
              <li className="text-xs text-muted-foreground/70">KvK {CONTACT.kvk}</li>
              <li className="pt-3">
                <Link to="/planner" className="link-gold text-gold">
                  Plan uw evenement
                </Link>
              </li>
              <li>
                <Link to="/account" className={linkCls}>
                  Mijn Account
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-lux flex flex-col gap-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 Luxury Venues Utrecht</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacyverklaring" className={linkCls}>
                Privacyverklaring
              </Link>
            </li>
            <li>
              <Link to="/algemene-voorwaarden" className={linkCls}>
                Algemene Voorwaarden
              </Link>
            </li>
            <li>
              <Link to="/toegankelijkheid" className={linkCls}>
                Toegankelijkheid
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
