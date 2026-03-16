"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import { ArrowLeft, Mic, Plus, Send } from "lucide-react";
import { ChatSuggestions } from "./ChatSuggestions";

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

interface ChatInterfaceProps {
  onBack: () => void;
  initialMessage?: string;
}

function LandingChatComposer({
  inputMessage,
  onInputChange,
  onSubmit,
}: {
  inputMessage: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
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
  const [composerHeight, setComposerHeight] = useState(220);
  const scrollRef = useRef<HTMLDivElement>(null);
  const composerShellRef = useRef<HTMLDivElement>(null);
  const hasBootstrappedInitialMessage = useRef(false);
  const previousComposerHeightRef = useRef(220);
  const shouldAutoScrollRef = useRef(true);
  const isEmptyState = messages.length === 0;
  const hasDraftMessage = inputMessage.trim().length > 0;
  const showSuggestions = !hasDraftMessage && (isEmptyState || isAtBottom);
  const composerOffset = composerHeight + 24;

  const syncBottomState = () => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return true;

    const distanceFromBottom =
      scrollContainer.scrollHeight -
      scrollContainer.clientHeight -
      scrollContainer.scrollTop;
    const atBottom = distanceFromBottom <= 4;

    setIsAtBottom(atBottom);
    shouldAutoScrollRef.current = atBottom;

    return atBottom;
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      syncBottomState();
    };

    syncBottomState();
    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, [messages.length]);

  useEffect(() => {
    const composerShell = composerShellRef.current;
    if (!composerShell) return;

    const updateComposerHeight = () => {
      setComposerHeight(composerShell.getBoundingClientRect().height);
    };

    updateComposerHeight();

    const observer = new ResizeObserver(() => {
      updateComposerHeight();
    });

    observer.observe(composerShell);

    return () => observer.disconnect();
  }, [messages.length, inputMessage, isAtBottom]);

  useLayoutEffect(() => {
    const scrollContainer = scrollRef.current;
    const previousComposerHeight = previousComposerHeightRef.current;
    const composerHeightDelta = composerHeight - previousComposerHeight;

    if (scrollContainer && messages.length > 0 && showSuggestions && composerHeightDelta > 0) {
      scrollContainer.scrollTop += composerHeightDelta;
    }

    previousComposerHeightRef.current = composerHeight;
  }, [composerHeight, messages.length, showSuggestions]);

  useLayoutEffect(() => {
    if (!shouldAutoScrollRef.current) return;

    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    requestAnimationFrame(() => {
      const targetTop = Math.max(
        0,
        scrollContainer.scrollHeight - scrollContainer.clientHeight,
      );

      scrollContainer.scrollTop = targetTop;

      requestAnimationFrame(() => {
        scrollContainer.scrollTop = targetTop;
      });
      syncBottomState();
    });
  }, [messages.length]);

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

  return (
    <div
      className={`${dmSans.className} h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-white to-emerald-50 text-[#160211]`}
    >
      <div className="mx-auto flex h-full w-full flex-col overflow-hidden">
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

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden px-5 pb-5 md:px-7 md:pb-7">
          <div className="pointer-events-none absolute bottom-10 left-1/2 h-[414px] w-[414px] -translate-x-[65%] rounded-full bg-[#b9b9b9]/55 blur-[250px]" />
          <div className="pointer-events-none absolute bottom-28 left-1/2 h-[280px] w-[280px] translate-x-[28%] rounded-full bg-[#aaaaaa]/50 blur-[150px]" />

          {isEmptyState ? (
            <div
              className="relative flex min-h-0 flex-1 flex-col items-center justify-center transition-[padding-bottom] duration-200 ease-out"
              style={{ paddingBottom: `${composerOffset}px` }}
            >
              <div className="flex w-full max-w-[460px] flex-col items-center gap-5 text-center">
                <Image
                  src="/brickAI_logo_mark_transparent.png"
                  alt="Brick AI mark"
                  width={72}
                  height={76}
                  className="h-[75.66px] w-auto"
                />
                <h1 className="text-2xl font-normal leading-[31px] text-[#160211]/70">
                  Help Australians find the right home
                </h1>
              </div>
            </div>
          ) : (
            <div
              className="relative flex min-h-0 flex-1 flex-col transition-[padding-bottom] duration-200 ease-out"
              style={{ paddingBottom: `${composerOffset}px` }}
            >
              <div
                ref={scrollRef}
                className="min-h-0 flex-1 overflow-y-auto pr-2 md:pr-3"
              >
                <div className="mx-auto flex w-full max-w-3xl flex-col">
                  <div className="mb-6 inline-flex items-center self-center rounded-full border border-gray-200 bg-white/60 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-gray-600 backdrop-blur-sm">
                    Australian Property Intelligence
                  </div>
                  <div
                    className="flex flex-col gap-4 px-2 py-2 md:px-0"
                  >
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
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-4 md:px-6 md:pb-6">
        <div
          ref={composerShellRef}
          className="pointer-events-auto w-full max-w-3xl"
        >
          <ChatSuggestions
            isOpen={showSuggestions}
            onSuggestionClick={handleSendMessage}
          />
          <LandingChatComposer
            inputMessage={inputMessage}
            onInputChange={setInputMessage}
            onSubmit={() => handleSendMessage()}
          />
        </div>
      </div>
    </div>
  );
}
