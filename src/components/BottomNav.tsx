"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarDays, Sparkles, Key, Map } from "lucide-react";
import clsx from "clsx";

const items = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/booking", icon: CalendarDays, label: "Book" },
  { href: "/key", icon: Key, label: "Key" },
  { href: "/concierge", icon: Sparkles, label: "Concierge" },
  { href: "/guide", icon: Map, label: "Guide" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="bg-[#F4F2EC]/95 backdrop-blur-md border-t border-[#E5DCD1] pb-safe z-50 px-2 pt-2.5 pb-3"
    >
      <ul className="flex justify-between items-stretch">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "flex flex-col items-center gap-1 py-1.5 rounded-2xl transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]",
                  isActive
                    ? "text-[#1E3528]"
                    : "text-[#C2B6A6] hover:text-[#685A4E]"
                )}
              >
                <span
                  className={clsx(
                    "flex items-center justify-center w-14 h-7 rounded-full transition-colors duration-300",
                    isActive ? "bg-[#1E3528]/10" : "bg-transparent"
                  )}
                >
                  <item.icon strokeWidth={1.5} className="w-5 h-5" />
                </span>
                <span className="text-[10px] tracking-widest uppercase font-medium">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
