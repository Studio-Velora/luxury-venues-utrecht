import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { OCCASION_LINKS } from "@/content/site";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const MAIN_LINKS = [
  { to: "/zalen", label: "Zalen" },
  { to: "/catering", label: "Catering" },
  { to: "/decoratie", label: "Decoratie" },
  { to: "/over-ons", label: "Over Ons" },
  { to: "/contact", label: "Contact" },
] as const;

const navLink =
  "whitespace-nowrap text-[0.7rem] font-normal uppercase tracking-[0.2em] text-foreground/80 transition-colors duration-500 hover:text-gold-dark data-[status=active]:text-gold";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "border-b border-border-gold/40 bg-background/90 py-3 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-6",
      )}
    >
      <div className="container-lux flex items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-7 xl:flex 2xl:gap-9" aria-label="Hoofdnavigatie">
          <Link to="/zalen" className={navLink}>
            Zalen
          </Link>
          <div className="group relative">
            <Link to="/gelegenheden" className={cn(navLink, "inline-flex items-center gap-1.5")}>
              Gelegenheden
              <ChevronDown className="size-3 transition-transform duration-500 group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5 opacity-0 transition-all duration-500 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="bg-card border border-border shadow-sm min-w-56 p-3 shadow-deep">
                {OCCASION_LINKS.map((l) => (
                  <li key={l.slug}>
                    <Link
                      to="/gelegenheden/$slug"
                      params={{ slug: l.slug }}
                      className="block px-4 py-3 font-display text-lg text-foreground/85 transition-colors hover:bg-accent hover:text-gold-dark"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {MAIN_LINKS.slice(1).map((l) => (
            <Link key={l.to} to={l.to} className={navLink}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <Link
            to={user ? "/account" : "/login"}
            aria-label="Mijn Account"
            title="Mijn Account"
            className="flex size-10 items-center justify-center rounded-full border border-border-gold/60 text-foreground/80 transition-colors duration-500 hover:border-gold hover:text-gold"
          >
            <UserRound className="size-4" aria-hidden />
          </Link>
          <Button asChild variant="gold" size="lg" className="hidden md:inline-flex">
            <Link to="/planner">Afspraak Maken</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="flex size-10 items-center justify-center text-foreground xl:hidden"
                aria-label="Menu openen"
              >
                <Menu className="size-6" aria-hidden />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full border-l border-border-gold/50 bg-background p-0 sm:max-w-md [&>button]:hidden">
              <SheetTitle className="sr-only">Navigatie</SheetTitle>
              <div className="flex items-center justify-between border-b border-border px-6 py-6">
                <span className="font-display text-2xl text-foreground">Luxury Venues</span>
                <SheetClose aria-label="Menu sluiten" className="text-foreground">
                  <X className="size-6" aria-hidden />
                </SheetClose>
              </div>
              <nav className="flex flex-col gap-1 overflow-y-auto px-6 py-8" aria-label="Mobiele navigatie">
                <Link to="/" className="py-3 font-display text-3xl text-foreground">
                  Home
                </Link>
                <Link to="/zalen" className="py-3 font-display text-3xl text-foreground">
                  Zalen
                </Link>
                <Link to="/gelegenheden" className="py-3 font-display text-3xl text-foreground">
                  Gelegenheden
                </Link>
                <div className="mb-2 flex flex-col border-l border-gold/40 pl-5">
                  {OCCASION_LINKS.map((l) => (
                    <Link key={l.slug} to="/gelegenheden/$slug" params={{ slug: l.slug }} className="py-2 text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-gold-dark">
                      {l.label}
                    </Link>
                  ))}
                </div>
                {MAIN_LINKS.slice(1).map((l) => (
                  <Link key={l.to} to={l.to} className="py-3 font-display text-3xl text-foreground">
                    {l.label}
                  </Link>
                ))}
                <Link to={user ? "/account" : "/login"} className="py-3 font-display text-3xl text-gold">
                  Mijn Account
                </Link>
                <Button asChild variant="gold" size="xl" className="mt-8">
                  <Link to="/planner">Afspraak Maken</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
