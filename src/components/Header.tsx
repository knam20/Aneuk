"use client";

import Image from "next/image";
import { Bell } from "lucide-react";

export function Header() {
  return (
    <header className="flex justify-between items-center px-5 lg:px-10 pt-8 lg:pt-6 pb-4 bg-[#F4F2EC]/90 backdrop-blur-md sticky top-0 z-40">
      {/* Profile - mobile only */}
      <div className="w-8 h-8 rounded-full bg-[#E5DCD1] flex items-center justify-center overflow-hidden lg:hidden">
        <Image
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
          alt="Profile"
          width={32}
          height={32}
          className="w-full h-full object-cover"
        />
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

      <button className="relative p-2 text-[#3C3530] hover:text-[#1E3528] transition-colors ml-auto">
        <Bell className="w-5 h-5" strokeWidth={1.5} />
        <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-[#1E3528] rounded-full" />
      </button>
    </header>
  );
}
