import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search, ArrowRight } from "lucide-react";

import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/site/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import { fieldClass } from "@/components/site/FormBits";

export const Route = createFileRoute("/admin/klanten")({
  component: AdminKlanten,
});

function AdminKlanten() {
  const [search, setSearch] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "klanten"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("profiles")
        .select("id, full_name, phone, created_at, bookings(id, event_type, event_date, hall, status)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as any[];
    },
  });

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = search.toLowerCase().trim();
    if (!q) return data;
    return data.filter((p) =>
      p.full_name?.toLowerCase().includes(q) ||
      p.bookings?.some((b: any) => b.event_type?.toLowerCase().includes(q) || b.hall?.toLowerCase().includes(q))
    );
  }, [data, search]);

  return (
    <div>
      <p className="eyebrow">Admin</p>
      <h1 className="mt-4 text-5xl text-foreground">Klanten</h1>

      <div className="mt-8 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Zoek op naam of evenement…"
          className={`${fieldClass} pl-9`}
        />
      </div>

      <div className="mt-6 border border-border divide-y divide-border">
        {isLoading && <p className="px-6 py-10 text-center text-muted-foreground text-sm">Laden…</p>}
        {!isLoading && filtered.length === 0 && (
          <p className="px-6 py-10 text-center text-muted-foreground text-sm">Geen klanten gevonden.</p>
        )}
        {filtered.map((p) => {
          const latest = p.bookings?.[0];
          const openAanvragen = p.bookings?.filter((b: any) => b.status === "aanvraag").length ?? 0;
          return (
            <Link
              key={p.id}
              to="/admin/klanten/$userId"
              params={{ userId: p.id }}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-surface transition-colors"
            >
              <div>
                <div className="flex items-center gap-3">
                  <p className="font-medium text-foreground">{p.full_name ?? "–"}</p>
                  {openAanvragen > 0 && (
                    <span className="eyebrow text-[0.52rem] bg-gold/10 text-gold border border-gold/30 px-2 py-0.5">
                      {openAanvragen} nieuwe aanvraag{openAanvragen !== 1 ? "en" : ""}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {p.bookings?.length ?? 0} boeking{p.bookings?.length !== 1 ? "en" : ""}
                  {latest ? ` · Laatste: ${latest.event_type}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {latest && <StatusBadge status={latest.status} />}
                <ArrowRight className="size-4 text-muted-foreground" />
              </div>
            </Link>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{filtered.length} klant{filtered.length !== 1 ? "en" : ""}</p>
    </div>
  );
}
