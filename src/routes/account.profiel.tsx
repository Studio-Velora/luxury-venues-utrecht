import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Field, fieldClass } from "@/components/site/FormBits";
import { authErrorMessage } from "@/components/site/AuthCard";
import { profileQuery } from "@/lib/portal";
import { getSupabase } from "@/lib/supabase";

export const Route = createFileRoute("/account/profiel")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const profile = useQuery(profileQuery(user.id));
  const meta = (user.user_metadata ?? {}) as { full_name?: string; phone?: string };

  const [form, setForm] = useState({ full_name: "", phone: "", company: "" });
  const [saving, setSaving] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");
  const [pwBusy, setPwBusy] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (profile.isLoading) return;
    setForm({
      full_name: profile.data?.full_name ?? meta.full_name ?? "",
      phone: profile.data?.phone ?? meta.phone ?? "",
      company: profile.data?.company ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.isLoading, profile.data]);

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    if (form.full_name.trim().length < 2) {
      toast.error("Vul uw naam in.");
      return;
    }
    setSaving(true);
    const payload = {
      id: user.id,
      full_name: form.full_name.trim().slice(0, 100),
      phone: form.phone.trim().slice(0, 20) || null,
      company: form.company.trim().slice(0, 100) || null,
    };
    const supabase = getSupabase();
    const { error } = profile.data
      ? await supabase.from("profiles").update(payload).eq("id", user.id)
      : await supabase.from("profiles").insert(payload);
    if (!error) await supabase.auth.updateUser({ data: { full_name: payload.full_name, phone: payload.phone } });
    setSaving(false);
    if (error) {
      console.error(error);
      toast.error("Profiel kon niet worden opgeslagen");
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["profile", user.id] });
    toast.success("Profiel opgeslagen");
  }

  async function changePassword(e: FormEvent) {
    e.preventDefault();
    setPwError("");
    if (!pw.current) return setPwError("Vul uw huidige wachtwoord in.");
    if (pw.next.length < 8) return setPwError("Het nieuwe wachtwoord moet minimaal 8 tekens bevatten.");
    if (pw.next !== pw.confirm) return setPwError("De wachtwoorden komen niet overeen.");
    setPwBusy(true);
    const supabase = getSupabase();
    const check = await supabase.auth.signInWithPassword({ email: user.email!, password: pw.current });
    if (check.error) {
      setPwBusy(false);
      return setPwError("Uw huidige wachtwoord is onjuist.");
    }
    const { error } = await supabase.auth.updateUser({ password: pw.next });
    setPwBusy(false);
    if (error) return setPwError(authErrorMessage(error.message));
    setPw({ current: "", next: "", confirm: "" });
    toast.success("Wachtwoord gewijzigd");
  }

  async function deleteAccount() {
    setDeleting(true);
    const supabase = getSupabase();
    const { error } = await supabase.rpc("delete_own_account");
    if (error) {
      setDeleting(false);
      console.error(error);
      toast.error("Account kon niet worden verwijderd", {
        description: "Neem contact met ons op via info@luxuryvenues.nl, dan verwijderen wij uw account voor u.",
      });
      return;
    }
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    toast.success("Uw account is verwijderd");
    navigate({ to: "/", replace: true });
  }

  return (
    <div className="space-y-12">
      <div>
        <p className="eyebrow">Profiel</p>
        <h1 className="mt-4 text-5xl text-foreground md:text-6xl">Uw gegevens</h1>
      </div>

      <form onSubmit={saveProfile} className="bg-card border border-border shadow-sm grid gap-8 p-8 md:grid-cols-2 md:p-10">
        <Field label="Naam" htmlFor="p-name">
          <Input id="p-name" autoComplete="name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} maxLength={100} className={fieldClass} />
        </Field>
        <Field label="Telefoon" htmlFor="p-phone">
          <Input id="p-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} className={fieldClass} />
        </Field>
        <Field label="Bedrijf" htmlFor="p-company">
          <Input id="p-company" autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} maxLength={100} className={fieldClass} />
        </Field>
        <Field label="E-mailadres" htmlFor="p-email">
          <Input id="p-email" value={user.email ?? ""} disabled className={fieldClass} />
        </Field>
        <div className="md:col-span-2">
          <Button type="submit" variant="gold" size="lg" disabled={saving}>
            {saving ? "Bezig met opslaan" : "Profiel Opslaan"}
          </Button>
        </div>
      </form>

      <form onSubmit={changePassword} className="border border-border p-8 md:p-10">
        <h2 className="text-3xl text-foreground">Wachtwoord wijzigen</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <Field label="Huidig wachtwoord" htmlFor="pw-current">
            <Input id="pw-current" type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} className={fieldClass} />
          </Field>
          <Field label="Nieuw wachtwoord" htmlFor="pw-next">
            <Input id="pw-next" type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className={fieldClass} />
          </Field>
          <Field label="Herhaal nieuw wachtwoord" htmlFor="pw-confirm">
            <Input id="pw-confirm" type="password" autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} className={fieldClass} />
          </Field>
        </div>
        {pwError && <p role="alert" className="mt-4 text-sm text-destructive">{pwError}</p>}
        <Button type="submit" variant="goldOutline" size="lg" className="mt-8" disabled={pwBusy}>
          Wachtwoord Bijwerken
        </Button>
      </form>

      <div className="border border-destructive/40 p-8 md:p-10">
        <h2 className="text-3xl text-foreground">Account verwijderen</h2>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Hiermee verwijdert u uw account, profiel, aanvragen en contracten definitief. Deze actie kan niet ongedaan worden gemaakt.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="lg" className="mt-8 rounded-none uppercase tracking-[0.2em] text-[0.7rem]">
              Account Verwijderen
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="bg-card border border-border shadow-sm rounded-none">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-display text-3xl font-normal text-foreground">Weet u het zeker?</AlertDialogTitle>
              <AlertDialogDescription>
                Uw account en alle bijbehorende gegevens worden definitief verwijderd.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-none">Annuleren</AlertDialogCancel>
              <AlertDialogAction onClick={deleteAccount} disabled={deleting} className="rounded-none bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Definitief Verwijderen
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
