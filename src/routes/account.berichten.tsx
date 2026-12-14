import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Plus, Send, ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, fieldClass, areaClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/berichten")({
  component: BerichtenPage,
});

const STATUS_LABELS: Record<string, string> = {
  open: "Open",
  in_behandeling: "In behandeling",
  gesloten: "Gesloten",
};

function BerichtenPage() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const [selected, setSelected] = useState<string | null>(null);
  const [newMode, setNewMode] = useState(false);
  const [subject, setSubject] = useState("");
  const [firstMsg, setFirstMsg] = useState("");
  const [reply, setReply] = useState("");

  const { data: tickets } = useQuery({
    queryKey: ["tickets", user.id],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("tickets")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data as any[];
    },
  });

  const { data: messages } = useQuery({
    queryKey: ["ticket-messages", selected],
    enabled: !!selected,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("ticket_messages")
        .select("*")
        .eq("ticket_id", selected)
        .order("created_at");
      if (error) throw error;
      return data as any[];
    },
    refetchInterval: 15000,
  });

  const createTicket = useMutation({
    mutationFn: async () => {
      if (!subject.trim() || !firstMsg.trim()) return;
      const { data: ticket, error: te } = await getSupabase()
        .from("tickets")
        .insert({ user_id: user.id, subject: subject.trim() })
        .select()
        .single();
      if (te) throw te;

      const { error: me } = await getSupabase().from("ticket_messages").insert({
        ticket_id: ticket.id,
        sender: "klant",
        body: firstMsg.trim(),
      });
      if (me) throw me;
      return ticket;
    },
    onSuccess: (ticket) => {
      setNewMode(false);
      setSubject("");
      setFirstMsg("");
      setSelected(ticket?.id ?? null);
      qc.invalidateQueries({ queryKey: ["tickets", user.id] });
      toast.success("Bericht verstuurd");
    },
    onError: () => toast.error("Kon bericht niet versturen"),
  });

  const sendReply = useMutation({
    mutationFn: async () => {
      if (!reply.trim() || !selected) return;
      const { error } = await getSupabase().from("ticket_messages").insert({
        ticket_id: selected,
        sender: "klant",
        body: reply.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setReply("");
      qc.invalidateQueries({ queryKey: ["ticket-messages", selected] });
      qc.invalidateQueries({ queryKey: ["tickets", user.id] });
    },
    onError: () => toast.error("Kon bericht niet versturen"),
  });

  const selectedTicket = tickets?.find((t) => t.id === selected);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Mijn Account</p>
          <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Berichten</h1>
        </div>
        {!newMode && !selected && (
          <Button variant="gold" size="lg" onClick={() => setNewMode(true)}>
            <Plus className="size-4" /> Nieuw bericht
          </Button>
        )}
      </div>

      {/* Nieuw ticket formulier */}
      {newMode && (
        <div className="mt-10 border border-border bg-card p-8 max-w-2xl">
          <p className="eyebrow mb-6 text-[0.62rem]">Nieuw bericht sturen</p>
          <div className="space-y-6">
            <Field label="Onderwerp" htmlFor="subject">
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="bijv. Vraag over catering / Datum wijzigen"
                maxLength={200}
                className={fieldClass}
              />
            </Field>
            <Field label="Uw bericht" htmlFor="first-msg">
              <Textarea
                id="first-msg"
                value={firstMsg}
                onChange={(e) => setFirstMsg(e.target.value)}
                placeholder="Schrijf hier uw vraag of verzoek…"
                maxLength={2000}
                rows={5}
                className={areaClass}
              />
            </Field>
          </div>
          <div className="mt-8 flex gap-3">
            <Button variant="gold" size="lg" onClick={() => createTicket.mutate()} disabled={createTicket.isPending}>
              <Send className="size-4" /> Verstuur
            </Button>
            <Button variant="goldOutline" size="lg" onClick={() => setNewMode(false)}>Annuleer</Button>
          </div>
        </div>
      )}

      {/* Ticket lijst */}
      {!newMode && !selected && (
        <div className="mt-10 border border-border">
          {tickets?.length === 0 && (
            <p className="p-8 text-muted-foreground text-sm">U heeft nog geen berichten verstuurd.</p>
          )}
          {tickets?.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className="w-full text-left border-b border-border px-6 py-5 hover:bg-surface transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-display text-xl text-foreground">{t.subject}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {format(new Date(t.updated_at), "d MMMM yyyy HH:mm", { locale: nl })}
                </p>
              </div>
              <span className={cn(
                "eyebrow text-[0.58rem]",
                t.status === "open" ? "text-gold" : t.status === "gesloten" ? "text-muted-foreground" : "text-foreground",
              )}>
                {STATUS_LABELS[t.status]}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Conversatie */}
      {selected && selectedTicket && (
        <div className="mt-10 border border-border flex flex-col" style={{ height: "60vh" }}>
          <div className="border-b border-border px-6 py-4 bg-cream flex items-center gap-4">
            <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="size-5" />
            </button>
            <div>
              <p className="font-display text-xl text-foreground">{selectedTicket.subject}</p>
              <p className="text-xs text-muted-foreground">
                {STATUS_LABELS[selectedTicket.status]}
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages?.map((m) => (
              <div key={m.id} className={cn("flex", m.sender === "klant" ? "justify-end" : "justify-start")}>
                <div className={cn(
                  "max-w-md px-5 py-3 text-sm",
                  m.sender === "klant"
                    ? "bg-gold text-primary-foreground"
                    : "bg-surface border border-border-gold/40 text-foreground",
                )}>
                  {m.sender === "admin" && (
                    <p className="eyebrow text-[0.55rem] text-gold mb-2">Luxury Venues</p>
                  )}
                  <p className="whitespace-pre-line">{m.body}</p>
                  <p className={cn("mt-2 text-xs", m.sender === "klant" ? "text-primary-foreground/70" : "text-muted-foreground")}>
                    {format(new Date(m.created_at), "d MMM HH:mm", { locale: nl })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {selectedTicket.status !== "gesloten" && (
            <div className="border-t border-border p-4 flex gap-3">
              <Textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Typ uw bericht… (Ctrl+Enter om te versturen)"
                rows={2}
                className={`${areaClass} flex-1`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendReply.mutate();
                }}
              />
              <Button
                variant="gold"
                size="icon"
                className="h-auto px-5"
                onClick={() => sendReply.mutate()}
                disabled={sendReply.isPending || !reply.trim()}
              >
                <Send className="size-4" />
              </Button>
            </div>
          )}
          {selectedTicket.status === "gesloten" && (
            <div className="border-t border-border p-4 text-center text-sm text-muted-foreground">
              Dit gesprek is gesloten. Start een nieuw bericht voor een nieuwe vraag.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
