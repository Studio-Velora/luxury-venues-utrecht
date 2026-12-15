import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, ArrowRight, UserPlus } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/site/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import { fieldClass, Field } from "@/components/site/FormBits";

export const Route = createFileRoute("/admin/klanten")({
  component: AdminKlanten,
});

function AdminKlanten() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [saving, setSaving] = useState(false);
  const qc = useQueryClient();

  async function voegKlantToe() {
    if (!naam.trim() || !email.trim()) { toast.error("Naam en e-mail zijn verplicht"); return; }
    setSaving(true);
    try {
      const { data: { session } } = await getSupabase().auth.getSession();
      const res = await fetch("https://xqizhrzjwqoxlxnjufrh.supabase.co/functions/v1/invite-client", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({ email: email.trim(), full_name: naam.trim(), phone: telefoon.trim() || null }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Onbekende fout");
      toast.success(`Uitnodiging verstuurd naar ${email.trim()}`);
      setShowAdd(false);
      setNaam(""); setEmail(""); setTelefoon("");
      qc.invalidateQueries({ queryKey: ["admin", "klanten"] });
    } catch (err: any) {
      toast.error(err.message ?? "Kon klant niet toevoegen");
    } finally {
      setSaving(false);
    }
  }

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "klanten"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("profiles")
        .select("id, full_name, phone, created_at, bookings!bookings_profile_fkey(id, event_type, event_date, hall, status)")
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
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-4 text-5xl text-foreground">Klanten</h1>
        </div>
        <Button variant="gold" size="lg" className="mt-6 shrink-0" onClick={() => setShowAdd(true)}>
          <UserPlus className="size-4" /> Klant toevoegen
        </Button>
      </div>

      {/* Dialog: klant toevoegen */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="bg-card border border-border shadow-sm max-w-md rounded-none">
          <DialogHeader>
            <p className="eyebrow text-[0.58rem]">Admin</p>
            <DialogTitle className="font-display text-3xl font-normal">Klant toevoegen</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground -mt-2">
            De klant ontvangt een uitnodigingsmail om een wachtwoord in te stellen en in te loggen op hun account.
          </p>
          <div className="mt-4 space-y-5">
            <Field label="Volledige naam" htmlFor="add-naam">
              <Input id="add-naam" value={naam} onChange={(e) => setNaam(e.target.value)}
                placeholder="bijv. Sophie de Vries" className={fieldClass} />
            </Field>
            <Field label="E-mailadres" htmlFor="add-email">
              <Input id="add-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="sophie@voorbeeld.nl" className={fieldClass} />
            </Field>
            <Field label="Telefoonnummer (optioneel)" htmlFor="add-tel">
              <Input id="add-tel" type="tel" value={telefoon} onChange={(e) => setTelefoon(e.target.value)}
                placeholder="+31 6 12345678" className={fieldClass} />
            </Field>
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="gold" size="lg" onClick={voegKlantToe} disabled={saving} className="flex-1">
              {saving ? "Versturen…" : "Uitnodiging versturen"}
            </Button>
            <Button variant="goldOutline" size="lg" onClick={() => setShowAdd(false)}>Annuleer</Button>
          </div>
        </DialogContent>
      </Dialog>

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
