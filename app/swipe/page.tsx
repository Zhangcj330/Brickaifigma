"use client";

import { useRouter } from "next/navigation";
import { SwipeablePropertyCards } from "@/src/components/SwipeablePropertyCards";

export default function SwipeRoutePage() {
  const router = useRouter();

  return <SwipeablePropertyCards onBack={() => router.push("/")} />;
}
