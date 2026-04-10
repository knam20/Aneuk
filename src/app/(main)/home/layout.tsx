import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home — ANEUK Hotel & Spa",
  description: "Welcome to your luxury stay at ANEUK Hotel & Spa in Seochon, Seoul. View your upcoming reservation and explore hotel services.",
  openGraph: {
    title: "ANEUK Hotel & Spa — Home",
    description: "A luxury hotel experience in Seochon, Seoul",
  },
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
