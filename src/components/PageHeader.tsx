"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  desktopTitle?: string;
  rightAction?: React.ReactNode;
  variant?: "light" | "dark";
  bordered?: boolean;
}

export function PageHeader({
  title,
  desktopTitle,
  rightAction,
  variant = "light",
  bordered = false,
}: PageHeaderProps) {
  const router = useRouter();

  const isDark = variant === "dark";
  const bgClass = isDark
    ? ""
    : "bg-[#F4F2EC]/90 backdrop-blur-md";
  const borderClass = bordered ? (isDark ? "" : "border-b border-[#E5DCD1]") : "";
  const textClass = isDark ? "text-[#C2B6A6]" : "text-[#685A4E]";
  const hoverClass = isDark ? "hover:text-[#F4F2EC]" : "hover:text-[#2C2622]";
  const titleColor = isDark ? "text-[#F4F2EC]" : "text-[#1E3528]";

  return (
    <header
      className={`flex justify-between items-center px-5 lg:px-10 pt-12 lg:pt-8 pb-6 z-20 sticky top-0 ${bgClass} ${borderClass}`}
    >
      {/* Back button - mobile only */}
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="Go back"
        className={`p-2 -ml-2 ${textClass} ${hoverClass} lg:hidden rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current`}
      >
        <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
      </button>

      {/* Title */}
      <h1 className={`font-medium ${titleColor}`}>
        <span className="lg:hidden font-sans text-[11px] tracking-[0.2em] uppercase">
          {title}
        </span>
        <span className="hidden lg:inline font-serif text-2xl">
          {desktopTitle || title}
        </span>
      </h1>

      {/* Right action or spacer */}
      {rightAction || <div className="w-10" />}
    </header>
  );
}
