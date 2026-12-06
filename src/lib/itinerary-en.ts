// English itinerary for showing to immigration / hotel staff.
// Mirrors the Thai data in itinerary.ts — keep both in sync when the plan changes.
import { accommodation, travelers } from "./itinerary";

export const tripEn = {
  title: "Travel Itinerary — Tokyo & Kamakura, Japan",
  purpose: "Tourism",
  dates: "5–9 December 2026",
  length: "5 days / 4 nights",
  travelers: travelers.map((t) => t.name),
};

export const flightsEn = [
  {
    label: "Arrival in Japan",
    flight: "ZIPAIR ZG52",
    route: "Bangkok (BKK) → Tokyo Narita (NRT)",
    depart: "Fri, 4 Dec 2026, 23:45 (Thailand time)",
    arrive: "Sat, 5 Dec 2026, 07:30 (Japan time)",
    terminal: "Narita Terminal 1, North Wing",
  },
  {
    label: "Departure from Japan",
    flight: "ZIPAIR ZG51",
    route: "Tokyo Narita (NRT) → Bangkok (BKK)",
    depart: "Wed, 9 Dec 2026, 17:00 (Japan time)",
    arrive: "Wed, 9 Dec 2026, 22:15 (Thailand time)",
    terminal: "Narita Terminal 1, North Wing",
  },
];

export const hotelEn = {
  name: accommodation.name,
  address: accommodation.address,
  tel: accommodation.tel,
  stay: "Check-in Sat, 5 Dec 2026 (15:00) · Check-out Wed, 9 Dec 2026 (11:00) · 4 nights",
};

export const daysEn: { day: number; date: string; title: string; color: string; items: [string, string][] }[] = [
  {
    day: 1,
    date: "Sat, 5 Dec",
    title: "Tokyo / Asakusa",
    color: "#e11d48",
    items: [
      ["07:30", "Arrive at Narita Airport (NRT)"],
      ["09:30", "Keisei Skyliner to Ueno"],
      ["10:30", "Hotel luggage drop-off"],
      ["11:30", "Sensoji Temple (Asakusa)"],
      ["12:45", "Nakamise Street & lunch"],
      ["15:15", "Ameyoko Market"],
      ["16:15", "Hotel check-in"],
      ["18:30", "Dinner near Ueno"],
    ],
  },
  {
    day: 2,
    date: "Sun, 6 Dec",
    title: "Shinjuku, Shibuya & Akihabara",
    color: "#2563eb",
    items: [
      ["09:00", "Meiji Jingu Shrine"],
      ["10:40", "Shinjuku Gyoen National Garden"],
      ["12:15", "Lunch in Shinjuku"],
      ["14:00", "Shibuya Crossing"],
      ["15:30", "Akihabara (electronics & anime)"],
      ["18:30", "Dinner near Akihabara / Ueno"],
    ],
  },
  {
    day: 3,
    date: "Mon, 7 Dec",
    title: "Kamakura Day Trip",
    color: "#16a34a",
    items: [
      ["07:45", "Depart from Ueno"],
      ["09:45", "Gokurakuji Temple"],
      ["11:15", "Great Buddha (Kotoku-in)"],
      ["12:15", "Lunch"],
      ["13:45", "Komachi-dori (shops & local snacks)"],
      ["15:20", "Tsurugaoka Hachimangu Shrine"],
      ["17:00", "Return to Tokyo"],
      ["18:30", "Dinner"],
    ],
  },
  {
    day: 4,
    date: "Tue, 8 Dec",
    title: "Tokyo / Odaiba",
    color: "#d97706",
    items: [
      ["10:00", "Tokyo Skytree (observation deck)"],
      ["12:15", "Lunch"],
      ["13:15", "Free time (Tokyo Solamachi / Asakusa)"],
      ["15:45", "Gundam Base Tokyo (DiverCity)"],
      ["17:15", "DiverCity Tokyo Plaza (shopping)"],
      ["19:15", "Dinner near Ueno"],
    ],
  },
  {
    day: 5,
    date: "Wed, 9 Dec",
    title: "Return Day",
    color: "#7c3aed",
    items: [
      ["08:15", "Hotel check-out & luggage storage"],
      ["09:30", "Ueno Zoo"],
      ["11:00", "Ameyoko shopping"],
      ["11:35", "Lunch"],
      ["12:40", "Collect luggage"],
      ["14:00", "Arrive at Narita Airport (NRT)"],
      ["17:00", "ZIPAIR ZG51 departs"],
      ["22:15", "Arrive in Bangkok (BKK)"],
    ],
  },
];

export const contactsEn: [string, string][] = [
  ["Hotel (MYSTAYS Ueno East)", accommodation.tel],
  ["Royal Thai Embassy, Tokyo", "+81-3-5789-2433"],
  ["Japan Visitor Hotline", "+81-50-3816-2787"],
  ["Police / Ambulance & Fire", "110 / 119"],
];
