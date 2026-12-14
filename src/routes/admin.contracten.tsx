import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { toast } from "sonner";
import { Upload, FileText, ExternalLink } from "lucide-react";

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
  const [userId, setUserId] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [uploading, setUploading] = useState(false);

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

  const { data: users } = useQuery({
    queryKey: ["admin", "users-list"],
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("profiles")
        .select("id, full_name")
        .order("full_name");
      if (error) throw error;
      return data;
    },
  });

  const { data: bookings } = useQuery({
    queryKey: ["admin", "bookings-list", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("id, event_type, event_date")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  async function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file || !title.trim() || !userId) {
      toast.error("Vul titel en klant in en kies een PDF");
      return;
    }
    setUploading(true);
    try {
      const path = `${userId}/${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
      const { error: storageErr } = await getSupabase().storage.from("contracts").upload(path, file);
      if (storageErr) throw storageErr;

      const { data: urlData } = getSupabase().storage.from("contracts").getPublicUrl(path);

      const { error: dbErr } = await getSupabase().from("contracts").insert({
        user_id: userId,
        booking_id: bookingId || null,
        title: title.trim(),
        pdf_url: urlData.publicUrl,
        signed: false,
      });
      if (dbErr) throw dbErr;

      toast.success("Contract geüpload en zichtbaar in klantaccount");
      setTitle("");
      setUserId("");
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

      {/* Upload form */}
      <div className="mt-10 border border-border bg-card p-8 max-w-2xl">
        <p className="eyebrow mb-6 text-[0.62rem]">Nieuw contract uploaden</p>
        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Contracttitel" htmlFor="c-title" className="md:col-span-2">
            <Input
              id="c-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="bijv. Huurovereenkomst Diamond Ballroom"
              maxLength={200}
              className={fieldClass}
            />
          </Field>

          <Field label="Klant" htmlFor="c-user">
            <select
              id="c-user"
              value={userId}
              onChange={(e) => { setUserId(e.target.value); setBookingId(""); }}
              className={`${fieldClass} w-full`}
            >
              <option value="">Kies klant…</option>
              {users?.map((u) => (
                <option key={u.id} value={u.id}>{u.full_name ?? u.id.slice(0, 8)}</option>
              ))}
            </select>
          </Field>

          <Field label="Koppel aan boeking (optioneel)" htmlFor="c-booking">
            <select
              id="c-booking"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              disabled={!userId}
              className={`${fieldClass} w-full`}
            >
              <option value="">Geen specifieke boeking</option>
              {bookings?.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.event_type} — {b.event_date}
                </option>
              ))}
            </select>
          </Field>

          <Field label="PDF-bestand" htmlFor="c-file" className="md:col-span-2">
            <input
              ref={fileRef}
              id="c-file"
              type="file"
              accept="application/pdf"
              className="text-sm text-foreground file:mr-4 file:border file:border-gold file:bg-transparent file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-widest file:text-gold file:cursor-pointer"
            />
          </Field>
        </div>

        <Button variant="gold" size="lg" className="mt-8" onClick={upload} disabled={uploading}>
          <Upload className="size-4" />
          {uploading ? "Uploaden…" : "Contract uploaden"}
        </Button>
      </div>

      {/* Contracts list */}
      <div className="mt-12 overflow-x-auto border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40 bg-cream">
              {["Klant", "Titel", "Boeking", "Getekend", "Datum", ""].map((h) => (
                <th key={h} scope="col" className="eyebrow px-5 py-4 text-[0.58rem]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">Laden…</td></tr>
            )}
            {contracts?.length === 0 && (
              <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">Nog geen contracten.</td></tr>
            )}
            {contracts?.map((c: any) => (
              <tr key={c.id} className="border-b border-border hover:bg-surface transition-colors">
                <td className="px-5 py-4">{c.profiles?.full_name ?? "–"}</td>
                <td className="px-5 py-4 font-medium text-foreground">
                  <span className="flex items-center gap-2"><FileText className="size-4 text-gold" />{c.title}</span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{c.booking_id ? "Ja" : "–"}</td>
                <td className="px-5 py-4">
                  <span className={`eyebrow text-[0.58rem] ${c.signed ? "text-gold" : "text-muted-foreground"}`}>
                    {c.signed ? "Getekend" : "Wachtend"}
                  </span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {format(new Date(c.created_at), "d MMM yyyy", { locale: nl })}
                </td>
                <td className="px-5 py-4 text-right">
                  {c.pdf_url && (
                    <a href={c.pdf_url} target="_blank" rel="noopener noreferrer">
                      <Button variant="goldOutline" size="sm">
                        <ExternalLink className="size-3" /> Bekijk
                      </Button>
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
