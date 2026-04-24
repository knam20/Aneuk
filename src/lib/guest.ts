"use client";

import { useEffect, useState } from "react";

export type Guest = {
  firstName: string;
  lastName: string;
};

const STORAGE_KEY = "aneuk.guest";

export function readGuest(): Guest | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Guest>;
    if (!parsed.firstName || !parsed.lastName) return null;
    return { firstName: parsed.firstName, lastName: parsed.lastName };
  } catch {
    return null;
  }
}

export function writeGuest(guest: Guest) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guest));
}

export function clearGuest() {
  window.localStorage.removeItem(STORAGE_KEY);
}

export function initialsOf(guest: Guest | null): string {
  if (!guest) return "";
  const first = guest.firstName.trim().charAt(0).toUpperCase();
  const last = guest.lastName.trim().charAt(0).toUpperCase();
  return `${first}${last}`;
}

export function fullNameOf(guest: Guest | null): string {
  if (!guest) return "";
  return `${guest.firstName} ${guest.lastName}`.trim();
}

export function useGuest(): { guest: Guest | null; hydrated: boolean } {
  const [guest, setGuest] = useState<Guest | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setGuest(readGuest());
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setGuest(readGuest());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return { guest, hydrated };
}
