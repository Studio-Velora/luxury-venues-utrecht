import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { areaClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/tickets")({
  component: AdminTickets,
});

const STATUS_LABELS: Record<string, string> = {
  open: "Open",
  in_behandeling: "In behandeling",
  gesloten: "Gesloten",
};

function AdminTickets() {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<string | null>(null);
  const [reply, setReply] = useState("");

  const { data: tickets } = useQuery({
    queryKey: ["admin", "tickets"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("tickets")
        .select("*, profiles(full_name)")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data as any[];
    },
  });

  const { data: messages } = useQuery({
    queryKey: ["admin", "ticket-messages", selected],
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
    refetchInterval: 10000,
  });

  const sendReply = useMutation({
    mutationFn: async () => {
      if (!reply.trim() || !selected) return;
      const { error } = await getSupabase().from("ticket_messages").insert({
        ticket_id: selected,
        sender: "admin",
        body: reply.trim(),
      });
      if (error) throw error;
      await getSupabase().from("tickets").update({ status: "in_behandeling", updated_at: new Date().toISOString() }).eq("id", selected);
    },
    onSuccess: () => {
      setReply("");
      qc.invalidateQueries({ queryKey: ["admin", "ticket-messages", selected] });
      qc.invalidateQueries({ queryKey: ["admin", "tickets"] });
    },
    onError: () => toast.error("Bericht kon niet worden verstuurd"),
  });

  const setStatus = useMutation({
    mutationFn: async (status: string) => {
      const { error } = await getSupabase().from("tickets").update({ status }).eq("id", selected);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "tickets"] });
      toast.success("Status bijgewerkt");
    },
  });

  const selectedTicket = tickets?.find((t) => t.id === selected);

  return (
    <div className="flex gap-8 h-[calc(100vh-5rem)]">
      {/* Ticket lijst */}
      <div className="w-80 shrink-0 overflow-y-auto border border-border">
        <div className="sticky top-0 bg-cream border-b border-border px-5 py-4">
          <p className="eyebrow text-[0.58rem]">Klantberichten</p>
        </div>
        {tickets?.length === 0 && (
          <p className="p-6 text-sm text-muted-foreground">Geen berichten.</p>
        )}
        {tickets?.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelected(t.id)}
            className={cn(
              "w-full text-left border-b border-border px-5 py-4 hover:bg-surface transition-colors",
              selected === t.id && "bg-accent border-l-2 border-l-gold",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-medium text-sm text-foreground truncate">{t.subject}</p>
              <span className={cn(
                "eyebrow text-[0.52rem] shrink-0",
                t.status === "open" ? "text-gold" : "text-muted-foreground",
              )}>
                {STATUS_LABELS[t.status]}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{t.profiles?.full_name ?? "Onbekend"}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {format(new Date(t.updated_at), "d MMM HH:mm", { locale: nl })}
            </p>
          </button>
        ))}
      </div>

      {/* Conversatie */}
      <div className="flex-1 flex flex-col border border-border overflow-hidden">
        {!selected ? (
          <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
            Selecteer een bericht
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4 bg-cream flex items-center justify-between">
              <div>
                <p className="font-display text-xl text-foreground">{selectedTicket?.subject}</p>
                <p className="text-xs text-muted-foreground mt-1">{selectedTicket?.profiles?.full_name}</p>
              </div>
              <div className="flex gap-2">
                {["open", "in_behandeling", "gesloten"].map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={selectedTicket?.status === s ? "gold" : "goldOutline"}
                    onClick={() => setStatus.mutate(s)}
                  >
                    {STATUS_LABELS[s]}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages?.map((m) => (
                <div key={m.id} className={cn("flex", m.sender === "admin" ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-md px-5 py-3 text-sm",
                    m.sender === "admin"
                      ? "bg-gold text-primary-foreground"
                      : "bg-surface border border-border text-foreground",
                  )}>
                    <p className="whitespace-pre-line">{m.body}</p>
                    <p className={cn("mt-2 text-xs", m.sender === "admin" ? "text-primary-foreground/70" : "text-muted-foreground")}>
                      {format(new Date(m.created_at), "d MMM HH:mm", { locale: nl })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-4 flex gap-3">
              <Textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Typ uw antwoord…"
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
          </>
        )}
      </div>
    </div>
  );
}
