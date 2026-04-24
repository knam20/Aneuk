"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { CalendarDays, KeyRound, MessageSquare, MapPin } from "lucide-react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { useGuest } from "@/lib/guest";

const actions = [
  {
    title: "Digital Key",
    desc: "Unlock your room",
    icon: KeyRound,
    href: "/key",
    bg: "bg-[#1E3528]",
    text: "text-[#F4F2EC]",
    iconColor: "text-[#C2B6A6]",
  },
  {
    title: "Concierge",
    desc: "Personalize your stay",
    icon: MessageSquare,
    href: "/concierge",
    bg: "bg-[#E5DCD1]",
    text: "text-[#2C2622]",
    iconColor: "text-[#685A4E]",
  },
  {
    title: "Local Guide",
    desc: "Curated Seochon",
    icon: MapPin,
    href: "/guide",
    bg: "bg-[#C2B6A6]",
    text: "text-[#2C2622]",
    iconColor: "text-[#1E3528]",
  },
  {
    title: "New Booking",
    desc: "Plan a return",
    icon: CalendarDays,
    href: "/booking",
    bg: "bg-white",
    text: "text-[#2C2622]",
    iconColor: "text-[#C2B6A6]",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { guest } = useGuest();
  const firstName = guest?.firstName ?? "";

  return (
    <PageTransition>
    <div className="min-h-full bg-[#F4F2EC] flex flex-col pb-24 lg:pb-10">
      <Header />

      <main className="flex-1 px-5 lg:px-10 xl:px-16 pt-4 lg:pt-6 max-w-6xl">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-serif text-[2.75rem] lg:text-[3.5rem] leading-[1.1] text-[#2C2622] mb-1">
            Good
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            afternoon{firstName ? `, ${firstName}` : ""}.
          </h1>
          <p className="font-sans text-[#685A4E] text-sm tracking-wide uppercase mb-8">
            April 14, 2026
          </p>
        </motion.div>

        {/* Desktop: two-column layout */}
        <div className="lg:flex lg:gap-8 xl:gap-12">
          {/* Room card */}
          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-[2rem] overflow-hidden shadow-sm mb-10 lg:mb-0 group cursor-pointer lg:flex-1"
            onClick={() => router.push("/stay")}
          >
            <div className="absolute inset-0 bg-black/20 z-10 transition-colors group-hover:bg-black/30" />
            <Image
              src="/assets/room-deluxe.png"
              alt="Your Room"
              width={800}
              height={500}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="w-full h-64 lg:h-80 xl:h-96 object-cover object-center"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[#F4F2EC]/80 font-sans text-xs uppercase tracking-widest mb-1">
                    Upcoming Stay
                  </p>
                  <h2 className="text-[#F4F2EC] font-serif text-2xl lg:text-3xl">
                    Deluxe Corner Room
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-[#F4F2EC] font-sans font-medium text-lg lg:text-xl">
                    14 — 18
                  </p>
                  <p className="text-[#F4F2EC]/80 font-sans text-xs uppercase tracking-wider">
                    April
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Action grid */}
          <div className="grid grid-cols-2 gap-4 lg:w-80 xl:w-96 lg:shrink-0">
            {actions.map((action, i) => (
              <motion.button
                key={action.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                onClick={() => router.push(action.href)}
                className={`${action.bg} ${action.text} p-5 rounded-2xl flex flex-col justify-between aspect-square text-left shadow-sm active:scale-95 transition-transform`}
              >
                <action.icon
                  className={`w-7 h-7 ${action.iconColor} mb-auto`}
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-serif text-lg mb-1 leading-tight">
                    {action.title}
                  </h3>
                  <p className="font-sans text-[10px] tracking-wide uppercase opacity-80">
                    {action.desc}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </main>
    </div>
    </PageTransition>
  );
}
