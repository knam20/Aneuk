"use client";

import { motion } from "motion/react";
import {
  CloudSun,
  Utensils,
  Droplet,
  MoveRight,
} from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";

export default function StayPage() {
  return (
    <PageTransition>
      <div className="min-h-full bg-[#F4F2EC] flex flex-col text-[#2C2622] pb-24 lg:pb-10 relative">
        <PageHeader title="Your Stay" bordered />

        <main className="flex-1 px-5 lg:px-10 xl:px-16 pt-4 lg:pt-6 flex flex-col gap-8 max-w-6xl">
          {/* Day header + weather */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="font-sans text-[10px] tracking-widest uppercase text-[#685A4E] mb-2">
                  Seochon
                </p>
                <h2 className="font-serif text-[2.5rem] lg:text-[3rem] leading-[1.1] text-[#2C2622]">
                  Day One.
                </h2>
              </div>
              <div className="flex flex-col items-end text-right">
                <CloudSun
                  className="w-7 h-7 text-[#C2B6A6] mb-1"
                  strokeWidth={1.5}
                />
                <p className="font-sans font-medium text-lg">18°</p>
                <p className="font-sans text-[9px] uppercase tracking-widest text-[#685A4E]">
                  Partly Cloudy
                </p>
              </div>
            </div>
          </motion.div>

          {/* Desktop: side-by-side room + itinerary */}
          <div className="lg:flex lg:gap-8 xl:gap-12">
            {/* Room card */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative rounded-[2rem] group shadow-sm bg-white mb-8 lg:mb-0 lg:flex-1"
            >
              <div className="rounded-t-[2rem] overflow-hidden">
                <Image
                  src="/assets/room-deluxe.png"
                  alt="Your Deluxe Corner room"
                  width={800}
                  height={320}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="w-full h-48 lg:h-64 object-cover object-center brightness-95"
                />
              </div>

              <div
                aria-label="Check-in date April 14"
                className="absolute top-48 lg:top-64 right-6 -translate-y-1/2 bg-[#1E3528] text-[#F4F2EC] w-12 h-12 flex items-center justify-center rounded-full shadow-lg border-4 border-white z-10"
              >
                <span className="font-serif text-lg leading-none mt-0.5">
                  14
                </span>
              </div>

              <div className="p-6 pb-7">
                <div className="flex items-center gap-4 mb-5 pr-16">
                  <span className="font-serif text-[1.75rem] text-[#1E3528]">
                    1234
                  </span>
                  <div className="h-[1px] flex-1 bg-[#E5DCD1]" />
                  <span className="font-sans text-[10px] tracking-widest uppercase text-[#685A4E]">
                    Deluxe Corner
                  </span>
                </div>

                <p className="font-sans text-sm lg:text-base text-[#685A4E] leading-relaxed mb-6">
                  Your room has been prepared with fresh linens, your selected
                  firm pillows, and a complimentary local tea blend as requested.
                </p>

                <button className="flex items-center gap-2 text-[#1E3528] font-sans text-[11px] uppercase tracking-widest font-semibold hover:text-[#685A4E] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3528]">
                  <span>View Amenities</span>
                  <MoveRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </motion.section>

            {/* Itinerary */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-4 lg:w-96 lg:shrink-0"
            >
              <h3 className="font-serif text-2xl text-[#1E3528] mb-2">
                Today&apos;s Itinerary
              </h3>

              <div className="flex gap-5 relative">
                <div className="w-[1px] absolute top-2 bottom-6 left-[11px] bg-[#E5DCD1] z-0" />
                <div className="bg-[#1E3528] text-white w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 relative mt-0.5 shadow-[0_0_0_4px_#F4F2EC]">
                  <div className="w-1.5 h-1.5 bg-[#F4F2EC] rounded-full" />
                </div>
                <div className="pb-8 border-b border-[#E5DCD1] w-full">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-serif text-xl">Check-in</h4>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-[#685A4E]">
                      3:00 PM
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[#685A4E]">
                    Lobby Level
                  </p>
                </div>
              </div>

              <div className="flex gap-5 relative">
                <div className="w-[1px] absolute top-2 bottom-6 left-[11px] bg-[#E5DCD1] z-0" />
                <div className="bg-[#F4F2EC] text-[#1E3528] w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 border border-[#C2B6A6] relative mt-0.5">
                  <Droplet className="w-3 h-3" strokeWidth={2} />
                </div>
                <div className="pb-8 border-b border-[#E5DCD1] w-full">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-serif text-xl">Wellness Spa</h4>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-[#685A4E]">
                      4:30 PM
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[#685A4E] mb-3">
                    Holistic massage for two
                  </p>
                  <div className="bg-[#E5DCD1]/50 rounded-lg p-3 flex items-center gap-3 w-max cursor-pointer hover:bg-[#E5DCD1] transition-colors">
                    <span className="font-sans text-xs font-medium text-[#2C2622]">
                      Manage Booking
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-5 relative">
                <div className="bg-[#F4F2EC] text-[#1E3528] w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 border border-[#C2B6A6] relative mt-0.5">
                  <Utensils className="w-3 h-3" strokeWidth={2} />
                </div>
                <div className="w-full">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-serif text-xl">
                      Dinner at The Courtyard
                    </h4>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-[#685A4E]">
                      7:00 PM
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[#685A4E]">
                    Reserved window seating.
                  </p>
                </div>
              </div>
            </motion.section>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
