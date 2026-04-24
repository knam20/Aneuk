"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Bell, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useGuest, initialsOf, clearGuest } from "@/lib/guest";

export function Header() {
  const router = useRouter();
  const { guest } = useGuest();
  const initials = initialsOf(guest);
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleSignOut = () => {
    setMenuOpen(false);
    clearGuest();
    router.replace("/");
  };

  return (
    <header className="flex justify-between items-center px-5 lg:px-10 pt-8 lg:pt-6 pb-4 bg-[#F4F2EC]/90 backdrop-blur-md sticky top-0 z-40">
      {/* Profile initials - mobile only */}
      <div ref={wrapRef} className="relative lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Account menu"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="w-8 h-8 rounded-full bg-[#E5DCD1] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
        >
          <span className="font-sans text-[11px] tracking-wider font-semibold text-[#1E3528]">
            {initials || "·"}
          </span>
        </button>
        {menuOpen && (
          <div
            role="menu"
            className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg border border-[#E5DCD1] py-1.5 w-44 z-50"
          >
            <button
              type="button"
              role="menuitem"
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#F4F2EC] text-[#2C2622]"
            >
              <LogOut className="w-4 h-4 text-[#685A4E]" strokeWidth={1.5} />
              <span className="font-sans text-sm">Sign out</span>
            </button>
          </div>
        )}
      </div>

      {/* Logo - mobile only */}
      <Image
        src="/assets/logo.png"
        alt="ANEUK"
        width={120}
        height={40}
        className="h-10 w-auto mix-blend-multiply opacity-90 object-contain -ml-2 lg:hidden"
        draggable={false}
      />

      {/* Desktop: spacer to push bell right */}
      <div className="hidden lg:block" />

      <button
        type="button"
        aria-label="Notifications"
        className="p-2 text-[#3C3530] hover:text-[#1E3528] transition-colors ml-auto rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
      >
        <Bell className="w-5 h-5" strokeWidth={1.5} />
      </button>
    </header>
  );
}
