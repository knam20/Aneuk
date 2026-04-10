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
    <nav className="bg-[#F4F2EC] border-t border-[#E5DCD1] pb-safe z-50 px-6 py-4">
      <ul className="flex justify-between items-center">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={clsx(
                  "flex flex-col items-center gap-1.5 transition-colors duration-300",
                  isActive
                    ? "text-[#1E3528]"
                    : "text-[#C2B6A6] hover:text-[#685A4E]"
                )}
              >
                <item.icon strokeWidth={1.5} className="w-6 h-6" />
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
