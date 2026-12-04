import type { Metadata } from "next";
import EnglishItinerary from "@/components/EnglishItinerary";

export const metadata: Metadata = {
  title: "Travel Itinerary — Tokyo & Kamakura",
  description: "Travel itinerary for Tokyo & Kamakura, Japan, 5–9 December 2026 (tourism).",
};

export default function EnPage() {
  return <EnglishItinerary />;
}
