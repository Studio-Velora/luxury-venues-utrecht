import { describe, expect, it } from "vitest";

import { HALLS, MAX_VENUE_GUESTS, hallFits, suggestHall } from "@/content/halls";
import { REVIEWS } from "@/content/reviews";
import { CONTACT } from "@/content/site";
import { buildBookingPayload, type PlannerData } from "@/lib/planner";
import { upcomingBookings } from "@/lib/portal";
import type { Booking } from "@/lib/supabase";

describe("hall capacities", () => {
  it("Diamond holds max 300, Silver max 300, Luxury max 750", () => {
    const caps = Object.fromEntries(HALLS.map((h) => [h.slug, h.maxGuests]));
    expect(caps).toEqual({ "diamond-ballroom": 300, "silver-ballroom": 300, "luxury-ballroom": 750 });
    expect(MAX_VENUE_GUESTS).toBe(750);
  });

  it("rejects a hall that is too small for the guest count", () => {
    expect(hallFits("diamond-ballroom", 300)).toBe(true);
    expect(hallFits("diamond-ballroom", 301)).toBe(false);
    expect(hallFits("silver-ballroom", 301)).toBe(false);
    expect(hallFits("luxury-ballroom", 750)).toBe(true);
    expect(hallFits("luxury-ballroom", 751)).toBe(false);
  });

  it("suggests the Luxury Ballroom above 300 guests and nothing above 750", () => {
    expect(suggestHall(301)).toBe("luxury-ballroom");
    expect(suggestHall(750)).toBe("luxury-ballroom");
    expect(suggestHall(751)).toBeNull();
    expect(suggestHall(0)).toBeNull();
  });
});

describe("planner booking payload", () => {
  const base: PlannerData = {
    eventType: "bruiloft",
    date: new Date(2026, 5, 20),
    daypart: "Avond",
    guests: 250,
    hall: "diamond-ballroom",
    extras: { catering: true, decoration: false, av: true, parking: true, photographer: false },
    name: "Sanne de Vries",
    phone: "0612345678",
    email: "sanne@example.nl",
    notes: "",
  };

  it("saves as an 'aanvraag' for the signed-in user with the chosen date and extras", () => {
    const row = buildBookingPayload(base, "user-1");
    expect(row.user_id).toBe("user-1");
    expect(row.status).toBe("aanvraag");
    expect(row.event_date).toBe("2026-06-20");
    expect(row.event_type).toBe("Bruiloft");
    expect(row.hall).toBe("Diamond Ballroom");
    expect(row.catering).toBe(true);
    expect(row.decoration).toBe(false);
    expect(row.av_equipment).toBe(true);
    expect(row.notes).toContain("Parkeerplaatsen gewenst");
  });
});

describe("venue contact details", () => {
  it("uses the supplied address and KvK number", () => {
    expect(CONTACT.address).toBe("Californiëdreef 16-18");
    expect(CONTACT.postalCode).toBe("3565 BL");
    expect(CONTACT.city).toBe("Utrecht");
    expect(CONTACT.kvk).toBe("76603156");
  });

  it("keeps the phone number blank until one is supplied", () => {
    expect(CONTACT.phone).toBe("");
  });
});

describe("review ratings", () => {
  it("gives every existing review five stars", () => {
    expect(REVIEWS.length).toBeGreaterThan(0);
    expect(REVIEWS.every((review) => review.rating === 5)).toBe(true);
  });
});

describe("upcoming events", () => {
  it("excludes past and completed bookings", () => {
    const mk = (id: string, date: string, status = "aanvraag") => ({ id, event_date: date, status }) as Booking;
    const list = [mk("a", "2026-01-01"), mk("b", "2026-12-01"), mk("c", "2026-11-10", "afgerond"), mk("d", "2026-11-20")];
    const result = upcomingBookings(list, new Date(2026, 10, 5)).map((b) => b.id);
    expect(result).toEqual(["d", "b"]);
  });
});
