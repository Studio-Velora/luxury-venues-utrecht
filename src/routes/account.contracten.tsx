import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { CheckCircle2, Clock3, Download, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contractsQuery } from "@/lib/portal";

export const Route = createFileRoute("/account/contracten")({
  component: ContractsPage,
});

function isSafeUrl(url: string) {
  return /^https:\/\//i.test(url);
}

function ContractsPage() {
  const { user } = Route.useRouteContext();
  const { data, isLoading, isError } = useQuery(contractsQuery(user.id));

  return (
    <div>
      <p className="eyebrow">Mijn Contracten</p>
      <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Uw contracten</h1>
      <p className="mt-4 text-muted-foreground">Contracten verschijnen hier zodra uw eventmanager ze heeft opgesteld.</p>

      <div className="mt-12 space-y-4">
        {isLoading && <p className="text-muted-foreground">Contracten worden geladen</p>}
        {isError && <p className="text-destructive">Uw contracten konden niet worden geladen.</p>}
        {data?.length === 0 && (
          <div className="border border-dashed border-border-gold/60 p-12 text-center">
            <FileText className="mx-auto size-8 text-gold" strokeWidth={1.1} aria-hidden />
            <p className="mt-4 text-muted-foreground">Er zijn nog geen contracten beschikbaar.</p>
          </div>
        )}
        {data?.map((c) => (
          <article key={c.id} className="bg-card border border-border shadow-sm flex flex-wrap items-center justify-between gap-6 p-6 md:p-8">
            <div className="flex items-start gap-5">
              <FileText className="mt-1 size-6 text-gold" strokeWidth={1.2} aria-hidden />
              <div>
                <h2 className="font-display text-2xl text-foreground">{c.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">Opgesteld op {format(new Date(c.created_at), "d MMMM yyyy", { locale: nl })}</p>
                <p className={`mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] ${c.signed ? "text-success" : "text-gold"}`}>
                  {c.signed ? <CheckCircle2 className="size-4" aria-hidden /> : <Clock3 className="size-4" aria-hidden />}
                  {c.signed ? "Ondertekend" : "Wacht op ondertekening"}
                </p>
              </div>
            </div>
            {c.pdf_url && isSafeUrl(c.pdf_url) ? (
              <Button asChild variant="goldOutline" size="lg">
                <a href={c.pdf_url} target="_blank" rel="noopener noreferrer">
                  <Download /> Download PDF
                </a>
              </Button>
            ) : (
              <span className="text-xs text-muted-foreground">PDF nog niet beschikbaar</span>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
