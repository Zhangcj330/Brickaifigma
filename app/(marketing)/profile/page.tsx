"use client";

import { useRouter } from "next/navigation";
import { ProfilePage } from "@/src/components/ProfilePage";

export default function ProfileRoutePage() {
  const router = useRouter();

  return <ProfilePage onBack={() => router.push("/")} />;
}
