import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Stay — ANEUK Hotel & Spa",
  description: "View your personalized itinerary, room details, and daily schedule at ANEUK Hotel & Spa.",
  openGraph: {
    title: "Your Stay — ANEUK Hotel & Spa",
    description: "Your personalized itinerary at ANEUK Hotel & Spa",
  },
};

export default function StayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
