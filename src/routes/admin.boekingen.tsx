import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Check, Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/site/StatusBadge";
import { getSupabase, type Booking } from "@/lib/supabase";

export const Route = createFileRoute("/admin/boekingen")({
  component: AdminBookings,
});

const STATUS_OPTIONS = [
  { value: "aanvraag", label: "Aanvraag" },
  { value: "bevestigd", label: "Bevestigd" },
  { value: "afgerond", label: "Afgerond" },
  { value: "geannuleerd", label: "Geannuleerd" },
] as const;

const fmt = (d: string) => {
  try { return format(new Date(`${d}T00:00:00`), "d MMM yyyy", { locale: nl }); }
  catch { return d; }
};

function AdminBookings() {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<Booking | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "bookings"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("*, profiles(full_name, phone)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as (Booking & { profiles: { full_name: string | null; phone: string | null } | null })[];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await getSupabase().from("bookings").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "bookings"] });
      qc.invalidateQueries({ queryKey: ["admin", "bookings", "count"] });
      toast.success("Status bijgewerkt");
      setSelected(null);
    },
    onError: () => toast.error("Status kon niet worden bijgewerkt"),
  });

  return (
    <div>
      <p className="eyebrow">Admin</p>
      <h1 className="mt-4 text-5xl text-foreground">Boekingen</h1>

      <div className="mt-10 overflow-x-auto border border-border">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40 bg-cream">
              {["Klant", "Evenement", "Datum", "Zaal", "Gasten", "Status", ""].map((h) => (
                <th key={h} scope="col" className="eyebrow px-5 py-4 text-[0.58rem]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-muted-foreground">Laden…</td></tr>
            )}
            {data?.map((b) => (
              <tr key={b.id} className="border-b border-border hover:bg-surface transition-colors">
                <td className="px-5 py-4 text-foreground">{(b as any).profiles?.full_name ?? "–"}</td>
                <td className="px-5 py-4 font-display text-lg text-foreground">{b.event_type}</td>
                <td className="px-5 py-4 text-foreground/80">{b.event_date ? fmt(b.event_date) : "–"}</td>
                <td className="px-5 py-4 text-foreground/80">{b.hall}</td>
                <td className="px-5 py-4 text-foreground/80">{b.guest_count ?? "–"}</td>
                <td className="px-5 py-4"><StatusBadge status={b.status} /></td>
                <td className="px-5 py-4 text-right">
                  <Button variant="goldOutline" size="sm" onClick={() => setSelected(b)}>Beheer</Button>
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
                <p className="eyebrow text-[0.58rem]">Boeking beheren</p>
                <DialogTitle className="font-display text-4xl font-normal">{selected.event_type}</DialogTitle>
              </DialogHeader>

              <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                <Row label="Status" value={<StatusBadge status={selected.status} />} />
                <Row label="Datum" value={selected.event_date ? fmt(selected.event_date) : "–"} />
                <Row label="Zaal" value={selected.hall} />
                <Row label="Gasten" value={selected.guest_count ?? "–"} />
                <Row label="Catering" value={<YesNo v={selected.catering} />} />
                <Row label="Decoratie" value={<YesNo v={selected.decoration} />} />
                <Row label="AV" value={<YesNo v={selected.av_equipment} />} />
              </dl>

              {selected.notes && (
                <div className="mt-4">
                  <p className="eyebrow mb-2 text-[0.58rem] text-muted-foreground">Notities</p>
                  <p className="whitespace-pre-line text-sm text-foreground/80">{selected.notes}</p>
                </div>
              )}

              <div className="mt-6">
                <p className="eyebrow mb-3 text-[0.58rem] text-muted-foreground">Status wijzigen</p>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((s) => (
                    <Button
                      key={s.value}
                      variant={selected.status === s.value ? "gold" : "goldOutline"}
                      size="sm"
                      disabled={updateStatus.isPending}
                      onClick={() => updateStatus.mutate({ id: selected.id, status: s.value })}
                    >
                      {s.label}
                    </Button>
                  ))}
                </div>
              </div>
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
      <dd>{value}</dd>
    </div>
  );
}

function YesNo({ v }: { v: boolean }) {
  return v ? <Check className="size-4 text-gold" /> : <Minus className="size-4 text-muted-foreground" />;
}
