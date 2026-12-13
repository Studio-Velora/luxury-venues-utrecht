import { Star } from "lucide-react";
import type { Review } from "@/content/reviews";

export function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} van de 5 sterren`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-gold text-gold" aria-hidden />
      ))}
    </div>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col border border-border bg-card p-8 shadow-sm transition-colors duration-500 hover:border-gold">
      <Stars count={review.rating} />
      <blockquote className="mt-6 flex-1 font-display text-xl leading-snug text-foreground/90">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-8 border-t border-border pt-5">
        <p className="text-sm font-medium text-foreground">{review.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {review.event} · {review.date}
        </p>
      </figcaption>
    </figure>
  );
}
