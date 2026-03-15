"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import { ArrowLeft, Mic, Plus, Send } from "lucide-react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
});

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const SUGGESTIONS = [
  "What can I ask you to do?",
  "Which suburbs match my budget and commute?",
  "What projects should I be concerned about right now?",
];

interface ChatInterfaceProps {
  onBack: () => void;
  initialMessage?: string;
}

function LandingChatComposer({
  showSuggestions,
  inputMessage,
  onInputChange,
  onSubmit,
  onSuggestionClick,
}: {
  showSuggestions: boolean;
  inputMessage: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  onSuggestionClick: (prompt: string) => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "0px";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`;
  }, [inputMessage]);

  return (
    <div>
      {showSuggestions ? (
        <div className="mb-5">
          <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gray-500">
            Suggestions on what to ask our AI
          </p>
          <div className="flex max-w-3xl flex-wrap gap-2">
            {SUGGESTIONS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => onSuggestionClick(prompt)}
                className="rounded-full border border-gray-200 bg-white/70 px-3 py-1.5 text-left text-[13px] leading-5 text-[#160211] shadow-[0_10px_30px_-28px_rgba(22,2,17,0.16)] backdrop-blur-sm transition hover:border-gray-300 hover:bg-white"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="space-y-0"
      >
        <div className="rounded-[26px] border border-[#d9d9d9] bg-white/95 px-4 py-2 shadow-[0_14px_40px_-26px_rgba(22,2,17,0.22)] backdrop-blur-xl">
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#160211] transition hover:bg-gray-100"
              aria-label="Upload file"
            >
              <Plus className="h-4.5 w-4.5" />
            </button>
            <div className="flex min-w-0 flex-1 items-center self-center">
              <textarea
                ref={textareaRef}
                id="chat-input"
                value={inputMessage}
                onChange={(event) => onInputChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    if (inputMessage.trim()) {
                      onSubmit();
                    }
                  }
                }}
                placeholder="Ask anything"
                rows={1}
                className="max-h-[120px] min-h-[24px] w-full resize-none bg-transparent py-0 text-[15px] leading-6 text-[#160211] placeholder:text-[#8d8d8d] focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#160211] transition hover:bg-gray-100"
                aria-label="Voice input"
              >
                <Mic className="h-4 w-4" />
              </button>
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#160211] text-white transition hover:bg-black disabled:bg-gray-300"
                aria-label="Send"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </form>
      <p className="mt-2 text-center text-xs text-[#7b7b7b]">
        ChatGPT can make mistakes. Check important info.
      </p>
    </div>
  );
}

export function ChatInterface({ onBack, initialMessage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isAtBottom, setIsAtBottom] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const hasBootstrappedInitialMessage = useRef(false);
  const shouldAutoScrollRef = useRef(true);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    const bottomSentinel = bottomSentinelRef.current;
    if (!scrollContainer || !bottomSentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const atBottom = entry.isIntersecting;
        setIsAtBottom(atBottom);
        shouldAutoScrollRef.current = atBottom;
      },
      {
        root: scrollContainer,
        threshold: 1,
      },
    );

    observer.observe(bottomSentinel);

    return () => observer.disconnect();
  }, [messages]);

  useLayoutEffect(() => {
    if (!shouldAutoScrollRef.current) return;

    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    requestAnimationFrame(() => {
      scrollContainer.scrollTo({
        top: scrollContainer.scrollHeight,
        behavior: "smooth",
      });
    });
  }, [messages]);

  useEffect(() => {
    if (!initialMessage || hasBootstrappedInitialMessage.current) {
      return;
    }

    hasBootstrappedInitialMessage.current = true;
    handleSendMessage(initialMessage);
  }, [initialMessage]);

  const handleSendMessage = (text?: string) => {
    const messageText = (text ?? inputMessage).trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      role: "user",
      content: messageText,
      timestamp: new Date().toISOString(),
    };

    shouldAutoScrollRef.current = true;
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    window.setTimeout(() => {
      const assistantMessage: Message = {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        content:
          "I can help compare suburbs, shape a shortlist, and highlight tradeoffs around budget, commute, schools, and lifestyle. Tell me your price range and preferred location to start.",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    }, 700);
  };

  const isEmptyState = messages.length === 0;
  const showSuggestions = isEmptyState || isAtBottom;

  return (
    <div
      className={`${dmSans.className} min-h-screen bg-gradient-to-b from-blue-50 via-white to-emerald-50 px-4 py-4 text-[#160211] md:px-6 md:py-6`}
    >
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[1280px] flex-col md:min-h-[832px]">
        <div className="flex items-center justify-between px-5 py-5 md:px-7">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-[#160211]/10 bg-white px-4 py-2 text-sm text-[#160211] transition hover:border-[#160211]/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <div className="text-xs uppercase tracking-[0.3em] text-[#160211]/45">
            Brick AI Chat
          </div>
        </div>

        <div className="relative flex flex-1 flex-col overflow-hidden px-5 pb-5 md:px-7 md:pb-7">
          <div className="pointer-events-none absolute bottom-10 left-1/2 h-[414px] w-[414px] -translate-x-[65%] rounded-full bg-[#b9b9b9]/55 blur-[250px]" />
          <div className="pointer-events-none absolute bottom-28 left-1/2 h-[280px] w-[280px] translate-x-[28%] rounded-full bg-[#aaaaaa]/50 blur-[150px]" />

          {isEmptyState ? (
            <div className="relative flex flex-1 flex-col items-center justify-center">
              <div className="flex w-full max-w-[409px] flex-col items-center gap-12 text-center">
                <Image
                  src="/brickAI_logo_mark_transparent.png"
                  alt="Brick AI mark"
                  width={36}
                  height={38}
                  className="h-[37.83px] w-auto"
                />
                <h1 className="text-2xl font-normal leading-[31px] text-[#160211]">
                  Help Australians find the right home
                </h1>
              </div>
            </div>
          ) : (
            <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col pb-[240px] md:pb-[260px]">
              <div className="mb-6 inline-flex items-center self-center rounded-full border border-gray-200 bg-white/60 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-gray-600 backdrop-blur-sm">
                Australian Property Intelligence
              </div>
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-2 py-2 md:px-0"
              >
                <div className="flex flex-col gap-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl border px-4 py-3 text-sm leading-6 sm:text-base ${
                          message.role === "user"
                            ? "border-gray-900 bg-gray-900 text-white"
                            : "border-gray-200 bg-gray-50 text-[#160211]"
                        }`}
                      >
                        {message.content}
                      </div>
                    </div>
                  ))}
                  <div ref={bottomSentinelRef} className="h-px w-full" />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-4 md:px-6 md:pb-6">
        <div className="pointer-events-auto w-full max-w-3xl">
          <LandingChatComposer
            showSuggestions={showSuggestions}
            inputMessage={inputMessage}
            onInputChange={setInputMessage}
            onSubmit={() => handleSendMessage()}
            onSuggestionClick={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
}
