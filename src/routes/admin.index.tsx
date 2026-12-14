import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, FileSignature, MessageSquare } from "lucide-react";
import { getSupabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const { data: bookings } = useQuery({
    queryKey: ["admin", "bookings", "count"],
    queryFn: async () => {
      const { count } = await getSupabase().from("bookings").select("*", { count: "exact", head: true }).eq("status", "aanvraag");
      return count ?? 0;
    },
  });

  const { data: tickets } = useQuery({
    queryKey: ["admin", "tickets", "count"],
    queryFn: async () => {
      const { count } = await getSupabase().from("tickets").select("*", { count: "exact", head: true }).eq("status", "open");
      return count ?? 0;
    },
  });

  const CARDS = [
    { to: "/admin/boekingen", icon: CalendarDays, label: "Openstaande aanvragen", count: bookings ?? 0, sub: "Klik om te beheren" },
    { to: "/admin/tickets", icon: MessageSquare, label: "Openstaande berichten", count: tickets ?? 0, sub: "Klik om te beantwoorden" },
    { to: "/admin/contracten", icon: FileSignature, label: "Contracten", count: null, sub: "Uploaden en koppelen" },
  ];

  return (
    <div>
      <p className="eyebrow">Beheer</p>
      <h1 className="mt-4 text-5xl text-foreground">Overzicht</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {CARDS.map(({ to, icon: Icon, label, count, sub }) => (
          <Link key={to} to={to} className="group border border-border bg-card p-8 hover:border-gold transition-colors duration-500">
            <Icon className="size-6 text-gold" strokeWidth={1.2} />
            <p className="mt-6 font-display text-4xl text-foreground">{count !== null ? count : "→"}</p>
            <p className="mt-2 font-medium text-foreground">{label}</p>
            <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
