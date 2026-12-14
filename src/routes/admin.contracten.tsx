import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Upload, FileText, ExternalLink, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, fieldClass } from "@/components/site/FormBits";
import { getSupabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin/contracten")({
  component: AdminContracts,
});

function AdminContracts() {
  const qc = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [clientSearch, setClientSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<{ id: string; full_name: string } | null>(null);
  const [bookingId, setBookingId] = useState("");
  const [uploading, setUploading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const { data: contracts, isLoading } = useQuery({
    queryKey: ["admin", "contracts"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("contracts")
        .select("*, profiles(full_name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: matchingUsers } = useQuery({
    queryKey: ["admin", "user-search", clientSearch],
    enabled: clientSearch.length >= 2,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("profiles")
        .select("id, full_name")
        .ilike("full_name", `%${clientSearch}%`)
        .limit(8);
      if (error) throw error;
      return data;
    },
  });

  const { data: bookings } = useQuery({
    queryKey: ["admin", "bookings-list", selectedUser?.id],
    enabled: !!selectedUser?.id,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("id, event_type, event_date")
        .eq("user_id", selectedUser!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  async function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file || !title.trim() || !selectedUser) {
      toast.error("Vul titel in, kies een klant en selecteer een PDF");
      return;
    }
    setUploading(true);
    try {
      const path = `${selectedUser.id}/${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
      const { error: storageErr } = await getSupabase().storage.from("contracts").upload(path, file);
      if (storageErr) throw storageErr;

      const { data: urlData } = getSupabase().storage.from("contracts").getPublicUrl(path);

      const { error: dbErr } = await getSupabase().from("contracts").insert({
        user_id: selectedUser.id,
        booking_id: bookingId || null,
        title: title.trim(),
        pdf_url: urlData.publicUrl,
        signed: false,
      });
      if (dbErr) throw dbErr;

      toast.success(`Contract geüpload voor ${selectedUser.full_name}`);
      setTitle("");
      setSelectedUser(null);
      setClientSearch("");
      setBookingId("");
      if (fileRef.current) fileRef.current.value = "";
      qc.invalidateQueries({ queryKey: ["admin", "contracts"] });
    } catch (err) {
      console.error(err);
      toast.error("Upload mislukt");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <p className="eyebrow">Admin</p>
      <h1 className="mt-4 text-5xl text-foreground">Contracten</h1>

      <div className="mt-10 border border-border bg-card p-8 max-w-2xl">
        <p className="eyebrow mb-6 text-[0.62rem]">Nieuw contract uploaden</p>
        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Contracttitel" htmlFor="c-title" className="md:col-span-2">
            <Input id="c-title" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="bijv. Huurovereenkomst Diamond Ballroom" maxLength={200} className={fieldClass} />
          </Field>

          <Field label="Klant" htmlFor="c-search" className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                id="c-search"
                value={selectedUser ? selectedUser.full_name : clientSearch}
                onChange={(e) => {
                  setClientSearch(e.target.value);
                  setSelectedUser(null);
                  setBookingId("");
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                placeholder="Zoek op naam…"
                className={`${fieldClass} pl-9`}
              />
              {showDropdown && matchingUsers && matchingUsers.length > 0 && !selectedUser && (
                <div className="absolute z-10 w-full top-full border border-border bg-card shadow-sm">
                  {matchingUsers.map((u) => (
                    <button key={u.id} className="w-full text-left px-4 py-3 text-sm hover:bg-surface transition-colors border-b border-border last:border-0"
                      onMouseDown={() => {
                        setSelectedUser(u);
                        setClientSearch("");
                        setShowDropdown(false);
                        setBookingId("");
                      }}
                    >
                      {u.full_name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {selectedUser && (
              <p className="mt-1.5 text-xs text-gold">
                {selectedUser.full_name} geselecteerd —{" "}
                <button className="underline" onClick={() => { setSelectedUser(null); setBookingId(""); }}>wijzigen</button>
              </p>
            )}
          </Field>

          {selectedUser && bookings && bookings.length > 0 && (
            <Field label="Koppel aan boeking (optioneel)" htmlFor="c-booking" className="md:col-span-2">
              <select id="c-booking" value={bookingId} onChange={(e) => setBookingId(e.target.value)}
                className={`${fieldClass} w-full`}>
                <option value="">Geen specifieke boeking</option>
                {bookings.map((b) => (
                  <option key={b.id} value={b.id}>{b.event_type} — {b.event_date}</option>
                ))}
              </select>
            </Field>
          )}

          <Field label="PDF-bestand" htmlFor="c-file" className="md:col-span-2">
            <input ref={fileRef} id="c-file" type="file" accept="application/pdf"
              className="text-sm text-foreground file:mr-4 file:border file:border-gold file:bg-transparent file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-widest file:text-gold file:cursor-pointer" />
          </Field>
        </div>

        <Button variant="gold" size="lg" className="mt-8" onClick={upload} disabled={uploading}>
          <Upload className="size-4" />
          {uploading ? "Uploaden…" : "Contract uploaden"}
        </Button>
      </div>

      <div className="mt-12 overflow-x-auto border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40 bg-cream">
              {["Klant", "Titel", "Getekend", "Datum", ""].map((h) => (
                <th key={h} scope="col" className="eyebrow px-5 py-4 text-[0.58rem]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">Laden…</td></tr>}
            {contracts?.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">Nog geen contracten.</td></tr>}
            {contracts?.map((c: any) => (
              <tr key={c.id} className="border-b border-border hover:bg-surface transition-colors">
                <td className="px-5 py-4 text-foreground">{c.profiles?.full_name ?? "–"}</td>
                <td className="px-5 py-4 font-medium text-foreground">
                  <span className="flex items-center gap-2"><FileText className="size-4 text-gold shrink-0" />{c.title}</span>
                </td>
                <td className="px-5 py-4">
                  <span className={`eyebrow text-[0.58rem] ${c.signed ? "text-gold" : "text-muted-foreground"}`}>
                    {c.signed ? "Getekend" : "Wachtend"}
                  </span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{format(new Date(c.created_at), "d MMM yyyy", { locale: nl })}</td>
                <td className="px-5 py-4 text-right">
                  {c.pdf_url && (
                    <a href={c.pdf_url} target="_blank" rel="noopener noreferrer">
                      <Button variant="goldOutline" size="sm"><ExternalLink className="size-3" /> Bekijk</Button>
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
