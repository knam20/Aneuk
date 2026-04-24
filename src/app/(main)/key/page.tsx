"use client";

import { useState } from "react";
import { motion, useAnimation } from "motion/react";
import { Wifi, Info, Hexagon } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";

export default function DigitalKeyPage() {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const controls = useAnimation();

  const handleUnlock = async () => {
    if (unlocked || isUnlocking) return;
    setIsUnlocking(true);

    await controls.start({ scale: 0.95, transition: { duration: 0.2 } });
    await controls.start({
      boxShadow: [
        "0px 0px 0px rgba(30,53,40,0)",
        "0px 20px 60px rgba(30,53,40,0.25)",
        "0px 0px 0px rgba(30,53,40,0)",
      ],
      transition: { duration: 1.5, repeat: 1 },
    });

    setIsUnlocking(false);
    setUnlocked(true);

    setTimeout(() => {
      setUnlocked(false);
    }, 3000);
  };

  return (
    <PageTransition>
      <div className="min-h-full bg-[#F4F2EC] flex flex-col text-[#2C2622] relative pb-24 lg:pb-10">
        <PageHeader
          title="Digital Key"
          bordered
          rightAction={
            <button
              type="button"
              aria-label="Digital key information"
              className="p-2 -mr-2 text-[#685A4E] hover:text-[#1E3528] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
            >
              <Info className="w-5 h-5" strokeWidth={1.5} />
            </button>
          }
        />

        {/* Tablet+: side-by-side key card + info */}
        <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-8 md:px-12 lg:px-16 relative gap-10 md:gap-16 lg:gap-20 py-10">
          {/* Key card */}
          <motion.button
            type="button"
            animate={controls}
            onClick={handleUnlock}
            aria-label={
              unlocked
                ? "Room unlocked"
                : isUnlocking
                  ? "Connecting to room"
                  : "Tap to unlock your room"
            }
            aria-live="polite"
            aria-busy={isUnlocking}
            className="relative w-full max-w-[280px] md:max-w-[300px] lg:max-w-[320px] aspect-[1/1.5] rounded-[2.5rem] bg-white text-[#2C2622] shadow-xl shadow-[#1E3528]/10 flex flex-col p-8 items-center cursor-pointer overflow-hidden transform-gpu text-left shrink-0 border border-[#E5DCD1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3528]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-full flex justify-between items-start mb-auto">
              <span className="font-sans text-[9px] uppercase tracking-widest font-semibold text-[#685A4E]">
                Room
              </span>
              <span className="font-serif text-3xl leading-none text-[#1E3528]">
                1234
              </span>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 w-full gap-4">
              <motion.div
                animate={
                  isUnlocking
                    ? { scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }
                    : {}
                }
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-16 h-16 rounded-full border border-[#C2B6A6] flex items-center justify-center"
              >
                <Wifi className="w-6 h-6 text-[#1E3528]" strokeWidth={1.5} />
              </motion.div>
              <p className="font-serif italic text-[#685A4E] text-lg text-center leading-snug">
                {unlocked
                  ? "Unlocked."
                  : isUnlocking
                    ? "Connecting..."
                    : "Tap to open"}
              </p>
            </div>

            <div className="mt-auto w-full flex flex-col items-center gap-1">
              <div className="h-[1px] w-12 bg-[#E5DCD1] mb-2" />
              <p className="font-sans text-[9px] uppercase tracking-widest text-[#685A4E]">
                ANEUK Hotel &amp; Spa
              </p>
            </div>
          </motion.button>

          {/* Info panel */}
          <div className="flex flex-col items-center md:items-start gap-6 md:max-w-sm">
            {/* Mobile-only caption */}
            <div className="flex flex-col items-center gap-2 md:hidden">
              <Hexagon
                className="w-6 h-6 text-[#C2B6A6]"
                strokeWidth={1}
              />
              <p className="font-sans text-[10px] text-[#685A4E] tracking-widest uppercase">
                Hold near reader
              </p>
            </div>

            {/* Tablet+ detail panel */}
            <div className="hidden md:flex flex-col gap-6">
              <div>
                <h3 className="font-serif text-2xl text-[#1E3528] mb-3">
                  Your Digital Key
                </h3>
                <p className="font-sans text-sm text-[#685A4E] leading-relaxed">
                  Tap the card to simulate NFC unlock. Hold your device near the
                  door reader for contactless room access.
                </p>
              </div>
              <div className="h-[1px] w-full bg-[#E5DCD1]" />
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1.5">
                    Room
                  </p>
                  <p className="font-serif text-2xl text-[#1E3528] leading-none">
                    1234
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1.5">
                    Floor
                  </p>
                  <p className="font-serif text-2xl text-[#1E3528] leading-none">
                    12th
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1.5">
                    Check-out
                  </p>
                  <p className="font-serif text-2xl text-[#1E3528] leading-none">
                    Apr 18
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
