import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("group flex items-center gap-3", className)} aria-label="Luxury Venues Utrecht, naar de homepage">
      <span className="font-display text-2xl leading-none tracking-wide text-cream transition-colors duration-500 group-hover:text-gold-light md:text-[1.7rem]">
        Luxury Venues
      </span>
      <span aria-hidden className="h-6 w-px bg-gold/70" />
      <span className="eyebrow hidden text-[0.6rem] sm:inline">Utrecht</span>
    </Link>
  );
}
