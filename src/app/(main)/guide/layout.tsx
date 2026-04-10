import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Local Guide — ANEUK Hotel & Spa",
  description: "Discover Seochon — curated neighborhood recommendations for coffee, dining, and cultural experiences near ANEUK Hotel & Spa.",
  openGraph: {
    title: "Discover Seochon — ANEUK Hotel & Spa",
    description: "Curated local experiences near ANEUK Hotel & Spa in Seochon, Seoul",
  },
};

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return children;
}
