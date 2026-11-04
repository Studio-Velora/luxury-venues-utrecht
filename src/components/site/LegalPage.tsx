import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  updated: string;
  intro?: string;
  toc: { id: string; label: string }[];
  children: ReactNode;
}

export function LegalPage({ eyebrow, title, updated, intro, toc, children }: Props) {
  return (
    <>
    <div className="pb-20 pt-40 md:pt-48">
      <div className="container-lux">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="text-5xl text-cream md:text-7xl">{title}</h1>
          <div className="gold-rule mt-8 w-28" />
          <p className="mt-6 text-sm text-muted-foreground">Laatst bijgewerkt: {updated}</p>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">{intro}</p>}
        </Reveal>
      </div>
    </div>

    <section className="section-y section-light">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-4 text-[0.6rem] text-muted-foreground">Inhoud</p>
            <ol className="space-y-2 border-l border-border-gold/50 pl-5 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-muted-foreground transition-colors hover:text-gold-light">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <article className="prose-lux max-w-3xl text-ink/80">{children}</article>
        </div>
      </div>
    </section>
    </>
  );
}
