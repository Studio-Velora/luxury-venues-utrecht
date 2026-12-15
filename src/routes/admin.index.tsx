import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { ArrowRight } from "lucide-react";

import { getSupabase } from "@/lib/supabase";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

const fmt = (d: string) => {
  try { return format(new Date(`${d}T00:00:00`), "d MMM yyyy", { locale: nl }); }
  catch { return d; }
};

function AdminOverview() {
  const { data: nieuweAanvragen } = useQuery({
    queryKey: ["admin", "aanvragen"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("*, profiles!bookings_profile_fkey(full_name)")
        .eq("status", "aanvraag")
        .order("created_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return data as any[];
    },
  });

  const { data: aankomend } = useQuery({
    queryKey: ["admin", "aankomend"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("*, profiles!bookings_profile_fkey(full_name)")
        .eq("status", "bevestigd")
        .gte("event_date", today)
        .order("event_date", { ascending: true })
        .limit(8);
      if (error) throw error;
      return data as any[];
    },
  });

  return (
    <div className="space-y-12">
      {/* Nieuwe aanvragen */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="eyebrow text-[0.58rem]">Actie vereist</p>
            <h2 className="mt-1 font-display text-3xl text-foreground">Nieuwe aanvragen</h2>
          </div>
          <Link to="/admin/klanten" className="text-sm text-gold hover:underline underline-offset-2">
            Alle klanten
          </Link>
        </div>

        {nieuweAanvragen?.length === 0 && (
          <p className="text-sm text-muted-foreground border border-border px-6 py-8">Geen openstaande aanvragen.</p>
        )}

        <div className="border border-border divide-y divide-border">
          {nieuweAanvragen?.map((b) => (
            <Link
              key={b.id}
              to="/admin/klanten/$userId"
              params={{ userId: b.user_id }}
              className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-surface transition-colors"
            >
              <div>
                <p className="font-medium text-foreground">{b.profiles?.full_name ?? "Onbekende klant"}</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {b.event_type} · {b.hall} · {b.event_date ? fmt(b.event_date) : "datum n.n.b."}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <StatusBadge status={b.status} />
                <ArrowRight className="size-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Aankomende events */}
      <section>
        <p className="eyebrow text-[0.58rem] mb-1">Planning</p>
        <h2 className="font-display text-3xl text-foreground mb-5">Aankomende evenementen</h2>

        {aankomend?.length === 0 && (
          <p className="text-sm text-muted-foreground border border-border px-6 py-8">Geen bevestigde evenementen ingepland.</p>
        )}

        <div className="border border-border divide-y divide-border">
          {aankomend?.map((b) => (
            <Link
              key={b.id}
              to="/admin/klanten/$userId"
              params={{ userId: b.user_id }}
              className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-surface transition-colors"
            >
              <div className="flex items-center gap-5">
                <div className="text-center min-w-[3rem]">
                  <p className="font-display text-2xl text-gold leading-none">
                    {b.event_date ? format(new Date(`${b.event_date}T00:00:00`), "d", { locale: nl }) : "–"}
                  </p>
                  <p className="eyebrow text-[0.52rem] text-muted-foreground mt-0.5">
                    {b.event_date ? format(new Date(`${b.event_date}T00:00:00`), "MMM", { locale: nl }) : ""}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-foreground">{b.event_type}</p>
                  <p className="text-sm text-muted-foreground">{b.profiles?.full_name} · {b.hall}</p>
                </div>
              </div>
              <ArrowRight className="size-4 text-muted-foreground shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
