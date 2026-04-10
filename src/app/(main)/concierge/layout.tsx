import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Concierge — ANEUK Hotel & Spa",
  description: "Personalize your stay with our AI concierge. Choose your pillow preference, morning ritual, and room scent.",
  openGraph: {
    title: "AI Concierge — ANEUK Hotel & Spa",
    description: "Personalize your luxury stay at ANEUK Hotel & Spa",
  },
};

export default function ConciergeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
