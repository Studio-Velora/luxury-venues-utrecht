import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, text, align = "center", className }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h2 className="text-4xl text-foreground md:text-6xl">{title}</h2>
      <div className={cn("gold-rule mt-7 w-24", centered && "mx-auto")} />
      {text && <p className="mt-7 text-base leading-relaxed text-muted-foreground md:text-lg">{text}</p>}
    </Reveal>
  );
}

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)} aria-hidden>
      <span className="gold-rule w-16 md:w-32" />
      <span className="size-1.5 rotate-45 bg-gold" />
      <span className="gold-rule w-16 md:w-32" />
    </div>
  );
}
