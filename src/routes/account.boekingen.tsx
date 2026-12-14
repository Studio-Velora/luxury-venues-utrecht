import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Check, Minus, ChevronLeft, Send, FileText, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/site/StatusBadge";
import { areaClass } from "@/components/site/FormBits";
import { bookingsQuery } from "@/lib/portal";
import { getSupabase, type Booking } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/boekingen")({
  component: BookingsPage,
});

const fmt = (d: string) => format(new Date(`${d}T00:00:00`), "d MMMM yyyy", { locale: nl });

const TIMELINE = [
  { status: "aanvraag", label: "Aanvraag ingediend" },
  { status: "bevestigd", label: "Boeking bevestigd" },
  { status: "afgerond", label: "Evenement afgerond" },
] as const;

function BookingsPage() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery(bookingsQuery(user.id));
  const [selected, setSelected] = useState<Booking | null>(null);
  const [replyText, setReplyText] = useState("");

  const { data: messages } = useQuery({
    queryKey: ["booking-messages", selected?.id],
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
    refetchInterval: 15000,
  });

  const { data: contracts } = useQuery({
    queryKey: ["booking-contracts", selected?.id],
    enabled: !!selected?.id,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("contracts")
        .select("*")
        .eq("booking_id", selected!.id);
      if (error) throw error;
      return data;
    },
  });

  const sendMessage = useMutation({
    mutationFn: async () => {
      if (!replyText.trim() || !selected) return;
      const { error } = await getSupabase().from("booking_messages").insert({
        booking_id: selected.id,
        sender: "klant",
        body: replyText.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setReplyText("");
      qc.invalidateQueries({ queryKey: ["booking-messages", selected?.id] });
      qc.invalidateQueries({ queryKey: ["booking-message-counts", user.id] });
      toast.success("Bericht verstuurd");
    },
    onError: () => toast.error("Kon bericht niet versturen"),
  });

  const timelineIndex = (status: string) => {
    const idx = TIMELINE.findIndex((t) => t.status === status);
    return idx === -1 ? (status === "geannuleerd" ? -2 : 0) : idx;
  };

  if (selected) {
    return (
      <div>
        <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm">
          <ChevronLeft className="size-4" /> Terug naar overzicht
        </button>

        <p className="eyebrow">Boeking</p>
        <h1 className="mt-4 text-5xl text-foreground md:text-6xl">{selected.event_type}</h1>
        <p className="mt-3 text-muted-foreground">
          {selected.event_date ? fmt(selected.event_date) : "–"} · {selected.hall}
        </p>

        {/* Tijdlijn */}
        {selected.status !== "geannuleerd" && (
          <div className="mt-10 flex items-start gap-0">
            {TIMELINE.map((step, i) => {
              const current = timelineIndex(selected.status);
              const done = i <= current;
              const active = i === current;
              return (
                <div key={step.status} className="flex-1 flex flex-col items-center">
                  <div className="flex items-center w-full">
                    {i > 0 && <div className={cn("h-px flex-1", done ? "bg-gold" : "bg-border")} />}
                    <div className={cn(
                      "size-8 rounded-full border-2 flex items-center justify-center shrink-0",
                      done ? "border-gold bg-gold" : "border-border bg-background",
                    )}>
                      {done && <Check className="size-3.5 text-primary-foreground" strokeWidth={2.5} />}
                    </div>
                    {i < TIMELINE.length - 1 && <div className={cn("h-px flex-1", i < current ? "bg-gold" : "bg-border")} />}
                  </div>
                  <p className={cn("mt-2 text-center text-xs leading-tight px-2", active ? "text-gold font-medium" : done ? "text-foreground/70" : "text-muted-foreground")}>
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {selected.status === "geannuleerd" && (
          <div className="mt-8 border border-destructive/30 bg-destructive/5 px-6 py-4 text-sm text-destructive">
            Deze boeking is geannuleerd.
          </div>
        )}

        {/* Details */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="border border-border p-6">
            <p className="eyebrow mb-4 text-[0.58rem]">Details</p>
            <dl className="divide-y divide-border text-sm">
              <Row label="Zaal">{selected.hall}</Row>
              <Row label="Gasten">{selected.guest_count ?? "–"}</Row>
              <Row label="Catering"><YesNo v={selected.catering} /></Row>
              <Row label="Decoratie"><YesNo v={selected.decoration} /></Row>
              <Row label="AV-apparatuur"><YesNo v={selected.av_equipment} /></Row>
            </dl>
          </div>

          {/* Contracten */}
          <div className="border border-border p-6">
            <p className="eyebrow mb-4 text-[0.58rem]">Contracten</p>
            {!contracts?.length && (
              <p className="text-sm text-muted-foreground">Nog geen contract ontvangen.</p>
            )}
            {contracts?.map((c: any) => (
              <div key={c.id} className="flex items-center justify-between gap-3 py-3 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <FileText className="size-4 text-gold shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.title}</p>
                    <p className={cn("eyebrow text-[0.55rem] mt-0.5", c.signed ? "text-gold" : "text-muted-foreground")}>
                      {c.signed ? "Getekend" : "Wacht op ondertekening"}
                    </p>
                  </div>
                </div>
                {c.pdf_url && (
                  <a href={c.pdf_url} target="_blank" rel="noopener noreferrer">
                    <Button variant="goldOutline" size="sm"><ExternalLink className="size-3" /> Bekijk</Button>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Berichtenthread */}
        <div className="mt-8 border border-border">
          <div className="bg-cream border-b border-border px-6 py-4">
            <p className="eyebrow text-[0.58rem]">Berichten met Luxury Venues Utrecht</p>
          </div>
          <div className="p-6 space-y-4 max-h-80 overflow-y-auto">
            {!messages?.length && (
              <p className="text-sm text-muted-foreground">Nog geen berichten. Stuur hieronder een vraag.</p>
            )}
            {messages?.map((m: any) => (
              <div key={m.id} className={cn("flex", m.sender === "klant" ? "justify-end" : "justify-start")}>
                <div className={cn(
                  "max-w-md px-5 py-3 text-sm",
                  m.sender === "klant" ? "bg-gold text-primary-foreground" : "bg-surface border border-border",
                )}>
                  {m.sender === "admin" && <p className="eyebrow text-[0.55rem] text-gold mb-1.5">Luxury Venues</p>}
                  <p className="whitespace-pre-line">{m.body}</p>
                  <p className={cn("mt-1.5 text-xs", m.sender === "klant" ? "text-primary-foreground/70" : "text-muted-foreground")}>
                    {format(new Date(m.created_at), "d MMM HH:mm", { locale: nl })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border p-4 flex gap-3">
            <Textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Stel een vraag over deze boeking… (Cmd+Enter)"
              rows={2}
              className={`${areaClass} flex-1`}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendMessage.mutate(); }}
            />
            <Button variant="gold" size="icon" className="h-auto px-4" onClick={() => sendMessage.mutate()} disabled={!replyText.trim()}>
              <Send className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="eyebrow">Mijn Account</p>
      <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Uw evenementen</h1>

      <div className="mt-12 overflow-x-auto border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40">
              {["Evenement", "Datum", "Zaal", "Status", ""].map((h) => (
                <th key={h} scope="col" className="eyebrow px-5 py-4 text-[0.58rem]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">Boekingen worden geladen</td></tr>}
            {isError && <tr><td colSpan={5} className="px-5 py-10 text-center text-destructive">Uw boekingen konden niet worden geladen.</td></tr>}
            {data?.length === 0 && (
              <tr><td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                U heeft nog geen boekingen.{" "}
                <Link to="/planner" className="link-gold text-gold">Plan uw evenement</Link>
              </td></tr>
            )}
            {data?.map((b) => (
              <tr key={b.id} className="border-b border-border hover:bg-surface transition-colors cursor-pointer" onClick={() => setSelected(b)}>
                <td className="px-5 py-5 font-display text-lg text-foreground">{b.event_type}</td>
                <td className="px-5 py-5 text-foreground/80">{b.event_date ? fmt(b.event_date) : "–"}</td>
                <td className="px-5 py-5 text-foreground/80">{b.hall}</td>
                <td className="px-5 py-5"><StatusBadge status={b.status} /></td>
                <td className="px-5 py-5 text-right">
                  <Button variant="goldOutline" size="sm">Bekijk</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{children}</dd>
    </div>
  );
}

function YesNo({ v }: { v: boolean }) {
  return v ? <Check className="size-4 text-gold" /> : <Minus className="size-4 text-muted-foreground" />;
}
