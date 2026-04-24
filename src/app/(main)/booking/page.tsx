"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Filter, Users, Calendar, ChevronDown, Check } from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";

const roomTypes = [
  {
    id: 1,
    name: "Deluxe Corner",
    desc: "Spacious corner room with sweeping views of the mountains.",
    size: "42 sqm",
    price: "₩420,000",
    priceNum: 420000,
    img: "/assets/room-deluxe.png",
  },
  {
    id: 2,
    name: "Courtyard Suite",
    desc: "Private terrace leading directly to our serene inner garden.",
    size: "65 sqm",
    price: "₩650,000",
    priceNum: 650000,
    img: "https://images.unsplash.com/photo-1765862835193-3c37388a409e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwaG90ZWwlMjBiZWRyb29tJTIwbHV4dXJ5JTIwbmV1dHJhbHxlbnwxfHx8fDE3NzUwMDI1MTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const guestOptions = [1, 2, 3, 4];
const dateOptions = [
  { label: "Apr 14 — 18", nights: 4 },
  { label: "Apr 14 — 16", nights: 2 },
  { label: "Apr 16 — 20", nights: 4 },
];

export default function BookingPage() {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [guests, setGuests] = useState(2);
  const [dateIdx, setDateIdx] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const pickerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!showDatePicker && !showGuestPicker) return;
    const onDocPointer = (e: PointerEvent) => {
      if (!pickerRef.current) return;
      if (!pickerRef.current.contains(e.target as Node)) {
        setShowDatePicker(false);
        setShowGuestPicker(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowDatePicker(false);
        setShowGuestPicker(false);
      }
    };
    document.addEventListener("pointerdown", onDocPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDocPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [showDatePicker, showGuestPicker]);

  useEffect(() => {
    if (!showConfirm) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowConfirm(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [showConfirm]);

  const handleSelectRoom = (id: number) => {
    setSelectedRoom(id);
    setShowConfirm(true);
  };

  const selectedRoomData = roomTypes.find((r) => r.id === selectedRoom);

  return (
    <PageTransition>
      <div className="min-h-full bg-[#F4F2EC] flex flex-col text-[#2C2622] pb-24 lg:pb-10 relative">
        <PageHeader
          title="Reserve"
          desktopTitle="Reserve a Room"
          bordered
          rightAction={
            <button
              type="button"
              aria-label="Filter rooms"
              className="p-2 -mr-2 text-[#685A4E] hover:text-[#2C2622] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
            >
              <Filter className="w-5 h-5" strokeWidth={1.5} />
            </button>
          }
        />

        <main className="flex-1 px-5 lg:px-10 xl:px-16 pt-6 flex flex-col gap-8 max-w-6xl">
          {/* Date and Guest Selector */}
          <section
            ref={pickerRef}
            className="bg-white rounded-[1.5rem] shadow-sm p-5 lg:p-6 border border-[#E5DCD1]/50 flex divide-x divide-[#E5DCD1] lg:max-w-lg"
          >
            {/* Date picker */}
            <div className="flex-1 pr-4 flex flex-col gap-1 relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={showDatePicker}
                onClick={() => {
                  setShowDatePicker(!showDatePicker);
                  setShowGuestPicker(false);
                }}
                className="text-left rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
              >
                <div className="flex items-center gap-2 text-[#C2B6A6]">
                  <Calendar className="w-4 h-4" strokeWidth={2} />
                  <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#685A4E]">
                    Dates
                  </span>
                  <ChevronDown className="w-3 h-3 text-[#C2B6A6] ml-auto" />
                </div>
                <p className="font-serif text-xl mt-1">
                  {dateOptions[dateIdx].label}
                </p>
              </button>
              <AnimatePresence>
                {showDatePicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    role="listbox"
                    className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg border border-[#E5DCD1] py-2 z-30 w-48"
                  >
                    {dateOptions.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setDateIdx(i);
                          setShowDatePicker(false);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#F4F2EC] flex items-center justify-between"
                      >
                        <span className="font-sans text-sm">{opt.label}</span>
                        {i === dateIdx && (
                          <Check className="w-4 h-4 text-[#1E3528]" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Guest picker */}
            <div className="pl-4 flex flex-col gap-1 relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={showGuestPicker}
                onClick={() => {
                  setShowGuestPicker(!showGuestPicker);
                  setShowDatePicker(false);
                }}
                className="text-left rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3528]"
              >
                <div className="flex items-center gap-2 text-[#C2B6A6]">
                  <Users className="w-4 h-4" strokeWidth={2} />
                  <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#685A4E]">
                    Guests
                  </span>
                  <ChevronDown className="w-3 h-3 text-[#C2B6A6] ml-auto" />
                </div>
                <p className="font-serif text-xl mt-1">
                  {guests} {guests === 1 ? "Adult" : "Adults"}
                </p>
              </button>
              <AnimatePresence>
                {showGuestPicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    role="listbox"
                    className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#E5DCD1] py-2 z-30 w-40"
                  >
                    {guestOptions.map((g) => (
                      <button
                        key={g}
                        onClick={() => {
                          setGuests(g);
                          setShowGuestPicker(false);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#F4F2EC] flex items-center justify-between"
                      >
                        <span className="font-sans text-sm">
                          {g} {g === 1 ? "Adult" : "Adults"}
                        </span>
                        {g === guests && (
                          <Check className="w-4 h-4 text-[#1E3528]" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Room List */}
          <section className="flex flex-col gap-6">
            <div className="flex justify-between items-end mb-2">
              <h2 className="font-serif text-2xl text-[#1E3528]">
                Available Rooms
              </h2>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#685A4E]">
                {roomTypes.length} Options
              </span>
            </div>

            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">
              <AnimatePresence>
                {roomTypes.map((room, index) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-[2rem] overflow-hidden shadow-sm flex flex-col border border-[#E5DCD1]/30"
                  >
                    <div className="h-56 lg:h-64 w-full relative">
                      <Image
                        src={room.img}
                        alt={room.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white px-3 py-1.5 rounded-full font-sans text-[10px] tracking-widest uppercase">
                        {room.size}
                      </div>
                    </div>

                    <div className="p-6 pb-7">
                      <h3 className="font-serif text-[1.75rem] leading-tight text-[#1E3528] mb-3">
                        {room.name}
                      </h3>
                      <p className="font-sans text-sm text-[#685A4E] leading-relaxed mb-6">
                        {room.desc}
                      </p>
                      <div className="flex justify-between items-center mt-auto">
                        <div>
                          <p className="font-sans text-[10px] tracking-widest uppercase text-[#C2B6A6] mb-1">
                            From
                          </p>
                          <p className="font-sans font-medium text-lg text-[#2C2622]">
                            {room.price}
                            <span className="text-xs text-[#685A4E] font-normal">
                              {" "}
                              / night
                            </span>
                          </p>
                        </div>
                        <button
                          onClick={() => handleSelectRoom(room.id)}
                          className="bg-[#1E3528] text-[#F4F2EC] px-6 py-3 rounded-full font-sans tracking-[0.15em] text-[10px] uppercase hover:bg-[#2A4A38] transition-colors active:scale-95"
                        >
                          Select Room
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>
        </main>

        {/* Confirmation overlay */}
        <AnimatePresence>
          {showConfirm && selectedRoomData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-end lg:items-center justify-center"
              onClick={() => setShowConfirm(false)}
            >
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#F4F2EC] rounded-t-[2rem] lg:rounded-[2rem] p-8 w-full max-w-md"
              >
                <div className="w-10 h-1 bg-[#E5DCD1] rounded-full mx-auto mb-6 lg:hidden" />
                <h3 className="font-serif text-2xl text-[#1E3528] mb-2">
                  Confirm Reservation
                </h3>
                <div className="h-[1px] bg-[#E5DCD1] my-4" />
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex justify-between">
                    <span className="font-sans text-sm text-[#685A4E]">
                      Room
                    </span>
                    <span className="font-sans text-sm font-medium">
                      {selectedRoomData.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-sans text-sm text-[#685A4E]">
                      Dates
                    </span>
                    <span className="font-sans text-sm font-medium">
                      {dateOptions[dateIdx].label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-sans text-sm text-[#685A4E]">
                      Guests
                    </span>
                    <span className="font-sans text-sm font-medium">
                      {guests} {guests === 1 ? "Adult" : "Adults"}
                    </span>
                  </div>
                  <div className="h-[1px] bg-[#E5DCD1]" />
                  <div className="flex justify-between">
                    <span className="font-sans text-sm text-[#685A4E]">
                      Total ({dateOptions[dateIdx].nights} nights)
                    </span>
                    <span className="font-serif text-xl text-[#1E3528]">
                      ₩
                      {(
                        (selectedRoomData.priceNum ?? 0) *
                        dateOptions[dateIdx].nights
                      ).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 py-3 rounded-full border border-[#E5DCD1] font-sans text-[10px] tracking-widest uppercase text-[#685A4E] hover:bg-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 py-3 rounded-full bg-[#1E3528] text-[#F4F2EC] font-sans text-[10px] tracking-widest uppercase hover:bg-[#2A4A38] transition-colors active:scale-95"
                  >
                    Confirm
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
