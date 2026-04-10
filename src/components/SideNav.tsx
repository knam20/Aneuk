"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  Home,
  CalendarDays,
  Sparkles,
  Key,
  Map,
  CloudSun,
} from "lucide-react";
import clsx from "clsx";

const items = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/booking", icon: CalendarDays, label: "Reservations" },
  { href: "/key", icon: Key, label: "Digital Key" },
  { href: "/concierge", icon: Sparkles, label: "Concierge" },
  { href: "/guide", icon: Map, label: "Local Guide" },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 xl:w-72 h-screen sticky top-0 bg-[#1E3528] text-[#F4F2EC]">
      {/* Logo */}
      <div className="px-8 pt-10 pb-6 border-b border-white/10">
        <Image
          src="/assets/logo.png"
          alt="ANEUK"
          width={140}
          height={50}
          className="h-12 w-auto brightness-0 invert opacity-90"
          draggable={false}
        />
        <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#C2B6A6] mt-3">
          Hotel &amp; Spa — Seochon
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group",
                    isActive
                      ? "bg-white/15 text-[#F4F2EC]"
                      : "text-[#C2B6A6] hover:bg-white/5 hover:text-[#F4F2EC]"
                  )}
                >
                  <item.icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                  <span className="font-sans text-sm tracking-wide">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Reservation summary card */}
      <div className="mx-4 mb-4 rounded-xl bg-white/10 p-4">
        <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-3">
          Upcoming Stay
        </p>
        <p className="font-serif text-lg text-[#F4F2EC] mb-1">
          Deluxe Corner
        </p>
        <p className="font-sans text-xs text-[#C2B6A6] mb-4">
          Apr 14 — 18, 2026
        </p>
        <div className="flex items-center gap-3 text-[#C2B6A6]">
          <CloudSun className="w-4 h-4" strokeWidth={1.5} />
          <span className="font-sans text-xs">18° Partly Cloudy</span>
        </div>
      </div>

      {/* Guest info */}
      <div className="px-6 py-5 border-t border-white/10">
        <div className="flex items-center gap-3">
          <Image
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
            alt="Profile"
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover"
          />
          <div>
            <p className="font-sans text-sm text-[#F4F2EC]">Clara Shin</p>
            <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6]">
              Suite Guest
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
