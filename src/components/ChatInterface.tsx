"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import { FileText, Mic, Plus, Send, Sparkles } from "lucide-react";
import { ChatSuggestions } from "./ChatSuggestions";
import { AppNavigator } from "./AppNavigator";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
});

type MessageKind = "text" | "context-missing";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  kind: MessageKind;
  title?: string;
  actions?: string[];
}

interface ChatInterfaceProps {
  initialMessage?: string;
}

const WORKSPACE_LENSES = [
  "Suburb profile",
  "Report explanation",
  "Contract concerns",
  "Next-step guidance",
] as const;

function WorkspaceLensRail({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div
        className={`flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          compact ? "justify-start" : "sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
        }`}
      >
        <div className="shrink-0 rounded-full border border-gray-200 bg-white/70 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-gray-600 backdrop-blur-sm">
          General buyer workspace
        </div>
        {WORKSPACE_LENSES.map((lens) => (
          <div
            key={lens}
            className="shrink-0 rounded-full border border-gray-200 bg-white/60 px-3 py-1 text-xs text-gray-600 backdrop-blur-sm"
          >
            {lens}
          </div>
        ))}
      </div>
    </div>
  );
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
          <input ref={fileInputRef} type="file" className="hidden" />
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
                placeholder="Ask about a suburb, report, contract, or what to verify next"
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
        Brick AI can summarize and guide, but still needs real context for reports and contracts.
      </p>
    </div>
  );
}

function buildAssistantMessage(messageText: string): Message {
  const normalized = messageText.toLowerCase();
  const timestamp = new Date().toISOString();

  if (
    normalized.includes("report") ||
    normalized.includes("contract") ||
    normalized.includes("section 32") ||
    normalized.includes("document")
  ) {
    return {
      id: `${Date.now()}-assistant`,
      role: "assistant",
      kind: "context-missing",
      title: "Need a bit more context",
      content:
        "I can help explain a report or contract, but I need the actual document or a property-specific context first. Upload a file or ask a suburb-level question instead.",
      timestamp,
      actions: [
        "Upload a report",
        "Upload a contract",
        "Switch to suburb questions",
      ],
    };
  }

  if (normalized.includes("suburb")) {
    return {
      id: `${Date.now()}-assistant`,
      role: "assistant",
      kind: "text",
      title: "Suburb profile",
      content:
        "I can break a suburb down by feel, commute tradeoffs, housing stock, and buyer fit. Tell me the suburb name plus anything you care about, like train access, schools, or quieter streets.",
      timestamp,
    };
  }

  if (
    normalized.includes("compare") ||
    normalized.includes("budget") ||
    normalized.includes("commute")
  ) {
    return {
      id: `${Date.now()}-assistant`,
      role: "assistant",
      kind: "text",
      title: "Tradeoff help",
      content:
        "I can help you weigh commute, budget, property type, and neighbourhood feel without turning it into generic market commentary. Give me the tradeoff you are stuck on and I will structure it clearly.",
      timestamp,
    };
  }

  return {
    id: `${Date.now()}-assistant`,
    role: "assistant",
    kind: "text",
    title: "Buyer workspace",
    content:
      "I can help compare suburbs, shape a shortlist, explain what a property signal means, and clarify what to verify next. Start with a suburb, a budget constraint, or a question you are trying to de-risk.",
    timestamp,
  };
}

export function ChatInterface({ initialMessage }: ChatInterfaceProps) {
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
  const composerOffset = composerHeight + (showSuggestions ? 24 : 16);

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
      kind: "text",
      content: messageText,
      timestamp: new Date().toISOString(),
    };

    shouldAutoScrollRef.current = true;
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    window.setTimeout(() => {
      const assistantMessage = buildAssistantMessage(messageText);
      setMessages((prev) => [...prev, assistantMessage]);
    }, 700);
  };

  return (
    <div
      className={`${dmSans.className} h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-white to-emerald-50 text-[#160211]`}
    >
      <div className="mx-auto flex h-full w-full flex-col overflow-hidden">
        <div className="px-4 py-5 md:px-7">
          <AppNavigator
            rightSlot={
              <div className="hidden rounded-full border border-[#160211]/10 bg-white px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#160211]/50 shadow-[0_16px_50px_-30px_rgba(15,23,42,0.35)] sm:inline-flex">
                Buyer workspace
              </div>
            }
          />
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden px-5 pb-5 md:px-7 md:pb-7">
          <div className="pointer-events-none absolute bottom-10 left-1/2 h-[414px] w-[414px] -translate-x-[65%] rounded-full bg-[#b9b9b9]/55 blur-[250px]" />
          <div className="pointer-events-none absolute bottom-28 left-1/2 h-[280px] w-[280px] translate-x-[28%] rounded-full bg-[#aaaaaa]/50 blur-[150px]" />

          <div className="mb-3 md:mb-5">
            <WorkspaceLensRail />
          </div>

          {isEmptyState ? (
            <div
              className="relative flex min-h-0 flex-1 flex-col items-center justify-start pt-4 transition-[padding-bottom] duration-200 ease-out sm:pt-6 md:justify-center md:pt-0"
              style={{ paddingBottom: `${composerOffset}px` }}
            >
              <div className="flex w-full max-w-[620px] flex-col items-center gap-4 px-2 text-center sm:gap-5">
                <Image
                  src="/brickAI_logo_mark_transparent.png"
                  alt="Brick AI mark"
                  width={64}
                  height={68}
                  className="h-[60px] w-auto sm:h-[68px] md:h-[75.66px]"
                />
                <div className="rounded-full border border-gray-200 bg-white/70 px-4 py-1 text-[10px] uppercase tracking-[0.3em] text-gray-600 backdrop-blur-sm">
                  Ask Brick AI
                </div>
                <h1 className="max-w-[14ch] text-[2rem] font-normal leading-[1.14] text-[#160211]/75 sm:text-[2.35rem] md:text-4xl">
                  A calm workspace for suburb questions, report explanations, and buyer-side tradeoffs.
                </h1>
                <p className="max-w-xl text-sm leading-7 text-[#160211]/58 md:text-base">
                  Use this as your general buyer desk. Ask about suburb fit, commute and budget tradeoffs, what a property signal means, or what to verify next before you get more serious.
                </p>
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
                  <div className="mb-5">
                    <WorkspaceLensRail compact />
                  </div>
                  <div className="flex flex-col gap-4 px-2 py-2 md:px-0">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.role === "user" ? "justify-end" : "justify-start"
                        }`}
                      >
                        {message.role === "user" ? (
                          <div className="max-w-[80%] rounded-2xl border border-gray-900 bg-gray-900 px-4 py-3 text-sm leading-6 text-white sm:text-base">
                            {message.content}
                          </div>
                        ) : message.kind === "context-missing" ? (
                          <div className="max-w-[84%] rounded-[24px] border border-amber-200 bg-white/92 px-5 py-4 text-[#160211] shadow-[0_14px_36px_-30px_rgba(22,2,17,0.18)]">
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-amber-800">
                              <FileText className="h-3 w-3" />
                              Missing context
                            </div>
                            {message.title && (
                              <div className="text-base font-medium text-[#160211]">
                                {message.title}
                              </div>
                            )}
                            <p className="mt-2 text-sm leading-6 text-[#160211]/75 sm:text-base">
                              {message.content}
                            </p>
                            {message.actions && (
                              <div className="mt-3 flex flex-wrap gap-2">
                                {message.actions.map((action) => (
                                  <div
                                    key={action}
                                    className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-900"
                                  >
                                    {action}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="max-w-[84%] rounded-[24px] border border-gray-200 bg-white/92 px-5 py-4 text-[#160211] shadow-[0_14px_36px_-30px_rgba(22,2,17,0.18)]">
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-gray-600">
                              <Sparkles className="h-3 w-3" />
                              {message.title ?? "Brick AI"}
                            </div>
                            <p className="text-sm leading-6 text-[#160211]/80 sm:text-base">
                              {message.content}
                            </p>
                          </div>
                        )}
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
