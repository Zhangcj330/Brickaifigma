"use client";

import { useRouter } from "next/navigation";
import { DesignSystem } from "@/src/components/DesignSystem";

export default function DesignRoutePage() {
  const router = useRouter();

  return <DesignSystem onBack={() => router.push("/")} />;
}
