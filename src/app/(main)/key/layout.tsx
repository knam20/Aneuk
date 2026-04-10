import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Key — ANEUK Hotel & Spa",
  description: "Access your room with the ANEUK digital key. Contactless NFC room entry for a seamless luxury experience.",
  openGraph: {
    title: "Digital Key — ANEUK Hotel & Spa",
    description: "Contactless room access at ANEUK Hotel & Spa",
  },
};

export default function KeyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
