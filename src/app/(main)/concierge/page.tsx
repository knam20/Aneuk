"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Check, ArrowRight, RotateCcw } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import clsx from "clsx";

type ScentKey =
  | "quiet-arrival"
  | "morning-light"
  | "soft-evening"
  | "still-room"
  | "warm-linen";

type Option = { id: string; label: string; scent: ScentKey };
type Question = { id: string; label: string; options: Option[] };

const questions: Question[] = [
  {
    id: "purpose",
    label: "What is the purpose of your trip?",
    options: [
      { id: "solo", label: "Solo rest getaway", scent: "still-room" },
      { id: "family", label: "Family trip", scent: "warm-linen" },
      { id: "romantic", label: "Romantic trip", scent: "soft-evening" },
      { id: "friends", label: "Trip with friends", scent: "morning-light" },
      { id: "business", label: "Business / work trip", scent: "quiet-arrival" },
    ],
  },
  {
    id: "need",
    label: "What do you need most right now?",
    options: [
      { id: "rest", label: "Deep rest", scent: "warm-linen" },
      { id: "reset", label: "A mood reset", scent: "morning-light" },
      { id: "focus", label: "Clear focus", scent: "still-room" },
      { id: "energy", label: "Energy and uplift", scent: "morning-light" },
      { id: "comfort", label: "Warm comfort", scent: "warm-linen" },
    ],
  },
  {
    id: "atmosphere",
    label: "What atmosphere would you like when you enter your room?",
    options: [
      { id: "quiet", label: "Quiet and calm", scent: "still-room" },
      { id: "fresh", label: "Fresh and clean", scent: "morning-light" },
      { id: "bright", label: "Bright and lively", scent: "quiet-arrival" },
      { id: "cozy", label: "Soft and cozy", scent: "warm-linen" },
      { id: "ordered", label: "Balanced and orderly", scent: "still-room" },
    ],
  },
  {
    id: "activity",
    label: "What will you most likely do in your room?",
    options: [
      { id: "sleep", label: "Rest before sleep", scent: "warm-linen" },
      {
        id: "bath",
        label: "Relax after a shower or bath",
        scent: "quiet-arrival",
      },
      { id: "read", label: "Read or reflect", scent: "still-room" },
      {
        id: "work",
        label: "Work or prepare for a schedule",
        scent: "morning-light",
      },
      {
        id: "talk",
        label: "Talk, unwind, or enjoy the mood with someone",
        scent: "soft-evening",
      },
    ],
  },
  {
    id: "scent",
    label: "What matters most when scent fills the room?",
    options: [
      { id: "soft", label: "Soft and subtle", scent: "quiet-arrival" },
      { id: "airy", label: "Airy and refreshing", scent: "morning-light" },
      { id: "lift", label: "Mood-lifting", scent: "soft-evening" },
      { id: "warm", label: "Warm and enveloping", scent: "warm-linen" },
      { id: "clear", label: "Clear and grounding", scent: "still-room" },
    ],
  },
];

const scentProfiles: Record<
  ScentKey,
  { name: string; notes: string; mood: string; bestFor: string }
> = {
  "quiet-arrival": {
    name: "Quiet Arrival",
    notes: "soft citrus, cedarwood, clean air",
    mood: "settling in, exhaling, arrival calm",
    bestFor: "easing tension after travel — the exhale of walking in.",
  },
  "morning-light": {
    name: "Morning Light",
    notes: "fresh bergamot, pale woods, soft linen",
    mood: "bright, fresh, gentle reset",
    bestFor: "a mood reset — a clear, airy start.",
  },
  "soft-evening": {
    name: "Soft Evening",
    notes: "warm amber, quiet musk, smooth wood",
    mood: "slowing down, warm softness",
    bestFor: "unhurried evenings — sensual, soft, slow.",
  },
  "still-room": {
    name: "Still Room",
    notes: "muted herbal notes, dry wood, soft cotton",
    mood: "calm, clean, grounding",
    bestFor: "focus and reflection — quiet, balanced, clear.",
  },
  "warm-linen": {
    name: "Warm Linen",
    notes: "fresh fabric, soft powder, light cedar",
    mood: "warmth, comfort, rest",
    bestFor: "deep comfort — soft, home-like warmth.",
  },
};

const STORAGE_KEY = "aneuk.concierge";

function recommendScent(selections: Record<string, Option>): ScentKey {
  const counts: Record<ScentKey, number> = {
    "quiet-arrival": 0,
    "morning-light": 0,
    "soft-evening": 0,
    "still-room": 0,
    "warm-linen": 0,
  };
  for (const q of questions) {
    const sel = selections[q.id];
    if (sel) counts[sel.scent] += 1;
  }

  let winner: ScentKey = "quiet-arrival";
  let winnerCount = -1;
  for (const q of questions) {
    const sel = selections[q.id];
    if (!sel) continue;
    const c = counts[sel.scent];
    if (c > winnerCount) {
      winner = sel.scent;
      winnerCount = c;
    }
  }
  return winner;
}

export default function ConciergePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, Option>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          selections: Record<string, Option>;
          complete: boolean;
        };
        if (parsed?.selections && parsed.complete) {
          setSelections(parsed.selections);
          setIsComplete(true);
        }
      }
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  const handleSelect = (question: Question, option: Option) => {
    const next = { ...selections, [question.id]: option };
    setSelections(next);
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setIsComplete(true);
        try {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ selections: next, complete: true })
          );
        } catch {
          // ignore storage failures (quota, private mode)
        }
      }
    }, 400);
  };

  const handleRetake = () => {
    setSelections({});
    setCurrentStep(0);
    setIsComplete(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
  };

  const currentQ = questions[currentStep];
  const selectedOptionId = selections[currentQ?.id]?.id;
  const recommendation = isComplete ? recommendScent(selections) : null;
  const profile = recommendation ? scentProfiles[recommendation] : null;

  return (
    <PageTransition>
      <div className="min-h-full bg-[#F4F2EC] flex flex-col text-[#2C2622] relative pb-24 lg:pb-10">
        <PageHeader
          title="Concierge"
          bordered
          rightAction={
            <div
              className="flex items-center gap-2 text-[#685A4E]"
              aria-hidden
            >
              <Sparkles className="w-3.5 h-3.5 lg:hidden" strokeWidth={2} />
            </div>
          }
        />

        <main className="flex-1 px-8 lg:px-14 pt-6 lg:pt-8 flex flex-col w-full max-w-5xl mx-auto">
          {hydrated && !isComplete && (
            <div
              className="flex gap-2 mb-10"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={questions.length}
              aria-valuenow={currentStep + 1}
              aria-label={`Question ${currentStep + 1} of ${questions.length}`}
            >
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={clsx(
                    "h-0.5 flex-1 rounded-full transition-colors duration-500",
                    i <= currentStep ? "bg-[#1E3528]" : "bg-[#E5DCD1]"
                  )}
                />
              ))}
            </div>
          )}

          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!hydrated ? (
                <motion.div key="loading" className="min-h-[320px]" />
              ) : !isComplete ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col gap-10 lg:grid lg:gap-14 lg:items-start lg:[grid-template-columns:1fr_22rem]"
                >
                  <div className="lg:pt-2">
                    <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-4">
                      Step {currentStep + 1} of {questions.length}
                    </p>
                    <h2 className="font-serif text-[2rem] lg:text-[2.5rem] leading-[1.1] text-[#1E3528]">
                      {currentQ.label}
                    </h2>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label={currentQ.label}
                    className="flex flex-col gap-3"
                  >
                    {currentQ.options.map((option) => {
                      const selected = selectedOptionId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => handleSelect(currentQ, option)}
                          className={clsx(
                            "text-left p-5 rounded-2xl border transition-all duration-300 flex justify-between items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]",
                            selected
                              ? "bg-[#1E3528] text-[#F4F2EC] border-[#1E3528]"
                              : "bg-white text-[#2C2622] border-[#E5DCD1] hover:border-[#C2B6A6]"
                          )}
                        >
                          <span className="font-sans text-[13px] tracking-wider uppercase font-medium leading-snug">
                            {option.label}
                          </span>
                          <span
                            className={clsx(
                              "w-5 h-5 rounded-full flex items-center justify-center transition-opacity shrink-0",
                              selected ? "opacity-100" : "opacity-0"
                            )}
                            aria-hidden
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#F4F2EC]"
                              strokeWidth={3}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="flex flex-col gap-10 lg:grid lg:gap-14 lg:items-start lg:[grid-template-columns:1fr_22rem]"
                >
                  {/* Left: orb + profile name */}
                  <div className="flex flex-col items-start gap-5">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#E5DCD1] flex items-center justify-center shadow-sm">
                      <Sparkles
                        className="w-7 h-7 text-[#1E3528]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C2B6A6] mb-3">
                        Your scent profile
                      </p>
                      <h2 className="font-serif text-[2.5rem] lg:text-[3.25rem] leading-[1.05] text-[#1E3528] mb-3">
                        {profile?.name}
                      </h2>
                      <p className="font-sans italic text-sm lg:text-base text-[#685A4E] max-w-md">
                        {profile?.notes}
                      </p>
                    </div>
                  </div>

                  {/* Right: mood, best for, actions */}
                  <div className="flex flex-col gap-6">
                    <div>
                      <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C2B6A6] mb-1.5">
                        Core Mood
                      </p>
                      <p className="font-sans text-sm text-[#2C2622] leading-relaxed">
                        {profile?.mood}
                      </p>
                    </div>
                    <div className="h-[1px] w-full bg-[#E5DCD1]" />
                    <div>
                      <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C2B6A6] mb-1.5">
                        Best for
                      </p>
                      <p className="font-sans text-sm text-[#2C2622] leading-relaxed">
                        {profile?.bestFor}
                      </p>
                    </div>
                    <div className="h-[1px] w-full bg-[#E5DCD1]" />
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                      <button
                        type="button"
                        onClick={() => router.push("/stay")}
                        className="flex items-center gap-3 text-[#1E3528] border-b border-[#1E3528] pb-1 hover:text-[#685A4E] hover:border-[#685A4E] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3528]"
                      >
                        <span className="font-sans text-[11px] uppercase tracking-widest font-semibold">
                          View Your Stay
                        </span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={handleRetake}
                        className="flex items-center gap-2 text-[#685A4E] hover:text-[#1E3528] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3528]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span className="font-sans text-[11px] uppercase tracking-widest">
                          Retake
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
