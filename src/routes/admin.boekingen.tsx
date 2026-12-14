import { useState, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Check, Minus, Search, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getSupabase, type Booking } from "@/lib/supabase";
import { areaClass, fieldClass } from "@/components/site/FormBits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/boekingen")({
  component: AdminBookings,
});

type BookingWithProfile = Booking & {
  profiles: { full_name: string | null; phone: string | null } | null;
};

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
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("alle");
  const [selected, setSelected] = useState<BookingWithProfile | null>(null);
  const [tab, setTab] = useState<"details" | "berichten" | "notities">("details");
  const [replyText, setReplyText] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "bookings"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("*, profiles(full_name, phone)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as BookingWithProfile[];
    },
  });

  const { data: messages } = useQuery({
    queryKey: ["admin", "booking-messages", selected?.id],
    enabled: !!selected?.id,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("booking_messages")
        .select("*")
        .eq("booking_id", selected!.id)
        .order("created_at");
      if (error) throw error;
      return data;
    },
    refetchInterval: 10000,
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status, booking }: { id: string; status: string; booking?: BookingWithProfile }) => {
      const { error } = await getSupabase().from("bookings").update({ status }).eq("id", id);
      if (error) throw error;

      if (["bevestigd", "afgerond", "geannuleerd"].includes(status) && booking?.user_id) {
        try {
          await fetch(
            "https://xqizhrzjwqoxlxnjufrh.supabase.co/functions/v1/send-status-email",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                booking_id: id,
                status,
                user_id: booking.user_id,
                client_name: booking.profiles?.full_name ?? "",
                event_type: booking.event_type,
                event_date: booking.event_date,
                hall: booking.hall,
              }),
            },
          );
        } catch {
          // e-mail fout stopt de statuswijziging niet
        }
      }
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["admin", "bookings"] });
      qc.invalidateQueries({ queryKey: ["admin", "bookings", "count"] });
      if (selected?.id === vars.id) setSelected((p) => p ? { ...p, status: vars.status } : null);
      toast.success("Status bijgewerkt");
    },
    onError: () => toast.error("Status kon niet worden bijgewerkt"),
  });

  const saveNote = useMutation({
    mutationFn: async ({ id, note }: { id: string; note: string }) => {
      const { error } = await getSupabase().from("bookings").update({ admin_notes: note }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Notitie opgeslagen"); qc.invalidateQueries({ queryKey: ["admin", "bookings"] }); },
    onError: () => toast.error("Kon notitie niet opslaan"),
  });

  const sendReply = useMutation({
    mutationFn: async () => {
      if (!replyText.trim() || !selected) return;
      const { error } = await getSupabase().from("booking_messages").insert({
        booking_id: selected.id,
        sender: "admin",
        body: replyText.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setReplyText("");
      qc.invalidateQueries({ queryKey: ["admin", "booking-messages", selected?.id] });
    },
    onError: () => toast.error("Kon bericht niet versturen"),
  });

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = search.toLowerCase().trim();
    return data.filter((b) => {
      if (filterStatus !== "alle" && b.status !== filterStatus) return false;
      if (!q) return true;
      return (
        b.profiles?.full_name?.toLowerCase().includes(q) ||
        b.event_type?.toLowerCase().includes(q) ||
        b.hall?.toLowerCase().includes(q) ||
        b.event_date?.includes(q)
      );
    });
  }, [data, search, filterStatus]);

  function openBooking(b: BookingWithProfile) {
    setSelected(b);
    setAdminNote((b as any).admin_notes ?? "");
    setTab("details");
  }

  return (
    <div>
      <p className="eyebrow">Admin</p>
      <h1 className="mt-4 text-5xl text-foreground">Boekingen</h1>

      <div className="mt-8 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-56">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Zoek op naam, zaal, evenement…"
            className={`${fieldClass} pl-9`}
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {[{ value: "alle", label: "Alle" }, ...STATUS_OPTIONS].map((s) => (
            <button
              key={s.value}
              onClick={() => setFilterStatus(s.value)}
              className={cn(
                "eyebrow px-4 py-2 text-[0.58rem] border transition-colors",
                filterStatus === s.value
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-border text-muted-foreground hover:border-gold/50",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto border border-border">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40 bg-cream">
              {["Klant", "Evenement", "Datum", "Zaal", "Status", ""].map((h) => (
                <th key={h} scope="col" className="eyebrow px-5 py-4 text-[0.58rem]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">Laden…</td></tr>}
            {!isLoading && filtered.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">Geen boekingen gevonden.</td></tr>}
            {filtered.map((b) => (
              <tr key={b.id} className="border-b border-border hover:bg-surface transition-colors">
                <td className="px-5 py-4 font-medium text-foreground">{b.profiles?.full_name ?? "–"}</td>
                <td className="px-5 py-4 text-foreground/80">{b.event_type}</td>
                <td className="px-5 py-4 text-foreground/80">{b.event_date ? fmt(b.event_date) : "–"}</td>
                <td className="px-5 py-4 text-foreground/80">{b.hall}</td>
                <td className="px-5 py-4">
                  <select
                    value={b.status}
                    onChange={(e) => updateStatus.mutate({ id: b.id, status: e.target.value, booking: b })}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-transparent border border-border text-xs py-1.5 px-2 cursor-pointer focus:outline-none focus:border-gold"
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </td>
                <td className="px-5 py-4 text-right">
                  <Button variant="goldOutline" size="sm" onClick={() => openBooking(b)}>Beheer</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{filtered.length} boeking{filtered.length !== 1 ? "en" : ""}</p>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="bg-card border border-border shadow-sm max-w-2xl rounded-none p-0 overflow-hidden">
          {selected && (
            <>
              <DialogHeader className="px-8 pt-8 pb-0">
                <p className="eyebrow text-[0.58rem] text-muted-foreground">{selected.profiles?.full_name ?? "Klant"}</p>
                <DialogTitle className="font-display text-4xl font-normal">{selected.event_type}</DialogTitle>
                <p className="text-sm text-muted-foreground mt-1">{selected.event_date ? fmt(selected.event_date) : "–"} · {selected.hall}</p>
              </DialogHeader>

              <div className="flex border-b border-border mt-6">
                {(["details", "berichten", "notities"] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)}
                    className={cn(
                      "eyebrow px-6 py-3 text-[0.58rem] border-b-2 transition-colors",
                      tab === t ? "border-gold text-gold" : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t === "details" ? "Details" : t === "berichten" ? "Berichten" : "Interne notitie"}
                  </button>
                ))}
              </div>

              <div className="px-8 py-6 min-h-64">
                {tab === "details" && (
                  <>
                    <div className="mb-5">
                      <p className="eyebrow mb-3 text-[0.58rem] text-muted-foreground">Status wijzigen</p>
                      <div className="flex gap-2 flex-wrap">
                        {STATUS_OPTIONS.map((s) => (
                          <button key={s.value}
                            onClick={() => updateStatus.mutate({ id: selected.id, status: s.value, booking: selected })}
                            className={cn(
                              "eyebrow text-[0.56rem] px-4 py-2 border transition-colors",
                              selected.status === s.value ? "border-gold bg-gold/10 text-gold" : "border-border text-muted-foreground hover:border-gold/50",
                            )}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <dl className="divide-y divide-border border-y border-border text-sm">
                      <Row label="Gasten">{selected.guest_count ?? "–"}</Row>
                      <Row label="Telefoon">{selected.profiles?.phone ?? "–"}</Row>
                      <Row label="Catering"><YesNo v={selected.catering} /></Row>
                      <Row label="Decoratie"><YesNo v={selected.decoration} /></Row>
                      <Row label="AV-apparatuur"><YesNo v={selected.av_equipment} /></Row>
                      <Row label="Aangevraagd">{format(new Date(selected.created_at), "d MMMM yyyy", { locale: nl })}</Row>
                    </dl>
                    {selected.notes && (
                      <div className="mt-5">
                        <p className="eyebrow mb-2 text-[0.58rem] text-muted-foreground">Opmerkingen klant</p>
                        <p className="whitespace-pre-line text-sm text-foreground/80 bg-surface border border-border p-4">{selected.notes}</p>
                      </div>
                    )}
                  </>
                )}

                {tab === "berichten" && (
                  <div className="flex flex-col gap-4">
                    <div className="max-h-72 overflow-y-auto space-y-3">
                      {!messages?.length && <p className="text-sm text-muted-foreground">Nog geen berichten met deze klant.</p>}
                      {messages?.map((m: any) => (
                        <div key={m.id} className={cn("flex", m.sender === "admin" ? "justify-end" : "justify-start")}>
                          <div className={cn(
                            "max-w-sm px-4 py-3 text-sm",
                            m.sender === "admin" ? "bg-gold text-primary-foreground" : "bg-surface border border-border",
                          )}>
                            <p className="whitespace-pre-line">{m.body}</p>
                            <p className={cn("mt-1 text-xs", m.sender === "admin" ? "text-primary-foreground/70" : "text-muted-foreground")}>
                              {format(new Date(m.created_at), "d MMM HH:mm", { locale: nl })}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 border-t border-border pt-4">
                      <Textarea value={replyText} onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Typ een bericht aan de klant… (Cmd+Enter)" rows={2}
                        className={`${areaClass} flex-1`}
                        onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendReply.mutate(); }}
                      />
                      <Button variant="gold" size="icon" className="h-auto px-4" onClick={() => sendReply.mutate()} disabled={!replyText.trim()}>
                        <Send className="size-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {tab === "notities" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground">Alleen voor jou zichtbaar — de klant ziet dit niet.</p>
                    <Textarea value={adminNote} onChange={(e) => setAdminNote(e.target.value)}
                      placeholder="bijv. Betaalt altijd laat. Geen DJ van buiten. Allergisch voor noten."
                      rows={6} className={areaClass}
                    />
                    <Button variant="gold" onClick={() => saveNote.mutate({ id: selected.id, note: adminNote })} disabled={saveNote.isPending}>
                      Opslaan
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 py-3 text-sm">
      <dt className="text-muted-foreground shrink-0">{label}</dt>
      <dd className="text-foreground text-right">{children}</dd>
    </div>
  );
}

function YesNo({ v }: { v: boolean }) {
  return v ? <Check className="size-4 text-gold" /> : <Minus className="size-4 text-muted-foreground" />;
}
