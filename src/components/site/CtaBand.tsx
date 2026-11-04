import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  text?: string;
  to: "/planner" | "/contact" | "/registreren" | "/zalen";
  label: string;
}

export function CtaBand({ eyebrow = "Uw evenement", title, text, to, label }: Props) {
  return (
    <section className="section-y">
      <div className="container-lux">
        <Reveal className="gold-frame relative overflow-hidden bg-card px-6 py-16 text-center md:px-16 md:py-24">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden />
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h2 className="mx-auto max-w-3xl text-4xl text-foreground md:text-6xl">{title}</h2>
          {text && <p className="mx-auto mt-6 max-w-xl text-muted-foreground">{text}</p>}
          <Button asChild variant="gold" size="xl" className="mt-10">
            <Link to={to}>
              {label}
              <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
