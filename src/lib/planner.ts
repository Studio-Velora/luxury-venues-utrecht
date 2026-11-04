import { format } from "date-fns";
import { getHall, type HallSlug } from "@/content/halls";

export const EVENT_TYPES = [
  { id: "bruiloft", label: "Bruiloft" },
  { id: "congres", label: "Congres / Zakelijk" },
  { id: "feest", label: "Feest / Verjaardag" },
  { id: "lezing", label: "Lezing" },
  { id: "anders", label: "Anders" },
] as const;

export const DAYPARTS = ["Ochtend", "Middag", "Avond", "Gehele dag"] as const;

export const EXTRAS = [
  { id: "catering", label: "Catering", text: "Buffet, diner of borrel door onze eigen keuken" },
  { id: "decoration", label: "Decoratie", text: "Styling en bloemwerk door onze stylisten" },
  { id: "av", label: "AV-apparatuur", text: "Licht, geluid, beamer en led-wand" },
  { id: "parking", label: "Parkeerplaatsen", text: "Gereserveerde plaatsen voor uw gasten" },
  { id: "photographer", label: "Fotograaf aanbeveling", text: "Wij stellen u voor aan onze vaste fotografen" },
] as const;

export type ExtraId = (typeof EXTRAS)[number]["id"];

export interface PlannerData {
  eventType: string;
  date?: Date | undefined;
  daypart: string;
  guests: number;
  hall: HallSlug | "";
  extras: Record<ExtraId, boolean>;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

/** Maps the planner wizard to a row in the `bookings` table. */
export function buildBookingPayload(data: PlannerData, userId: string) {
  const typeLabel = EVENT_TYPES.find((t) => t.id === data.eventType)?.label ?? data.eventType;
  const hallName = data.hall ? (getHall(data.hall)?.name ?? data.hall) : "Nog te bepalen";
  const extraNotes = [
    `Dagdeel: ${data.daypart}`,
    data.extras.parking ? "Parkeerplaatsen gewenst" : null,
    data.extras.photographer ? "Fotograaf aanbeveling gewenst" : null,
    `Contact: ${data.name} · ${data.phone} · ${data.email}`,
    data.notes.trim() ? `Opmerkingen: ${data.notes.trim()}` : null,
  ].filter(Boolean);

  return {
    user_id: userId,
    event_type: typeLabel,
    event_date: data.date ? format(data.date, "yyyy-MM-dd") : "",
    hall: hallName,
    guest_count: data.guests,
    catering: data.extras.catering,
    decoration: data.extras.decoration,
    av_equipment: data.extras.av,
    notes: extraNotes.join("\n"),
    status: "aanvraag",
  };
}
