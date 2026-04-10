import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reserve a Room — ANEUK Hotel & Spa",
  description: "Browse and reserve luxury rooms at ANEUK Hotel & Spa. Choose from Deluxe Corner rooms and Courtyard Suites in Seochon, Seoul.",
  openGraph: {
    title: "Reserve a Room — ANEUK Hotel & Spa",
    description: "Browse luxury rooms at ANEUK Hotel & Spa in Seochon, Seoul",
  },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
