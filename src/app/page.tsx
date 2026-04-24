"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { readGuest, writeGuest } from "@/lib/guest";

export default function WelcomePage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (readGuest()) {
      router.replace("/home");
      return;
    }
    setHydrated(true);
  }, [router]);

  const canSubmit = firstName.trim().length > 0 && lastName.trim().length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    writeGuest({ firstName: firstName.trim(), lastName: lastName.trim() });
    router.push("/home");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center justify-center min-h-screen bg-[#F4F2EC] relative overflow-hidden"
    >
      {/* Background imagery */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/assets/lobby.png"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover mix-blend-multiply brightness-95"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F4F2EC] via-[#F4F2EC]/60 to-[#F4F2EC]" />
      </motion.div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        className="w-full flex flex-col items-center relative z-10 px-12 mt-4"
      >
        <Image
          src="/assets/logo.png"
          alt="ANEUK Logo"
          width={220}
          height={120}
          className="w-full max-w-[200px] lg:max-w-[260px] h-auto mix-blend-multiply opacity-95"
          draggable={false}
          priority
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="font-sans text-[10px] lg:text-[11px] tracking-[0.3em] uppercase text-[#685A4E]/80 font-medium mt-5"
        >
          Hotel &amp; Spa — Seochon, Seoul
        </motion.p>
      </motion.div>

      {/* Login form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: hydrated ? 1 : 0, y: hydrated ? 0 : 12 }}
        transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-sm px-8 mt-12 lg:mt-16 flex flex-col gap-4"
      >
        <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#685A4E]/80 text-center mb-2">
          Welcome — please introduce yourself
        </p>

        <label className="flex flex-col gap-1.5">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#685A4E]">
            First name
          </span>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            autoComplete="given-name"
            autoCapitalize="words"
            required
            className="bg-transparent border-b border-[#685A4E]/40 focus-visible:border-[#1E3528] outline-none font-serif text-xl text-[#2C2622] py-2 transition-colors placeholder:text-[#685A4E]/40"
            placeholder="Your first name"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#685A4E]">
            Last name
          </span>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            autoComplete="family-name"
            autoCapitalize="words"
            required
            className="bg-transparent border-b border-[#685A4E]/40 focus-visible:border-[#1E3528] outline-none font-serif text-xl text-[#2C2622] py-2 transition-colors placeholder:text-[#685A4E]/40"
            placeholder="Your last name"
          />
        </label>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-6 self-center flex items-center gap-3 text-[#1E3528] border-b border-[#1E3528] pb-1 hover:text-[#2C2622] hover:border-[#2C2622] disabled:text-[#685A4E]/50 disabled:border-[#685A4E]/30 disabled:cursor-not-allowed transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3528]"
        >
          <span className="font-sans text-[11px] uppercase tracking-[0.28em] font-semibold">
            Enter
          </span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </motion.form>
    </motion.div>
  );
}
