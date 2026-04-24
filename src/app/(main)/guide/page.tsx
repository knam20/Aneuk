"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Map, Coffee, Utensils, Sunrise, MapPin } from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import clsx from "clsx";

const categories = [
  { id: "all", label: "All", icon: Map },
  { id: "coffee", label: "Coffee", icon: Coffee },
  { id: "dining", label: "Dining", icon: Utensils },
  { id: "culture", label: "Culture", icon: Sunrise },
];

const spots = [
  {
    id: 1,
    title: "Seochon Hanok Village",
    category: "culture",
    desc: "Wander through the quiet, historic alleys lined with traditional houses.",
    img: "https://images.unsplash.com/photo-1710388766254-3617fabb11cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBoYW5vayUyMHZpbGxhZ2UlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzc1MDAyNDE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "5 min walk",
  },
  {
    id: 2,
    title: "Onhwa Cafe",
    category: "coffee",
    desc: "Minimalist interior serving single-origin drip coffee and delicate pastries.",
    img: "https://images.unsplash.com/photo-1604699899817-810bec6447b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY29mZmVlJTIwY3VwJTIwbGlnaHQlMjBuZXV0cmFsfGVufDF8fHx8MTc3NTAwMjQxNnww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "8 min walk",
  },
  {
    id: 3,
    title: "Mingles",
    category: "dining",
    desc: "Contemporary Korean fine dining blending traditional and modern techniques.",
    img: "https://images.unsplash.com/photo-1769558688746-7ac36d8ce999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBmaW5lJTIwZGluaW5nJTIwcGxhdGVkfGVufDF8fHx8MTc3NTAwMjQxNnww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "15 min walk",
  },
  {
    id: 4,
    title: "ANEUK Wellness",
    category: "culture",
    desc: "Our in-house holistic spa featuring locally sourced botanicals.",
    img: "https://images.unsplash.com/photo-1730367019975-4ad8d9e14ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcGElMjBjYWxtJTIwZ3JlZW58ZW58MXx8fHwxNzc1MDAyNDE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "On-site",
  },
];

export default function GuidePage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSpots = spots.filter(
    (spot) => activeTab === "all" || spot.category === activeTab
  );

  return (
    <PageTransition>
      <div className="min-h-full bg-[#F4F2EC] flex flex-col text-[#2C2622] pb-24 lg:pb-10 relative">
        <PageHeader
          title="Neighborhood"
          bordered
          rightAction={
            <button
              type="button"
              aria-label="Open map view"
              className="p-2 -mr-2 text-[#685A4E] hover:text-[#2C2622] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
            >
              <MapPin className="w-5 h-5" strokeWidth={1.5} />
            </button>
          }
        />

        <main className="flex-1 px-5 lg:px-10 xl:px-16 pt-8 lg:pt-6 flex flex-col gap-8 max-w-6xl">
          {/* Title */}
          <div>
            <h2 className="font-serif text-[2.5rem] lg:text-[3rem] leading-[1.1] text-[#2C2622] mb-3">
              Discover <br className="lg:hidden" /> Seochon.
            </h2>
            <p className="font-sans text-sm lg:text-base text-[#685A4E] leading-relaxed max-w-md">
              A quiet sanctuary where tradition meets subtle modern luxury.
            </p>
          </div>

          {/* Categories */}
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-5 px-5 lg:mx-0 lg:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={clsx(
                  "flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-colors",
                  activeTab === cat.id
                    ? "bg-[#1E3528] text-[#F4F2EC]"
                    : "bg-white text-[#685A4E] border border-[#E5DCD1] hover:border-[#C2B6A6]"
                )}
              >
                <cat.icon className="w-3.5 h-3.5" strokeWidth={2} />
                <span className="font-sans text-[10px] tracking-widest uppercase font-semibold">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Spots Grid - 1 col mobile, 2 col tablet, 3 col desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredSpots.map((spot, index) => (
                <motion.div
                  key={spot.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-[#E5DCD1]/30 cursor-pointer group"
                >
                  <div className="h-48 lg:h-52 w-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 z-10 transition-colors group-hover:bg-transparent" />
                    <Image
                      src={spot.img}
                      alt={spot.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5">
                      <MapPin
                        className="w-3 h-3 text-[#1E3528]"
                        strokeWidth={2}
                      />
                      <span className="font-sans text-[9px] tracking-widest uppercase font-semibold text-[#1E3528]">
                        {spot.distance}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-[1.5rem] leading-tight text-[#1E3528] mb-2">
                      {spot.title}
                    </h3>
                    <p className="font-sans text-[13px] text-[#685A4E] leading-relaxed line-clamp-2">
                      {spot.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
