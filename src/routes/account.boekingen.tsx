import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { Check, Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/site/StatusBadge";
import { bookingsQuery } from "@/lib/portal";
import type { Booking } from "@/lib/supabase";

export const Route = createFileRoute("/account/boekingen")({
  component: BookingsPage,
});

const fmt = (d: string) => format(new Date(`${d}T00:00:00`), "d MMMM yyyy", { locale: nl });

function BookingsPage() {
  const { user } = Route.useRouteContext();
  const { data, isLoading, isError } = useQuery(bookingsQuery(user.id));
  const [selected, setSelected] = useState<Booking | null>(null);

  return (
    <div>
      <p className="eyebrow">Mijn Boekingen</p>
      <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Uw evenementen</h1>

      <div className="mt-12 overflow-x-auto border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40">
              {["Evenement", "Datum", "Zaal", "Gasten", "Status", ""].map((h) => (
                <th key={h} scope="col" className="eyebrow px-5 py-4 text-[0.58rem]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">
                  Boekingen worden geladen
                </td>
              </tr>
            )}
            {isError && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-destructive">
                  Uw boekingen konden niet worden geladen.
                </td>
              </tr>
            )}
            {data?.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                  U heeft nog geen boekingen.{" "}
                  <Link to="/planner" className="link-gold text-gold">
                    Plan uw evenement
                  </Link>
                </td>
              </tr>
            )}
            {data?.map((b) => (
              <tr key={b.id} className="border-b border-border transition-colors hover:bg-surface">
                <td className="px-5 py-5 font-display text-lg text-foreground">{b.event_type}</td>
                <td className="px-5 py-5 text-foreground/80">{fmt(b.event_date)}</td>
                <td className="px-5 py-5 text-foreground/80">{b.hall}</td>
                <td className="px-5 py-5 text-foreground/80">{b.guest_count ?? "–"}</td>
                <td className="px-5 py-5">
                  <StatusBadge status={b.status} />
                </td>
                <td className="px-5 py-5 text-right">
                  <Button variant="goldOutline" size="sm" onClick={() => setSelected(b)}>
                    Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="bg-card border border-border shadow-sm max-w-lg rounded-none">
          {selected && (
            <>
              <DialogHeader>
                <p className="eyebrow text-[0.58rem]">Boeking</p>
                <DialogTitle className="font-display text-4xl font-normal text-foreground">{selected.event_type}</DialogTitle>
                <DialogDescription>
                  {fmt(selected.event_date)} · {selected.hall}
                </DialogDescription>
              </DialogHeader>
              <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                <Row label="Status" value={<StatusBadge status={selected.status} />} />
                <Row label="Aantal gasten" value={selected.guest_count ?? "–"} />
                <Row label="Catering" value={<YesNo v={selected.catering} />} />
                <Row label="Decoratie" value={<YesNo v={selected.decoration} />} />
                <Row label="AV-apparatuur" value={<YesNo v={selected.av_equipment} />} />
                <Row label="Aangevraagd op" value={format(new Date(selected.created_at), "d MMMM yyyy", { locale: nl })} />
              </dl>
              {selected.notes && (
                <div className="mt-4">
                  <p className="eyebrow mb-2 text-[0.58rem] text-muted-foreground">Opmerkingen</p>
                  <p className="whitespace-pre-line text-sm text-foreground/80">{selected.notes}</p>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 py-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}

function YesNo({ v }: { v: boolean }) {
  return v ? <Check className="size-4 text-gold" aria-label="Ja" /> : <Minus className="size-4 text-muted-foreground" aria-label="Nee" />;
}
