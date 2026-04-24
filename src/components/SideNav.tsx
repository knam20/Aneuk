"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  Home,
  CalendarDays,
  Sparkles,
  Key,
  Map,
  CloudSun,
  LogOut,
} from "lucide-react";
import clsx from "clsx";
import { useGuest, initialsOf, fullNameOf, clearGuest } from "@/lib/guest";

const items = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/booking", icon: CalendarDays, label: "Reservations" },
  { href: "/key", icon: Key, label: "Digital Key" },
  { href: "/concierge", icon: Sparkles, label: "Concierge" },
  { href: "/guide", icon: Map, label: "Local Guide" },
];

export function SideNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { guest } = useGuest();
  const displayName = fullNameOf(guest) || "Guest";
  const initials = initialsOf(guest);

  const handleSignOut = () => {
    clearGuest();
    router.replace("/");
  };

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
      <div className="px-6 py-5 border-t border-white/10 flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
          aria-hidden
        >
          <span className="font-sans text-xs tracking-wider font-semibold text-[#F4F2EC]">
            {initials || "·"}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-sm text-[#F4F2EC] truncate">
            {displayName}
          </p>
          <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6]">
            Suite Guest
          </p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          aria-label="Sign out"
          title="Sign out"
          className="p-2 -mr-1.5 text-[#C2B6A6] hover:text-[#F4F2EC] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2B6A6] transition-colors"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
    </aside>
  );
}
