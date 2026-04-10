"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import Image from "next/image";

export default function WelcomePage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/home");
    }, 3500);
    return () => clearTimeout(timer);
  }, [router]);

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
          src="https://images.unsplash.com/photo-1521194263619-39ecc5b55c61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc29mdCUyMHNoYWRvdyUyMHdhcm0lMjBuZXV0cmFsJTIwc3RvbmV8ZW58MXx8fHwxNzc1MDAyODQwfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Warm neutral background"
          fill
          className="object-cover mix-blend-multiply brightness-95"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F4F2EC] via-[#F4F2EC]/60 to-[#F4F2EC]" />
      </motion.div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
        className="w-full flex flex-col items-center relative z-10 px-12"
      >
        <Image
          src="/assets/logo.png"
          alt="ANEUK Logo"
          width={220}
          height={120}
          className="w-full max-w-[220px] lg:max-w-[300px] h-auto mix-blend-multiply opacity-95"
          draggable={false}
          priority
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="hidden lg:block font-sans text-[11px] tracking-[0.3em] uppercase text-[#685A4E]/80 font-medium mt-6"
        >
          Hotel &amp; Spa — Seochon, Seoul
        </motion.p>
      </motion.div>

      {/* Loading indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
        className="absolute bottom-16 lg:bottom-20 flex flex-col items-center gap-3 z-10"
      >
        <div className="w-[1px] h-8 bg-[#C2B6A6]/60 animate-pulse" />
        <p className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#685A4E]/80 font-medium">
          Loading
        </p>
      </motion.div>
    </motion.div>
  );
}
