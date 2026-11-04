import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("group flex shrink-0 items-center gap-3 whitespace-nowrap", className)} aria-label="Luxury Venues Utrecht, naar de homepage">
      <span className="font-display text-2xl leading-none tracking-wide text-foreground transition-colors duration-500 group-hover:text-gold-dark md:text-[1.7rem]">
        Luxury Venues
      </span>
      <span aria-hidden className="hidden h-6 w-px bg-gold/70 sm:block xl:hidden 2xl:block" />
      <span className="eyebrow hidden text-[0.6rem] sm:inline xl:hidden 2xl:inline">Utrecht</span>
    </Link>
  );
}
