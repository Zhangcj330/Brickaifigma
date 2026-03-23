"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Heart,
  MessageCircle,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { AppNavigator } from "@/src/components/AppNavigator";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  type ExploreProperty,
  VERDICT_STYLES,
} from "@/src/data/property-feed";
import {
  getPropertyReportData,
  type ReportModule,
} from "@/src/data/property-report-data";
import {
  getBiggestCaution,
  getReportChecks,
} from "@/src/data/property-report-support";

type WorkspaceAnswer = {
  shortAnswer: string;
  concerns: string[];
  unknowns: string[];
  nextChecks: string[];
};

type WorkspaceMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  answer?: WorkspaceAnswer;
};

const PROMPTS = [
  "Explain the main risk here",
  "What should I verify before inspecting?",
  "Summarize the tradeoff in plain English",
  "What would make this property stronger?",
] as const;

function buildWorkspaceAnswer(property: ExploreProperty, prompt: string): WorkspaceAnswer {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("inspect") || normalized.includes("verify")) {
    return {
      shortAnswer:
        "The next step is not more browsing. It is clearing the few unknowns that could change your conviction on this property.",
      concerns: getReportChecks(property).slice(0, 2),
      unknowns: [
        "You still do not know whether the apparent value survives building and pricing checks.",
        "The current report posture is directional, not yet final-conviction evidence.",
      ],
      nextChecks: getReportChecks(property),
    };
  }

  if (normalized.includes("risk")) {
    return {
      shortAnswer: getBiggestCaution(property),
      concerns: [
        "The current story could still be too optimistic if building or pricing friction appears.",
        "A good surface-level fit can still fail once you pressure-test actual deal conditions.",
      ],
      unknowns: [
        "No uploaded report or contract has been interpreted in this workspace yet.",
        "Comparable-sales confidence is still implied rather than explicitly shown.",
      ],
      nextChecks: getReportChecks(property),
    };
  }

  if (normalized.includes("stronger")) {
    return {
      shortAnswer:
        "This property gets stronger when the current fit story is backed by evidence, not just instinct.",
      concerns: [
        "Right now the fit is promising, but still partly narrative-driven.",
        "You need proof on price discipline and hidden maintenance or legal friction.",
      ],
      unknowns: [
        "There is no document-grounded confirmation yet.",
        "The current workspace has not captured inspection or contract notes.",
      ],
      nextChecks: [
        "Upload and interpret the building report.",
        "Check comparable sales against the guide price.",
        "Summarize deal-breakers before moving toward offer readiness.",
      ],
    };
  }

  return {
    shortAnswer:
      "In plain English: this property is interesting because the fit is visible, but you are not done until the risk story and next checks become explicit.",
    concerns: [
      property.reason,
      getBiggestCaution(property),
    ],
    unknowns: [
      "The report summary is still partial rather than end-to-end.",
      "No document-specific interpretation has been attached to this workspace yet.",
    ],
    nextChecks: getReportChecks(property),
  };
}

interface PropertyWorkspacePageProps {
  property: ExploreProperty;
  initialMessage?: string;
}

function StructuredModuleCard({ module }: { module: ReportModule }) {
  const toneClass =
    module.tone === "caution"
      ? "border-amber-200 bg-amber-50/70"
      : "border-gray-200 bg-[#fffdf8]";

  return (
    <div className={`rounded-[22px] border p-4 ${toneClass}`}>
      <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
        {module.title}
      </div>
      <p className="mt-2 text-sm leading-6 text-gray-600">{module.summary}</p>
      <dl className="mt-4 space-y-3">
        {module.rows.map((row) => (
          <div key={`${module.id}-${row.label}`} className="grid gap-1">
            <dt className="text-xs uppercase tracking-[0.18em] text-gray-400">
              {row.label}
            </dt>
            <dd className="text-sm leading-6 text-gray-700">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function PropertyWorkspacePage({
  property,
  initialMessage,
}: PropertyWorkspacePageProps) {
  const reportData = useMemo(() => getPropertyReportData(property), [property]);
  const reportChecks = reportData.proceed.checklist;
  const primaryModules = useMemo(
    () => [
      reportData.modules.propertyFacts,
      reportData.modules.conditionQuality,
      reportData.modules.defectsMaintenance,
      reportData.modules.environmentLivability,
      reportData.modules.planningConstraints,
      reportData.modules.locationAmenity,
      reportData.modules.financialInvestment,
      reportData.modules.saleProcessTiming,
      reportData.modules.documentsInterpretation,
    ],
    [reportData],
  );
  const [isSaved, setIsSaved] = useState(property.id === "4");
  const [messages, setMessages] = useState<WorkspaceMessage[]>([
    {
      id: "assistant-initial",
      role: "assistant",
      content:
        "This workspace stays focused on one property. Use it to ask what matters, what is still unknown, and what should happen next before you go further.",
      answer: {
        shortAnswer:
          "This workspace is for end-to-end support on one property, not general chat.",
        concerns: [
          property.reason,
          getBiggestCaution(property),
        ],
        unknowns: [
          "No report file or contract has been attached yet.",
          "The current decision deck still needs evidence-backed updates.",
        ],
        nextChecks: reportChecks,
      },
    },
  ]);
  const [input, setInput] = useState("");
  const bootstrappedInitialMessage = useRef(false);

  const concernPoints = useMemo(
    () => reportData.decision.concerns.slice(0, 3),
    [reportData],
  );

  const handleSend = (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text) return;

    const userMessage: WorkspaceMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: text,
    };
    const answer = buildWorkspaceAnswer(property, text);
    const assistantMessage: WorkspaceMessage = {
      id: `${Date.now()}-assistant`,
      role: "assistant",
      content: answer.shortAnswer,
      answer,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  useEffect(() => {
    if (!initialMessage || bootstrappedInitialMessage.current) {
      return;
    }

    bootstrappedInitialMessage.current = true;
    handleSend(initialMessage);
  }, [initialMessage]);

  return (
    <div className="relative z-10 min-h-screen">
      <header className="px-4 py-5 md:px-7">
        <AppNavigator
          rightSlot={
            <div className="hidden rounded-full border border-gray-200 bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gray-500 shadow-[0_12px_40px_-28px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:inline-flex">
              Workspace + report
            </div>
          }
        />
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-12 md:px-7 md:pb-16">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-gray-300 bg-white/80 text-gray-900 hover:bg-white"
          >
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-gray-300 bg-white/80 text-gray-900 hover:bg-white"
          >
            <Link href={`/chat?message=${encodeURIComponent(`I want to ask a general question unrelated to ${property.address}.`)}`}>
              Open general chat
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <section className="overflow-hidden rounded-[34px] border border-white/80 bg-white/82 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
          <div className="grid gap-0 lg:grid-cols-[minmax(320px,0.92fr)_minmax(0,1.08fr)]">
            <div className="relative aspect-square min-h-[320px]">
              <img
                src={property.overviewImageUrl}
                alt={`Overview of ${property.address}, ${property.suburb}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/18 to-black/8" />
              <div className="absolute left-6 right-6 top-6 flex items-start justify-between gap-3">
                <Badge className={`rounded-full border px-3 py-1.5 backdrop-blur-md hover:bg-white/14 ${VERDICT_STYLES[property.verdictTone].badge}`}>
                  {property.verdict}
                </Badge>
                <div
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium backdrop-blur-md ${VERDICT_STYLES[property.verdictTone].score}`}
                >
                  {property.aiScore.toFixed(1)}
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-[11px] uppercase tracking-[0.28em] text-white/68">
                  Workspace context
                </div>
                <h1 className="mt-3 text-3xl tracking-tight text-white md:text-4xl">
                  {property.address}
                </h1>
                <p className="mt-1 text-sm text-white/72 md:text-base">
                  {property.suburb}
                </p>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                Property identity
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {property.price}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {property.propertyType}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {property.bedrooms} bed
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {reportData.identity.bathrooms}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {reportData.identity.parking}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {reportData.identity.landSize}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {reportData.workflow.lifecycleStage}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
                  {reportData.workflow.reportStatus}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-500">
                  {reportData.identity.updatedAt}
                </span>
              </div>

              <article id="purchase" className="mt-6 rounded-[28px] border border-gray-200 bg-[#fffdf8] p-5 md:p-6">
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Summary decision
                </div>
                <h2 className="mt-3 text-3xl tracking-tight text-gray-950">
                  {property.verdict}
                </h2>
                <p className="mt-4 text-base leading-7 text-gray-800 md:text-lg">
                  {property.reason}
                </p>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div className="rounded-[22px] border border-gray-200 bg-white p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
                      Why this stays in play
                    </div>
                    <p className="mt-3 text-sm leading-6 text-gray-700">
                      {reportData.decision.why}
                    </p>
                  </div>
                  <div className="rounded-[22px] border border-amber-200 bg-amber-50/80 p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-amber-800/70">
                      Biggest risk
                    </div>
                    <p className="mt-3 text-sm leading-6 text-amber-900">
                      {reportData.decision.biggestRisk}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-[22px] border border-gray-200 bg-white p-4">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
                    Current stage
                  </div>
                  <div className="mt-3 text-base font-medium tracking-tight text-gray-950">
                    {reportData.workflow.lifecycleStage}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-gray-700">
                    {reportData.workflow.proceedSummary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Button
                    asChild
                    className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                  >
                    <Link href="#proceed">
                      {reportData.workflow.primaryCtaLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsSaved((value) => !value)}
                    className="rounded-full border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                  >
                    <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
                    {isSaved ? "Saved to watch" : "Save to watch"}
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                  >
                    <Link href="#property-chat">
                      Chat
                      <MessageCircle className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="space-y-6">
            <article className="rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-gray-500" />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                        Highlights
                      </div>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        The strongest reasons this property still makes sense.
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {reportData.decision.highlights.slice(0, 3).map((insight) => (
                      <div
                        key={insight}
                        className="rounded-[22px] border border-gray-200 bg-white/90 p-4 text-sm leading-6 text-gray-700"
                      >
                        {insight}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="h-5 w-5 text-gray-500" />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                        Concerns
                      </div>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        The issues that could still change your conviction.
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {concernPoints.map((concern) => (
                      <div
                        key={concern}
                        className="rounded-[22px] border border-amber-200 bg-amber-50/70 p-4 text-sm leading-6 text-amber-950"
                      >
                        {concern}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article
              id="proceed"
              className="rounded-[34px] bg-gray-950 p-6 text-white shadow-[0_20px_70px_-34px_rgba(15,23,42,0.4)] md:p-8"
            >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-white/72" />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.28em] text-white/55">
                        {reportData.workflow.proceedTitle}
                      </div>
                      <p className="mt-1 text-sm leading-6 text-white/68">
                        {reportData.workflow.proceedSummary}
                      </p>
                    </div>
                  </div>
              <div className="mt-5 grid gap-3">
                {reportChecks.map((check) => (
                  <div
                    key={check}
                    className="rounded-[22px] border border-white/12 bg-white/8 p-4 text-sm leading-6 text-white/82"
                  >
                    {check}
                  </div>
                ))}
              </div>
            </article>

            <article
              id="report-summary"
              className="rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-500" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Structured report
                  </div>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Structured data lives here in stable modules so the page can grow without turning into a schema dump.
                  </p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {primaryModules.map((module) => (
                  <StructuredModuleCard key={module.id} module={module} />
                ))}
              </div>
            </article>

            <article className="rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-500" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Reference & provenance
                  </div>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Lower-priority listing metadata stays available without pulling attention away from the decision.
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <StructuredModuleCard module={reportData.modules.referenceProvenance} />
              </div>
            </article>
          </div>

          <aside id="property-chat" className="xl:sticky xl:top-6 xl:self-start">
            <div className="rounded-[34px] border border-white/80 bg-white/88 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Ask Brick AI
                  </div>
                  <div className="mt-2 text-lg font-medium tracking-tight text-gray-950">
                    Chat about this property
                  </div>
                </div>
                <Badge className="rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-gray-500 hover:bg-white/80">
                  {property.address}
                </Badge>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="rounded-full border border-gray-200 bg-white/90 px-3 py-1.5 text-sm text-gray-700 transition hover:border-gray-300 hover:bg-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`rounded-[22px] border px-4 py-4 text-sm leading-6 ${
                      message.role === "user"
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                  >
                    {message.role === "assistant" && message.answer ? (
                      <div className="space-y-3">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            Short answer
                          </div>
                          <p className="mt-1">{message.answer.shortAnswer}</p>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            What to check next
                          </div>
                          <ul className="mt-1 space-y-1">
                            {message.answer.nextChecks.slice(0, 2).map((check) => (
                              <li key={check}>{check}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      message.content
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[26px] border border-gray-200 bg-white px-4 py-3 shadow-[0_14px_40px_-26px_rgba(22,2,17,0.15)]">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-gray-400" />
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Ask about this property, this report, or what to do next"
                    className="h-12 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition hover:bg-black"
                    aria-label="Send workspace message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
