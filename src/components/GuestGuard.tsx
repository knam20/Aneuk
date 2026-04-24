"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { readGuest } from "@/lib/guest";

export function GuestGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!readGuest()) {
      router.replace("/");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) return null;
  return <>{children}</>;
}
