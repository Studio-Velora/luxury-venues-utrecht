import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { ArrowRight, CalendarDays, FileSignature } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/site/StatusBadge";
import { bookingsQuery, contractsQuery, profileQuery, upcomingBookings } from "@/lib/portal";
import { displayName } from "@/lib/auth";

export const Route = createFileRoute("/account/")({
  component: Overview,
});

function Overview() {
  const { user } = Route.useRouteContext();
  const bookings = useQuery(bookingsQuery(user.id));
  const contracts = useQuery(contractsQuery(user.id));
  const profile = useQuery(profileQuery(user.id));

  const name = profile.data?.full_name?.split(" ")[0] || displayName(user);
  const upcoming = upcomingBookings(bookings.data ?? []);
  const pending = (contracts.data ?? []).filter((c) => !c.signed);

  return (
    <div>
      <p className="eyebrow">Overzicht</p>
      <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Welkom, {name}</h1>
      <p className="mt-4 text-muted-foreground">Hier vindt u al uw aanvragen, boekingen en contracten.</p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="bg-card border border-border shadow-sm p-8">
          <div className="flex items-center justify-between">
            <CalendarDays className="size-6 text-gold" strokeWidth={1.2} aria-hidden />
            <span className="text-gold-gradient font-display text-6xl">{bookings.isLoading ? "–" : upcoming.length}</span>
          </div>
          <h2 className="mt-6 text-2xl text-foreground">Aankomende evenementen</h2>
          {upcoming[0] ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Eerstvolgende: {upcoming[0].event_type} op{" "}
              {format(new Date(`${upcoming[0].event_date}T00:00:00`), "d MMMM yyyy", { locale: nl })}
            </p>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">Nog geen aankomende evenementen.</p>
          )}
          <Link to="/account/boekingen" className="link-gold mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
            Bekijk boekingen <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
        <div className="bg-card border border-border shadow-sm p-8">
          <div className="flex items-center justify-between">
            <FileSignature className="size-6 text-gold" strokeWidth={1.2} aria-hidden />
            <span className="text-gold-gradient font-display text-6xl">{contracts.isLoading ? "–" : pending.length}</span>
          </div>
          <h2 className="mt-6 text-2xl text-foreground">Openstaande contracten</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {pending.length ? "Er wachten contracten op uw ondertekening." : "Alle contracten zijn ondertekend."}
          </p>
          <Link to="/account/contracten" className="link-gold mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
            Bekijk contracten <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="mt-12 border border-border p-8">
        <h2 className="text-3xl text-foreground">Recente aanvragen</h2>
        {bookings.isError && <p className="mt-4 text-sm text-destructive">Uw boekingen konden niet worden geladen.</p>}
        {bookings.data && bookings.data.length === 0 && (
          <div className="mt-6">
            <p className="text-muted-foreground">U heeft nog geen aanvragen gedaan.</p>
            <Button asChild variant="gold" size="lg" className="mt-6">
              <Link to="/planner">Plan Uw Evenement</Link>
            </Button>
          </div>
        )}
        <ul className="mt-6 divide-y divide-border">
          {(bookings.data ?? []).slice(0, 3).map((b) => (
            <li key={b.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <p className="font-display text-xl text-foreground">{b.event_type}</p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(`${b.event_date}T00:00:00`), "d MMMM yyyy", { locale: nl })} · {b.hall}
                </p>
              </div>
              <StatusBadge status={b.status} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
