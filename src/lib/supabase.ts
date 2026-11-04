import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Publishable (anon) credentials for the Luxury Venues Supabase project.
// Safe to ship to the browser: every table is protected by row-level security.
const SUPABASE_URL =
  (import.meta.env["VITE_SUPABASE_URL"] as string | undefined) ??
  "https://xqizhrzjwqoxlxnjufrh.supabase.co";
const SUPABASE_ANON_KEY =
  (import.meta.env["VITE_SUPABASE_ANON_KEY"] as string | undefined) ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxaXpocnpqd3FveGx4bmp1ZnJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4MjcwODksImV4cCI6MjEwOTQwMzA4OX0.BK-iGvoX-9-ZgMhnKi8N2hIoaIYV7G5CTIpmZ9zir9I";

export type BookingStatus = "aanvraag" | "bevestigd" | "afgerond" | string;

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  company: string | null;
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  event_type: string;
  event_date: string;
  hall: string;
  guest_count: number | null;
  catering: boolean;
  decoration: boolean;
  av_equipment: boolean;
  notes: string | null;
  status: BookingStatus;
  created_at: string;
}

export interface Contract {
  id: string;
  booking_id: string | null;
  user_id: string;
  title: string;
  pdf_url: string | null;
  signed: boolean;
  created_at: string;
}

let client: SupabaseClient | null = null;

/** Lazily create the browser client so nothing runs at module scope on the server. */
export function getSupabase(): SupabaseClient {
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: typeof window !== "undefined",
        detectSessionInUrl: typeof window !== "undefined",
      },
    });
  }
  return client;
}
