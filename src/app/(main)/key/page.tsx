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
        "0px 0px 40px rgba(30,53,40,0.4)",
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
      <div className="min-h-full bg-[#1E3528] flex flex-col text-[#F4F2EC] relative overflow-hidden">
        <PageHeader
          title="Digital Key"
          variant="dark"
          rightAction={
            <button className="p-2 -mr-2 text-[#C2B6A6] hover:text-[#F4F2EC]">
              <Info className="w-5 h-5" strokeWidth={1.5} />
            </button>
          }
        />

        {/* Desktop: side-by-side key card + info */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center px-8 lg:px-16 z-20 relative gap-12 lg:gap-20">
          {/* Key card */}
          <motion.div
            animate={controls}
            onClick={handleUnlock}
            className="relative w-full max-w-[280px] lg:max-w-[320px] aspect-[1/1.5] rounded-[2.5rem] bg-[#F4F2EC] text-[#2C2622] shadow-2xl flex flex-col p-8 items-center cursor-pointer overflow-hidden transform-gpu"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

            <div className="w-full flex justify-between items-start mb-auto">
              <span className="font-sans text-[9px] uppercase tracking-widest font-semibold text-[#685A4E]">
                Room
              </span>
              <span className="font-serif text-3xl leading-none">1234</span>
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
          </motion.div>

          {/* Info panel */}
          <div className="flex flex-col items-center lg:items-start gap-4 lg:max-w-xs">
            <div className="flex flex-col items-center lg:items-start gap-2">
              <Hexagon
                className="w-6 h-6 text-[#C2B6A6] opacity-50"
                strokeWidth={1}
              />
              <p className="font-sans text-[10px] text-[#C2B6A6] tracking-widest uppercase">
                Hold near reader
              </p>
            </div>

            {/* Extra info visible on desktop */}
            <div className="hidden lg:flex flex-col gap-6 mt-8">
              <div>
                <h3 className="font-serif text-xl text-[#F4F2EC] mb-2">
                  Your Digital Key
                </h3>
                <p className="font-sans text-sm text-[#C2B6A6] leading-relaxed">
                  Tap the card to simulate NFC unlock. Hold your device near the
                  door reader for contactless room access.
                </p>
              </div>
              <div className="h-[1px] w-full bg-white/10" />
              <div className="flex gap-8">
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1">
                    Room
                  </p>
                  <p className="font-serif text-2xl text-[#F4F2EC]">1234</p>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1">
                    Floor
                  </p>
                  <p className="font-serif text-2xl text-[#F4F2EC]">12th</p>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1">
                    Check-out
                  </p>
                  <p className="font-serif text-2xl text-[#F4F2EC]">Apr 18</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Background gradients */}
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-black/20 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
      </div>
    </PageTransition>
  );
}
