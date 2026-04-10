import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANEUK Hotel & Spa",
  description:
    "A luxury hotel experience in Seochon, Seoul — designed by Yoonha",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F4F2EC] text-[#3C3530] font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}
