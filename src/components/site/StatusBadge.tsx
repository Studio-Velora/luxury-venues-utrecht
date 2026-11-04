import { statusLabel } from "@/lib/portal";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string | null | undefined }) {
  const s = (status ?? "aanvraag").toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-3 py-1 text-[0.62rem] uppercase tracking-[0.18em]",
        s === "bevestigd" && "border-gold bg-gold/15 text-gold-light",
        s === "afgerond" && "border-success/50 text-success",
        s === "geannuleerd" && "border-destructive/50 text-destructive",
        !["bevestigd", "afgerond", "geannuleerd"].includes(s) && "border-border-gold/60 text-cream/80",
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {statusLabel(s)}
    </span>
  );
}
