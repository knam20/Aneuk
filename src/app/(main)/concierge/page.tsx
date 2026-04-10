"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import clsx from "clsx";

const questions = [
  {
    id: "pillow",
    label: "How would you describe your ideal rest?",
    options: [
      { id: "firm", label: "Supportive & Firm" },
      { id: "soft", label: "Cloud-like Softness" },
      { id: "memory", label: "Contoured Memory Foam" },
    ],
  },
  {
    id: "morning",
    label: "What begins your perfect morning?",
    options: [
      { id: "matcha", label: "Ceremonial Matcha" },
      { id: "espresso", label: "Strong Espresso" },
      { id: "tea", label: "Local Herbal Tea" },
      { id: "nothing", label: "Just Quiet" },
    ],
  },
  {
    id: "scent",
    label: "Which scent grounds you?",
    options: [
      { id: "cedar", label: "Warm Cedarwood" },
      { id: "citrus", label: "Bright Yuzu" },
      { id: "floral", label: "Subtle Jasmine" },
    ],
  },
];

export default function ConciergePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);

  const handleSelect = (questionId: string, optionId: string) => {
    setSelections((prev) => ({ ...prev, [questionId]: optionId }));
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setIsComplete(true);
      }
    }, 400);
  };

  const currentQ = questions[currentStep];

  return (
    <PageTransition>
      <div className="min-h-full bg-[#1E3528] flex flex-col text-[#F4F2EC] relative pb-24 lg:pb-10">
        <PageHeader
          title="Concierge"
          variant="dark"
          rightAction={
            <div className="flex items-center gap-2 text-[#C2B6A6]">
              <Sparkles className="w-3.5 h-3.5 lg:hidden" strokeWidth={2} />
            </div>
          }
        />

        <main className="flex-1 px-8 lg:px-16 pt-10 lg:pt-6 flex flex-col justify-center max-w-2xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col gap-12"
              >
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-4">
                    Step {currentStep + 1} of {questions.length}
                  </p>
                  <h2 className="font-serif text-[2.25rem] lg:text-[3rem] leading-tight text-[#F4F2EC]">
                    {currentQ.label}
                  </h2>
                </div>

                <div className="flex flex-col lg:flex-row lg:flex-wrap gap-3">
                  {currentQ.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleSelect(currentQ.id, option.id)}
                      className={clsx(
                        "text-left p-5 rounded-2xl border transition-all duration-300 flex justify-between items-center group lg:flex-1 lg:min-w-[200px]",
                        selections[currentQ.id] === option.id
                          ? "bg-[#F4F2EC] text-[#1E3528] border-[#F4F2EC]"
                          : "bg-transparent text-[#E5DCD1] border-[#685A4E] hover:border-[#C2B6A6]"
                      )}
                    >
                      <span className="font-sans text-[13px] tracking-wider uppercase font-medium">
                        {option.label}
                      </span>
                      <div
                        className={clsx(
                          "w-5 h-5 rounded-full flex items-center justify-center transition-opacity",
                          selections[currentQ.id] === option.id
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      >
                        <Check
                          className="w-3.5 h-3.5 text-[#1E3528]"
                          strokeWidth={3}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center text-center gap-8"
              >
                <div className="w-20 h-20 rounded-full border border-[#C2B6A6] flex items-center justify-center mb-4">
                  <Sparkles
                    className="w-8 h-8 text-[#C2B6A6]"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h2 className="font-serif text-[2.5rem] lg:text-[3rem] leading-tight text-[#F4F2EC] mb-4">
                    Preferences noted.
                  </h2>
                  <p className="font-sans text-sm lg:text-base text-[#C2B6A6] leading-relaxed max-w-[320px] mx-auto">
                    Your room will be prepared to match your exact requests. We
                    look forward to welcoming you.
                  </p>
                </div>

                <button
                  onClick={() => router.push("/stay")}
                  className="mt-8 flex items-center gap-3 text-[#F4F2EC] border-b border-[#F4F2EC] pb-1 hover:text-[#C2B6A6] hover:border-[#C2B6A6] transition-colors"
                >
                  <span className="font-sans text-[11px] uppercase tracking-widest font-semibold">
                    View Your Stay
                  </span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Progress indicator */}
        {!isComplete && (
          <div className="absolute bottom-32 lg:bottom-10 left-8 right-8 lg:left-1/2 lg:-translate-x-1/2 lg:max-w-md flex gap-2">
            {questions.map((_, i) => (
              <div
                key={i}
                className={clsx(
                  "h-0.5 flex-1 transition-colors duration-500",
                  i <= currentStep ? "bg-[#C2B6A6]" : "bg-[#685A4E]"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
