import { queryOptions } from "@tanstack/react-query";
import { getSupabase, type Booking, type Contract, type Profile } from "@/lib/supabase";

export const bookingsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["bookings", userId],
    queryFn: async (): Promise<Booking[]> => {
      const { data, error } = await getSupabase()
        .from("bookings")
        .select("*")
        .eq("user_id", userId)
        .order("event_date", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Booking[];
    },
  });

export const contractsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["contracts", userId],
    queryFn: async (): Promise<Contract[]> => {
      const { data, error } = await getSupabase()
        .from("contracts")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Contract[];
    },
  });

export const profileQuery = (userId: string) =>
  queryOptions({
    queryKey: ["profile", userId],
    queryFn: async (): Promise<Profile | null> => {
      const { data, error } = await getSupabase().from("profiles").select("*").eq("id", userId).maybeSingle();
      if (error) throw error;
      return (data as Profile | null) ?? null;
    },
  });

export const STATUS_LABELS: Record<string, string> = {
  aanvraag: "Aanvraag",
  bevestigd: "Bevestigd",
  afgerond: "Afgerond",
  geannuleerd: "Geannuleerd",
};

export function statusLabel(status: string | null | undefined) {
  const s = (status ?? "aanvraag").toLowerCase();
  return STATUS_LABELS[s] ?? s.charAt(0).toUpperCase() + s.slice(1);
}

/** Bookings on or after today, soonest first. */
export function upcomingBookings(bookings: Booking[], today = new Date()) {
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  return bookings
    .filter((b) => new Date(`${b.event_date}T00:00:00`) >= t && b.status !== "afgerond")
    .sort((a, b) => a.event_date.localeCompare(b.event_date));
}
