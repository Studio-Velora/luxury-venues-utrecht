import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Gem,
  Mic2,
  PartyPopper,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FormSuccess, RecaptchaNotice, areaClass, fieldClass, type FormErrors } from "@/components/site/FormBits";
import { HALLS, MAX_VENUE_GUESTS, hallFits, suggestHall, type HallSlug } from "@/content/halls";
import { DAYPARTS, EVENT_TYPES, EXTRAS, buildBookingPayload, type ExtraId, type PlannerData } from "@/lib/planner";
import { getRecaptchaToken } from "@/lib/recaptcha";
import { getSupabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/planner")({
  head: () =>
    seo({
      title: "Evenementenplanner",
      description:
        "Plan uw bruiloft, congres of feest in vijf stappen. Kies datum, zaal, aantal gasten en extra diensten bij Luxury Venues Utrecht.",
    }),
  component: PlannerPage,
});

const STEPS = ["Type evenement", "Datum & tijd", "Zaal & gasten", "Extra diensten", "Uw gegevens"];

const TYPE_ICONS: Record<string, LucideIcon> = {
  bruiloft: Gem,
  congres: Briefcase,
  feest: PartyPopper,
  lezing: Mic2,
  anders: Sparkles,
};

const emptyExtras: Record<ExtraId, boolean> = {
  catering: false,
  decoration: false,
  av: false,
  parking: false,
  photographer: false,
};

function PlannerPage() {
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [eventType, setEventType] = useState("");
  const [dates, setDates] = useState<Date[]>([]);
  const [daypart, setDaypart] = useState("");
  const [guests, setGuests] = useState("");
  const [hall, setHall] = useState<HallSlug | "">("");
  const [hallTouched, setHallTouched] = useState(false);
  const [extras, setExtras] = useState(emptyExtras);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<"saved" | "guest" | null>(null);

  const guestCount = Number(guests);
  const suggestion = useMemo(() => suggestHall(guestCount), [guestCount]);
  const effectiveHall: HallSlug | "" = hallTouched ? hall : (suggestion ?? "");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function validate(s: number): boolean {
    const e: FormErrors = {};
    if (s === 0 && !eventType) e.eventType = "Kies het type evenement.";
    if (s === 1) {
      if (dates.length === 0) e.date = "Kies minimaal één datum.";
      if (!daypart) e.daypart = "Kies een dagdeel.";
    }
    if (s === 2) {
      if (!guests || !Number.isInteger(guestCount) || guestCount < 1)
        e.guests = "Vul het verwachte aantal gasten in.";
      else if (guestCount > MAX_VENUE_GUESTS)
        e.guests = `Onze grootste zaal biedt plaats aan maximaal ${MAX_VENUE_GUESTS} gasten.`;
      else if (!effectiveHall) e.hall = "Kies een zaal.";
      else if (!hallFits(effectiveHall, guestCount)) e.hall = "Deze zaal is te klein voor het aantal gasten.";
    }
    if (s === 4) {
      if (name.trim().length < 2) e.name = "Vul uw naam in.";
      if (!/^[+0-9\s()-]{8,20}$/.test(phone.trim())) e.phone = "Vul een geldig telefoonnummer in.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Vul een geldig e-mailadres in.";
      if (notes.length > 1000) e.notes = "Maximaal 1000 tekens.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validate(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function sendPlannerEmail(data: PlannerData, recaptchaToken: string | null) {
    const { format } = await import("date-fns");
    const { nl } = await import("date-fns/locale");
    const selectedExtras = Object.entries(data.extras)
      .filter(([, v]) => v)
      .map(([k]) => {
        const labels: Record<string, string> = {
          catering: "Catering",
          decoration: "Decoratie",
          av: "AV-apparatuur",
          parking: "Parkeren",
          photographer: "Fotografie",
        };
        return labels[k] ?? k;
      });
    const hallName = HALLS.find((h) => h.slug === data.hall)?.name ?? data.hall;
    const eventLabel = EVENT_TYPES.find((t) => t.id === data.eventType)?.label ?? data.eventType;

    await fetch("https://xqizhrzjwqoxlxnjufrh.supabase.co/functions/v1/send-planner-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recaptchaToken,
        name: data.name,
        email: data.email,
        phone: data.phone,
        eventType: eventLabel,
        date: data.dates.length > 0
          ? data.dates.map((d) => format(d, "EEEE d MMMM yyyy", { locale: nl })).join(", ")
          : "Onbekend",
        daypart: data.daypart,
        hall: hallName,
        guests: String(data.guests),
        extras: JSON.stringify(selectedExtras),
        notes: data.notes,
      }),
    });
  }

  async function submit() {
    if (!validate(4)) return;
    setSubmitting(true);
    const recaptchaToken = await getRecaptchaToken("planner");
    const data: PlannerData = {
      eventType,
      dates,
      daypart,
      guests: guestCount,
      hall: effectiveHall,
      extras,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes,
    };
    try {
      // Altijd e-mail versturen (naar venue én bevestiging naar klant)
      await sendPlannerEmail(data, recaptchaToken);

      if (user) {
        const { error } = await getSupabase().from("bookings").insert(buildBookingPayload(data, user.id));
        if (error) throw error;
        toast.success("Uw aanvraag is ontvangen", { description: "U vindt hem terug onder Mijn Boekingen." });
        setDone("saved");
      } else {
        // Gastboeking opslaan — wordt automatisch gekoppeld als men later een account aanmaakt
        const { format } = await import("date-fns");
        await getSupabase().from("guest_bookings").insert({
          email: data.email,
          event_type: EVENT_TYPES.find((t) => t.id === data.eventType)?.label ?? data.eventType,
          event_dates: data.dates.map((d) => format(d, "yyyy-MM-dd")).join(", "),
          daypart: data.daypart,
          hall: HALLS.find((h) => h.slug === data.hall)?.name ?? data.hall,
          guest_count: data.guests,
          catering: data.extras.catering,
          decoration: data.extras.decoration,
          av_equipment: data.extras.av,
          notes: data.notes,
          status: "aanvraag",
        });
        toast.success("Uw aanvraag is verstuurd", { description: "Wij nemen binnen één werkdag contact met u op." });
        setDone("guest");
      }
    } catch (err) {
      console.error(err);
      toast.error("Aanvraag kon niet worden opgeslagen", { description: "Probeer het later opnieuw of neem contact met ons op." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pb-24 pt-36 md:pt-44">
      <div className="container-lux max-w-5xl">
        <div className="text-center">
          <p className="eyebrow mb-6">Evenementenplanner</p>
          <h1 className="text-5xl text-foreground md:text-7xl">Plan Uw Evenement</h1>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
            Vijf korte stappen. Binnen één werkdag ontvangt u een persoonlijk voorstel van uw eventmanager.
          </p>
        </div>

        {done ? (
          <div className="mt-16">
            <FormSuccess title="Dank u wel voor uw aanvraag">
              {done === "saved" ? (
                <>
                  <p>Uw aanvraag is opgeslagen in uw account. Wij nemen binnen één werkdag contact met u op.</p>
                  <Button asChild variant="gold" size="lg" className="mt-8">
                    <Link to="/account/boekingen">Bekijk Mijn Boekingen</Link>
                  </Button>
                </>
              ) : (
                <>
                  <p>
                    Wij nemen binnen één werkdag contact met u op. Maak een account aan om uw aanvragen, boekingen en
                    contracten voortaan op één plek te volgen.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button asChild variant="gold" size="lg">
                      <Link to="/registreren">Account Aanmaken</Link>
                    </Button>
                    <Button asChild variant="goldOutline" size="lg">
                      <Link to="/">Terug naar home</Link>
                    </Button>
                  </div>
                </>
              )}
            </FormSuccess>
          </div>
        ) : (
          <>
            {/* Progress */}
            <div className="mt-16">
              <div className="relative h-0.5 w-full bg-border">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gold"
                  animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <ol className="mt-5 grid grid-cols-5 gap-2">
                {STEPS.map((s, i) => (
                  <li key={s} className={cn("text-center text-[0.6rem] uppercase tracking-[0.18em]", i <= step ? "text-gold" : "text-muted-foreground")}>
                    <span className="font-display text-lg normal-case tracking-normal">0{i + 1}</span>
                    <span className="mt-1 hidden md:block">{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-card border border-border shadow-sm mt-12 p-6 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2 className="text-3xl text-foreground md:text-4xl">{STEPS[step]}</h2>
                  <div className="gold-rule mb-10 mt-5 w-16" />

                  {step === 0 && (
                    <div role="radiogroup" aria-label="Type evenement" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {EVENT_TYPES.map((t) => {
                        const Icon = TYPE_ICONS[t.id] ?? Sparkles;
                        const active = eventType === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setEventType(t.id)}
                            className={cn(
                              "flex items-center gap-5 border p-6 text-left transition-all duration-500",
                              active ? "border-gold bg-accent" : "border-border hover:border-gold/50",
                            )}
                          >
                            <Icon className={cn("size-6", active ? "text-gold" : "text-muted-foreground")} strokeWidth={1.2} aria-hidden />
                            <span className="font-display text-2xl text-foreground">{t.label}</span>
                            {active && <Check className="ml-auto size-4 text-gold" aria-hidden />}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {step === 1 && (
                    <div className="grid gap-10 md:grid-cols-[auto_1fr]">
                      <div className="border border-border p-2">
                        <Calendar
                          mode="multiple"
                          selected={dates}
                          onSelect={(selected) => {
                            if (!selected) { setDates([]); return; }
                            if (selected.length <= 5) setDates(selected);
                          }}
                          locale={nl}
                          disabled={{ before: today }}
                          className="bg-transparent [--cell-size:2.6rem]"
                        />
                      </div>
                      <div>
                        <p className="eyebrow mb-3 text-[0.62rem] text-muted-foreground">
                          Gekozen datums {dates.length > 0 && <span className="text-gold">({dates.length}/5)</span>}
                        </p>
                        {dates.length === 0 ? (
                          <p className="font-display text-2xl text-muted-foreground">Nog geen datum gekozen</p>
                        ) : (
                          <ul className="space-y-2">
                            {[...dates].sort((a, b) => a.getTime() - b.getTime()).map((d) => (
                              <li key={d.toISOString()} className="flex items-center justify-between gap-4 border-b border-border pb-2">
                                <span className="font-display text-xl text-foreground">{format(d, "EEEE d MMMM yyyy", { locale: nl })}</span>
                                <button
                                  type="button"
                                  onClick={() => setDates((prev) => prev.filter((x) => x.getTime() !== d.getTime()))}
                                  className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                                  aria-label="Verwijder datum"
                                >
                                  ✕
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                        {dates.length === 5 && (
                          <p className="mt-3 text-xs text-gold">Maximum van 5 datums bereikt.</p>
                        )}
                        {errors.date && <p className="mt-2 text-xs text-destructive">{errors.date}</p>}
                        <p className="eyebrow mb-4 mt-10 text-[0.62rem] text-muted-foreground">Dagdeel</p>
                        <div role="radiogroup" aria-label="Dagdeel" className="grid grid-cols-2 gap-3">
                          {DAYPARTS.map((d) => (
                            <button
                              key={d}
                              type="button"
                              role="radio"
                              aria-checked={daypart === d}
                              onClick={() => setDaypart(d)}
                              className={cn(
                                "border px-4 py-4 text-sm transition-all duration-500",
                                daypart === d ? "border-gold bg-accent text-gold" : "border-border text-foreground/80 hover:border-gold/50",
                              )}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                        {errors.daypart && <p className="mt-2 text-xs text-destructive">{errors.daypart}</p>}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-10">
                      <Field label="Verwacht aantal gasten" htmlFor="guests" error={errors.guests} className="max-w-xs">
                        <Input
                          id="guests"
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={MAX_VENUE_GUESTS}
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          placeholder="Bijvoorbeeld 180"
                          className={fieldClass}
                        />
                      </Field>
                      {suggestion && (
                        <p className="flex items-center gap-3 text-sm text-gold">
                          <Users className="size-4" aria-hidden />
                          Op basis van {guestCount} gasten adviseren wij de{" "}
                          <strong className="font-medium">{HALLS.find((h) => h.slug === suggestion)?.name}</strong>.
                        </p>
                      )}
                      <div role="radiogroup" aria-label="Zaal" className="grid gap-4 md:grid-cols-3">
                        {HALLS.map((h) => {
                          const active = effectiveHall === h.slug;
                          const tooSmall = guestCount > h.maxGuests;
                          return (
                            <button
                              key={h.slug}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              disabled={tooSmall}
                              onClick={() => {
                                setHall(h.slug);
                                setHallTouched(true);
                              }}
                              className={cn(
                                "group overflow-hidden border text-left transition-all duration-500 disabled:cursor-not-allowed disabled:opacity-40",
                                active ? "border-gold" : "border-border hover:border-gold/50",
                              )}
                            >
                              <img src={h.image} alt="" loading="lazy" width={1600} height={1008} className="aspect-[16/10] w-full object-cover" />
                              <div className="p-5">
                                <div className="flex items-center justify-between">
                                  <span className="font-display text-2xl text-foreground">{h.name}</span>
                                  {active && <Check className="size-4 text-gold" aria-hidden />}
                                </div>
                                <span className="mt-1 block text-xs text-muted-foreground">
                                  {tooSmall ? "Te klein voor uw gezelschap" : `Maximaal ${h.maxGuests} gasten`}
                                </span>
                                {suggestion === h.slug && <span className="eyebrow mt-3 block text-[0.55rem]">Aanbevolen</span>}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {errors.hall && <p className="text-xs text-destructive">{errors.hall}</p>}
                    </div>
                  )}

                  {step === 3 && (
                    <div className="grid gap-4 md:grid-cols-2">
                      {EXTRAS.map((x) => (
                        <label
                          key={x.id}
                          htmlFor={`extra-${x.id}`}
                          className={cn(
                            "flex cursor-pointer items-start gap-4 border p-6 transition-all duration-500",
                            extras[x.id] ? "border-gold bg-accent" : "border-border hover:border-gold/50",
                          )}
                        >
                          <Checkbox
                            id={`extra-${x.id}`}
                            checked={extras[x.id]}
                            onCheckedChange={(v) => setExtras((e) => ({ ...e, [x.id]: v === true }))}
                            className="mt-1 border-gold/70 data-[state=checked]:bg-gold data-[state=checked]:text-primary-foreground"
                          />
                          <span>
                            <span className="block font-display text-2xl text-foreground">{x.label}</span>
                            <span className="mt-1 block text-sm text-muted-foreground">{x.text}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {step === 4 && (
                    <div className="grid gap-8 md:grid-cols-2">
                      <Field label="Naam" htmlFor="name" error={errors.name}>
                        <Input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} className={fieldClass} />
                      </Field>
                      <Field label="Telefoonnummer" htmlFor="phone" error={errors.phone}>
                        <Input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} className={fieldClass} />
                      </Field>
                      <Field label="E-mailadres" htmlFor="email" error={errors.email} className="md:col-span-2">
                        <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={255} className={fieldClass} />
                      </Field>
                      <Field label="Eventuele opmerkingen" htmlFor="notes" error={errors.notes} className="md:col-span-2">
                        <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} placeholder="Wensen, tradities, dieetwensen of vragen" className={areaClass} />
                      </Field>
                      <div className="md:col-span-2">
                        <RecaptchaNotice />
                        {!user && (
                          <p className="mt-4 text-sm text-muted-foreground">
                            Heeft u een account?{" "}
                            <Link to="/login" search={{ redirect: "/planner" }} className="link-gold text-gold">
                              Log in
                            </Link>{" "}
                            om uw aanvraag direct in uw portaal op te slaan.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {errors.eventType && <p className="mt-4 text-xs text-destructive">{errors.eventType}</p>}
                </motion.div>
              </AnimatePresence>

              <div className="mt-12 flex items-center justify-between border-t border-border pt-8">
                <Button variant="quiet" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                  <ArrowLeft /> Vorige
                </Button>
                {step < STEPS.length - 1 ? (
                  <Button variant="gold" size="lg" onClick={next}>
                    Volgende <ArrowRight />
                  </Button>
                ) : (
                  <Button variant="gold" size="lg" onClick={submit} disabled={submitting}>
                    {submitting ? "Bezig met versturen" : "Verstuur Aanvraag"}
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
