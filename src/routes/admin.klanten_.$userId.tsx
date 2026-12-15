import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { ChevronLeft, Check, Minus, Send, Upload, FileText, ExternalLink, CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/site/StatusBadge";
import { areaClass, fieldClass, Field } from "@/components/site/FormBits";
import { getSupabase, type Booking } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/klanten_/$userId")({
  component: KlantPage,
});

const fmt = (d: string) => {
  try { return format(new Date(`${d}T00:00:00`), "d MMMM yyyy", { locale: nl }); }
  catch { return d; }
};

function KlantPage() {
  const { userId } = Route.useParams();
  const qc = useQueryClient();
  const [openBookingId, setOpenBookingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [adminNote, setAdminNote] = useState("");
  const [confirmDate, setConfirmDate] = useState("");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = { current: null as HTMLInputElement | null };

  const { data: profile } = useQuery({
    queryKey: ["admin", "klant-profile", userId],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      if (error) throw error;
      return data;
    },
  });

  const { data: bookings, isLoading } = useQuery({
    queryKey: ["admin", "klant-bookings", userId],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Booking[];
    },
  });

  const openBooking = bookings?.find((b) => b.id === openBookingId);

  const { data: messages } = useQuery({
    queryKey: ["admin", "klant-messages", openBookingId],
    enabled: !!openBookingId,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("booking_messages")
        .select("*")
        .eq("booking_id", openBookingId)
        .order("created_at");
      if (error) throw error;
      return data as any[];
    },
    refetchInterval: 10000,
  });

  const { data: contracts } = useQuery({
    queryKey: ["admin", "klant-contracts", userId],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("contracts")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as any[];
    },
  });

  const accepteer = useMutation({
    mutationFn: async ({ bookingId, date }: { bookingId: string; date: string }) => {
      const { error } = await getSupabase()
        .from("bookings")
        .update({ status: "bevestigd", event_date: date || undefined })
        .eq("id", bookingId);
      if (error) throw error;

      // Stuur bevestigings-e-mail
      const booking = bookings?.find((b) => b.id === bookingId);
      if (booking) {
        try {
          await fetch("https://xqizhrzjwqoxlxnjufrh.supabase.co/functions/v1/send-status-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              booking_id: bookingId,
              status: "bevestigd",
              user_id: userId,
              client_name: profile?.full_name ?? "",
              event_type: booking.event_type,
              event_date: date || booking.event_date,
              hall: booking.hall,
            }),
          });
        } catch { /* e-mail fout stopt de flow niet */ }
      }
    },
    onSuccess: () => {
      toast.success("Boeking bevestigd — klant ontvangt een e-mail");
      setConfirmDate("");
      qc.invalidateQueries({ queryKey: ["admin", "klant-bookings", userId] });
      qc.invalidateQueries({ queryKey: ["admin", "aanvragen"] });
    },
    onError: (e: any) => toast.error(`Kon boeking niet bevestigen: ${e?.message ?? "onbekende fout"}`),
  });

  const wijs_af = useMutation({
    mutationFn: async (bookingId: string) => {
      const { error } = await getSupabase()
        .from("bookings")
        .update({ status: "geannuleerd" })
        .eq("id", bookingId);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Aanvraag afgewezen");
      qc.invalidateQueries({ queryKey: ["admin", "klant-bookings", userId] });
      qc.invalidateQueries({ queryKey: ["admin", "aanvragen"] });
    },
    onError: () => toast.error("Kon aanvraag niet afwijzen"),
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await getSupabase().from("bookings").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Status bijgewerkt");
      qc.invalidateQueries({ queryKey: ["admin", "klant-bookings", userId] });
    },
  });

  const saveNote = useMutation({
    mutationFn: async ({ id, note }: { id: string; note: string }) => {
      const { error } = await getSupabase().from("bookings").update({ admin_notes: note }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Notitie opgeslagen"); qc.invalidateQueries({ queryKey: ["admin", "klant-bookings", userId] }); },
  });

  const sendReply = useMutation({
    mutationFn: async () => {
      if (!replyText.trim() || !openBookingId) return;
      const { error } = await getSupabase().from("booking_messages").insert({
        booking_id: openBookingId,
        sender: "admin",
        body: replyText.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setReplyText("");
      qc.invalidateQueries({ queryKey: ["admin", "klant-messages", openBookingId] });
    },
    onError: () => toast.error("Kon bericht niet versturen"),
  });

  async function uploadContract() {
    const input = document.getElementById("contract-file") as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file || !uploadTitle.trim()) { toast.error("Vul titel in en kies een PDF"); return; }
    setUploading(true);
    try {
      const path = `${userId}/${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
      const { error: se } = await getSupabase().storage.from("contracts").upload(path, file);
      if (se) throw se;
      const { data: urlData } = getSupabase().storage.from("contracts").getPublicUrl(path);
      const { error: de } = await getSupabase().from("contracts").insert({
        user_id: userId,
        booking_id: openBookingId,
        title: uploadTitle.trim(),
        pdf_url: urlData.publicUrl,
        signed: false,
      });
      if (de) throw de;
      toast.success("Contract geüpload");
      setUploadTitle("");
      if (input) input.value = "";
      qc.invalidateQueries({ queryKey: ["admin", "klant-contracts", userId] });
    } catch { toast.error("Upload mislukt"); }
    finally { setUploading(false); }
  }

  return (
    <div>
      <Link to="/admin/klanten" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ChevronLeft className="size-4" /> Alle klanten
      </Link>

      {/* Klant header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-[0.58rem]">Klantpagina</p>
          <h1 className="mt-2 text-5xl text-foreground">{profile?.full_name ?? "–"}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{profile?.phone ?? ""}</p>
        </div>
        <div className="text-right">
          <p className="eyebrow text-[0.56rem] text-muted-foreground">{bookings?.length ?? 0} boeking{bookings?.length !== 1 ? "en" : ""}</p>
        </div>
      </div>

      <div className="mt-10 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        {/* Links: boekingen */}
        <div className="space-y-4">
          <p className="eyebrow text-[0.58rem]">Boekingen</p>

          {isLoading && <p className="text-sm text-muted-foreground">Laden…</p>}
          {!isLoading && bookings?.length === 0 && <p className="text-sm text-muted-foreground">Geen boekingen.</p>}

          {bookings?.map((b) => {
            const isOpen = openBookingId === b.id;
            const noteVal = isOpen ? adminNote : ((b as any).admin_notes ?? "");
            return (
              <div key={b.id} className={cn("border transition-colors", isOpen ? "border-gold/60" : "border-border")}>
                {/* Boeking header */}
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-surface transition-colors"
                  onClick={() => {
                    if (isOpen) { setOpenBookingId(null); }
                    else { setOpenBookingId(b.id); setAdminNote((b as any).admin_notes ?? ""); setReplyText(""); }
                  }}
                >
                  <div>
                    <p className="font-display text-xl text-foreground">{b.event_type}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {b.event_date ? fmt(b.event_date) : <span className="italic">datum nog niet vastgesteld</span>} · {b.hall}
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </button>

                {/* Detail */}
                {isOpen && (
                  <div className="border-t border-border bg-card">
                    {/* Aanvraag-acties */}
                    {b.status === "aanvraag" && (
                      <div className="px-6 py-5 bg-gold/5 border-b border-gold/20">
                        <p className="eyebrow text-[0.58rem] text-gold mb-4">Actie vereist</p>
                        <div className="flex flex-wrap gap-3 items-end">
                          <Field label="Bevestig datum" htmlFor="confirm-date" className="flex-1 min-w-44">
                            <Input
                              id="confirm-date"
                              type="date"
                              value={confirmDate}
                              onChange={(e) => setConfirmDate(e.target.value)}
                              className={fieldClass}
                            />
                          </Field>
                          <Button
                            variant="gold"
                            onClick={() => accepteer.mutate({ bookingId: b.id, date: confirmDate })}
                            disabled={accepteer.isPending}
                          >
                            <Check className="size-4" /> Bevestigen
                          </Button>
                          <Button
                            variant="goldOutline"
                            onClick={() => { if (confirm("Aanvraag afwijzen?")) wijs_af.mutate(b.id); }}
                            disabled={wijs_af.isPending}
                            className="text-destructive border-destructive/40 hover:bg-destructive/5"
                          >
                            Afwijzen
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Status wijzigen (niet bij aanvraag) */}
                    {b.status !== "aanvraag" && (
                      <div className="px-6 py-4 border-b border-border flex items-center gap-3 flex-wrap">
                        <p className="eyebrow text-[0.56rem] text-muted-foreground mr-2">Status:</p>
                        {["bevestigd", "afgerond", "geannuleerd"].map((s) => (
                          <button key={s}
                            onClick={() => updateStatus.mutate({ id: b.id, status: s })}
                            className={cn(
                              "eyebrow text-[0.56rem] px-3 py-1.5 border transition-colors",
                              b.status === s ? "border-gold bg-gold/10 text-gold" : "border-border text-muted-foreground hover:border-gold/50",
                            )}
                          >
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Details */}
                    <div className="px-6 py-5 border-b border-border">
                      <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                        <div className="flex justify-between col-span-2 border-b border-border pb-2 mb-1">
                          <dt className="text-muted-foreground">Gasten</dt><dd>{b.guest_count ?? "–"}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Catering</dt><dd><YesNo v={b.catering} /></dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Decoratie</dt><dd><YesNo v={b.decoration} /></dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">AV</dt><dd><YesNo v={b.av_equipment} /></dd>
                        </div>
                      </dl>
                      {b.notes && (
                        <div className="mt-4">
                          <p className="eyebrow text-[0.56rem] text-muted-foreground mb-2">Opmerkingen klant</p>
                          <p className="text-sm text-foreground/80 whitespace-pre-line">{b.notes}</p>
                        </div>
                      )}
                    </div>

                    {/* Berichten */}
                    <div className="border-b border-border flex flex-col">
                      <p className="eyebrow text-[0.56rem] text-muted-foreground px-6 pt-5 pb-3">Berichten</p>
                      <div className="flex gap-2 px-6 pb-3 border-b border-border/50">
                        <Textarea value={replyText} onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Stuur een bericht aan de klant…" rows={2}
                          className={`${areaClass} flex-1`}
                          onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendReply.mutate(); }}
                        />
                        <Button variant="gold" size="icon" className="h-auto px-4" onClick={() => sendReply.mutate()} disabled={!replyText.trim()}>
                          <Send className="size-4" />
                        </Button>
                      </div>
                      <div className="space-y-3 max-h-48 overflow-y-auto px-6 py-4">
                        {!messages?.length && <p className="text-sm text-muted-foreground">Nog geen berichten.</p>}
                        {messages?.map((m) => (
                          <div key={m.id} className={cn("flex", m.sender === "admin" ? "justify-end" : "justify-start")}>
                            <div className={cn("max-w-xs px-4 py-2.5 text-sm", m.sender === "admin" ? "bg-gold text-primary-foreground" : "bg-surface border border-border")}>
                              <p className="whitespace-pre-line">{m.body}</p>
                              <p className={cn("text-xs mt-1", m.sender === "admin" ? "text-primary-foreground/60" : "text-muted-foreground")}>
                                {format(new Date(m.created_at), "d MMM HH:mm", { locale: nl })}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interne notitie */}
                    <div className="px-6 py-5">
                      <p className="eyebrow text-[0.56rem] text-muted-foreground mb-3">Interne notitie (niet zichtbaar voor klant)</p>
                      <Textarea value={adminNote} onChange={(e) => setAdminNote(e.target.value)}
                        placeholder="bijv. Betaalt altijd laat. Geen DJ van buiten." rows={3} className={areaClass}
                      />
                      <Button variant="goldOutline" size="sm" className="mt-3"
                        onClick={() => saveNote.mutate({ id: b.id, note: adminNote })} disabled={saveNote.isPending}>
                        Opslaan
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Rechts: contracten */}
        <div className="space-y-4 lg:sticky lg:top-10">
          <p className="eyebrow text-[0.58rem]">Contracten</p>

          {/* Upload */}
          <div className="border border-border p-5 space-y-4">
            <p className="text-sm font-medium text-foreground">Nieuw contract uploaden</p>
            <Field label="Titel" htmlFor="contract-title">
              <Input id="contract-title" value={uploadTitle} onChange={(e) => setUploadTitle(e.target.value)}
                placeholder="bijv. Huurovereenkomst" className={fieldClass} />
            </Field>
            <div>
              <p className="eyebrow text-[0.56rem] text-muted-foreground mb-2">PDF-bestand</p>
              <input id="contract-file" type="file" accept="application/pdf"
                className="text-sm text-foreground file:mr-3 file:border file:border-gold file:bg-transparent file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-widest file:text-gold file:cursor-pointer" />
            </div>
            {openBookingId && (
              <p className="text-xs text-gold">Wordt gekoppeld aan geopende boeking</p>
            )}
            <Button variant="gold" size="sm" onClick={uploadContract} disabled={uploading} className="w-full">
              <Upload className="size-3.5" /> {uploading ? "Uploaden…" : "Uploaden"}
            </Button>
          </div>

          {/* Lijst */}
          {contracts?.length === 0 && (
            <p className="text-sm text-muted-foreground">Nog geen contracten.</p>
          )}
          {contracts?.map((c: any) => (
            <div key={c.id} className="border border-border p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <FileText className="size-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">{c.title}</p>
                  <p className={cn("eyebrow text-[0.52rem] mt-1", c.signed ? "text-gold" : "text-muted-foreground")}>
                    {c.signed ? "Getekend" : "Wacht op ondertekening"}
                  </p>
                </div>
              </div>
              {c.pdf_url && (
                <a href={c.pdf_url} target="_blank" rel="noopener noreferrer">
                  <Button variant="goldOutline" size="sm"><ExternalLink className="size-3" /></Button>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function YesNo({ v }: { v: boolean }) {
  return v ? <Check className="size-4 text-gold" /> : <Minus className="size-4 text-muted-foreground" />;
}
