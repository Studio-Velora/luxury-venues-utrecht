import { MAP_EMBED_URL } from "@/content/site";
import { cn } from "@/lib/utils";

export function MapEmbed({ className }: { className?: string }) {
  return (
    <div className={cn("gold-frame relative aspect-[16/10] w-full overflow-hidden bg-surface md:aspect-[21/9]", className)}>
      <iframe
        title="Locatie van Luxury Venues Utrecht op Google Maps"
        src={MAP_EMBED_URL}
        className="absolute inset-0 h-full w-full grayscale invert-[0.92] contrast-[0.9]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
