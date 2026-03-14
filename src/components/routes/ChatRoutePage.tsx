"use client";

import { useRouter } from "next/navigation";
import { ChatInterface } from "@/src/components/ChatInterface";

interface ChatRoutePageProps {
  initialMessage?: string;
}

export function ChatRoutePage({ initialMessage }: ChatRoutePageProps) {
  const router = useRouter();

  return (
    <ChatInterface
      onBack={() => router.push("/")}
      initialMessage={initialMessage}
    />
  );
}
