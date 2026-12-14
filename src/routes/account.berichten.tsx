import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { nl } from "date-fns/locale";

import { getSupabase } from "@/lib/supabase";
import { bookingsQuery } from "@/lib/portal";

export const Route = createFileRoute("/account/berichten")({
  component: BerichtenPage,
});

function BerichtenPage() {
  const { user } = Route.useRouteContext();

  // Berichten zijn gekoppeld aan boekingen — toon lijst van boekingen met berichtenthread
  const { data: bookings, isLoading } = useQuery(bookingsQuery(user.id));

  const { data: messageCounts } = useQuery({
    queryKey: ["booking-message-counts", user.id],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("booking_messages")
        .select("booking_id")
        .in("booking_id", bookings?.map((b) => b.id) ?? []);
      if (error) throw error;
      const counts: Record<string, number> = {};
      for (const m of data ?? []) {
        counts[m.booking_id] = (counts[m.booking_id] ?? 0) + 1;
      }
      return counts;
    },
    enabled: (bookings?.length ?? 0) > 0,
  });

  return (
    <div>
      <p className="eyebrow">Mijn Account</p>
      <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Berichten</h1>
      <p className="mt-4 text-muted-foreground max-w-lg">
        Berichten zijn gekoppeld aan uw boeking. Open een boeking om een vraag te stellen of het gesprek te bekijken.
      </p>

      <div className="mt-10 border border-border">
        {isLoading && <p className="p-8 text-muted-foreground text-sm">Laden…</p>}
        {!isLoading && !bookings?.length && (
          <div className="p-8">
            <p className="text-muted-foreground text-sm">U heeft nog geen boekingen.</p>
            <Link to="/planner" className="mt-3 inline-block text-sm text-gold underline-offset-2 hover:underline">
              Plan uw evenement
            </Link>
          </div>
        )}
        {bookings?.map((b) => (
          <Link
            key={b.id}
            to="/account/boekingen"
            className="flex items-center justify-between gap-4 border-b border-border px-6 py-5 hover:bg-surface transition-colors last:border-0"
          >
            <div className="flex items-center gap-4">
              <CalendarDays className="size-5 text-gold shrink-0" strokeWidth={1.3} />
              <div>
                <p className="font-display text-xl text-foreground">{b.event_type}</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {b.event_date
                    ? format(new Date(`${b.event_date}T00:00:00`), "d MMMM yyyy", { locale: nl })
                    : "–"}{" "}
                  · {b.hall}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {messageCounts?.[b.id] ? (
                <span className="eyebrow text-[0.56rem] text-gold bg-gold/10 border border-gold/30 px-2.5 py-1">
                  {messageCounts[b.id]} bericht{messageCounts[b.id] !== 1 ? "en" : ""}
                </span>
              ) : (
                <span className="eyebrow text-[0.56rem] text-muted-foreground">Geen berichten</span>
              )}
              <ChevronRight className="size-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
