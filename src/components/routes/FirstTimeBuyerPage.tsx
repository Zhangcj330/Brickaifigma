"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Home,
  Search,
  Send,
  ShieldCheck,
  TrendingUp,
  TreePine,
  FileText,
  Hammer,
  DollarSign,
  MapPin,
  Eye,
  ClipboardList,
  Sparkles,
} from "lucide-react";

const logoImage = "/brickAI_logo_transparent.png";

const RISK_CARDS = [
  {
    icon: Hammer,
    title: "Structural & Building",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-100",
    risks: [
      "Foundation cracks or subsidence",
      "Roof condition and water ingress",
      "Rising damp or mould presence",
      "Asbestos in older builds (pre-1990)",
      "Termite damage or active infestations",
    ],
  },
  {
    icon: FileText,
    title: "Legal & Title",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    risks: [
      "Encumbrances, caveats, or easements",
      "Unapproved extensions or additions",
      "Strata levy arrears (for units)",
      "Zoning restrictions on land use",
      "Boundary disputes with neighbours",
    ],
  },
  {
    icon: DollarSign,
    title: "Financial",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    risks: [
      "Paying above comparable market value",
      "Hidden repair costs post-settlement",
      "Body corporate fees (strata)",
      "Council rates and water charges",
      "Interest rate sensitivity on repayments",
    ],
  },
  {
    icon: TreePine,
    title: "Environmental & Location",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    risks: [
      "Flood zone or bushfire risk overlay",
      "Contaminated land or nearby industrial sites",
      "Noise from airports, highways, or rail",
      "Future developments affecting views",
      "School catchment changes",
    ],
  },
];

const INSPECTION_STEPS = [
  {
    phase: "Before",
    icon: Search,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
    items: [
      "Order a building & pest inspection report",
      "Get a Section 32 (Vendor Statement) reviewed by a solicitor",
      "Research recent comparable sales on the street",
      "Check council flood and bushfire overlays",
      "Ask Brick AI about the suburb's risk profile",
    ],
  },
  {
    phase: "During",
    icon: Eye,
    color: "text-blue-600",
    bg: "bg-blue-100",
    items: [
      "Check all walls, ceilings, and floors for cracks",
      "Test every tap, light switch, and power point",
      "Look inside wardrobes and under sinks for damp",
      "Inspect roof space and subfloor if accessible",
      "Note the direction the home faces (natural light)",
    ],
  },
  {
    phase: "After",
    icon: ClipboardList,
    color: "text-violet-600",
    bg: "bg-violet-100",
    items: [
      "Review the full building inspection report carefully",
      "Get quotes for any identified repairs",
      "Ask your solicitor about unusual contract clauses",
      "Negotiate price based on findings",
      "Chat with Brick AI to cross-check your assessment",
    ],
  },
];

const AI_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Risk Assessment",
    description:
      "Ask Brick AI to summarise known risks for any suburb — flood history, bushfire zones, structural concerns common in the area, and more.",
  },
  {
    icon: TrendingUp,
    title: "Market Analysis",
    description:
      "Understand if the asking price is fair. Brick AI surfaces recent sales, median trends, and days-on-market to give you the full picture.",
  },
  {
    icon: MapPin,
    title: "Neighbourhood Intel",
    description:
      "From school catchments to transport links, local crime data to planned infrastructure — get the context agents don't always volunteer.",
  },
];

const DEMO_CONVERSATION = [
  {
    role: "user" as const,
    content:
      "I'm a first home buyer looking at a 1970s brick house in Footscray. What should I be worried about?",
  },
  {
    role: "assistant" as const,
    content:
      "Great question. 1970s Footscray homes often have asbestos in eaves, wet areas, and roofing — a licensed inspection is essential. Also check for rising damp (common near the Maribyrnong flood plain), and verify any extensions were council-approved. Footscray has strong capital growth but some blocks carry flood overlays — want me to check the specific address?",
  },
  {
    role: "user" as const,
    content: "Yes please, and can you tell me what a fair price looks like for the area?",
  },
];

const STATS = [
  { value: "47%", label: "of first buyers overpay without market data" },
  { value: "1 in 3", label: "inspections reveal costly hidden defects" },
  { value: "$28k", label: "average unexpected repair cost post-purchase" },
];

export default function FirstTimeBuyerPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    router.push(`/chat?message=${encodeURIComponent(message.trim())}`);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-teal-50 text-gray-900">
      {/* Ambient background overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.08),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(20,184,166,0.07),_transparent_50%)]" />

      {/* Header */}
      <header className="relative z-10 border-b border-gray-200 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-sm tracking-wide text-gray-700 transition hover:text-gray-900"
          >
            <img src={logoImage} alt="Brick AI logo" className="h-28 w-auto" />
          </button>
          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={() => router.push("/auth")}
              className="rounded-full border border-gray-300 px-4 py-1.5 text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              Sign in
            </button>
            <button
              onClick={() => router.push("/chat")}
              className="rounded-full bg-emerald-600 px-4 py-1.5 font-medium text-white transition hover:bg-emerald-700"
            >
              Ask Brick AI
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center sm:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
            <Home className="h-3.5 w-3.5" />
            First Home Buyer Guide
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Your biggest purchase.
            <br />
            <span className="text-emerald-600">Know the risks first.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-gray-600 sm:text-lg">
            Buying your first home is exciting — and overwhelming. Brick AI gives you the
            knowledge agents don't always share: suburb risks, fair pricing, and what to
            check before you sign anything.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => router.push("/chat")}
              className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
            >
              <Sparkles className="h-4 w-4" />
              Start your research
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("inspection-guide")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              View inspection guide
            </button>
          </div>
        </section>

        {/* Stats bar */}
        <section className="border-y border-gray-100 bg-white/60 backdrop-blur-sm">
          <div className="mx-auto max-w-5xl px-6 py-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">{stat.value}</div>
                  <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Risk categories */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
              <AlertTriangle className="h-3.5 w-3.5" />
              Risk Awareness
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What to investigate before inspection
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Most buyers only discover these issues after settlement — when it&apos;s too late
              to negotiate. Know what to look for in each category.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RISK_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`rounded-2xl border ${card.border} ${card.bg} p-6`}
                >
                  <div
                    className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm`}
                  >
                    <Icon className={`h-5 w-5 ${card.color}`} />
                  </div>
                  <h3 className="mb-3 font-semibold text-gray-900">{card.title}</h3>
                  <ul className="space-y-2">
                    {card.risks.map((risk) => (
                      <li key={risk} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className={`mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full ${card.color.replace("text-", "bg-")}`} />
                        {risk}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Inspection guide */}
        <section
          id="inspection-guide"
          className="border-y border-gray-100 bg-white/50 px-6 py-20 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
                <ClipboardList className="h-3.5 w-3.5" />
                Inspection Checklist
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Your property inspection playbook
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-gray-600">
                A step-by-step guide for what to do before, during, and after every
                property inspection.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {INSPECTION_STEPS.map((step, stepIndex) => {
                const Icon = step.icon;
                return (
                  <div key={step.phase} className="relative">
                    {stepIndex < INSPECTION_STEPS.length - 1 && (
                      <div className="absolute right-0 top-5 hidden h-0.5 w-8 bg-gray-200 lg:block lg:-right-4" />
                    )}
                    <div
                      className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${step.bg}`}
                    >
                      <Icon className={`h-5 w-5 ${step.color}`} />
                    </div>
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">
                      <span className={`mr-2 text-sm font-normal ${step.color}`}>
                        Step {stepIndex + 1} —
                      </span>
                      {step.phase} Inspection
                    </h3>
                    <ul className="space-y-3">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${step.color}`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How AI helps */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Research
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How Brick AI protects first home buyers
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-600">
              Ask anything — from suburb risk profiles to fair value estimates — and get
              answers grounded in real Australian property data.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {AI_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                    <Icon className="h-5 w-5 text-emerald-600" />
                  </div>
                  <h3 className="mb-2 font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Demo chat + CTA */}
        <section className="border-t border-gray-100 bg-gradient-to-b from-white to-emerald-50 px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Try asking Brick AI now
              </h2>
              <p className="mt-4 text-gray-600">
                Type your suburb, property type, or specific concern — Brick AI will give
                you honest, data-backed insights.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-[0_20px_70px_-15px_rgba(0,0,0,0.1)] backdrop-blur-xl sm:p-8">
              {/* Sample conversation */}
              <div className="flex flex-col gap-5">
                {DEMO_CONVERSATION.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-6 ${
                        msg.role === "user"
                          ? "border-emerald-700 bg-emerald-600 text-white"
                          : "border-gray-200 bg-gray-50 text-gray-900"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="mt-10 space-y-3">
                <label
                  htmlFor="buyer-chat-input"
                  className="text-[10px] uppercase tracking-[0.35em] text-gray-500"
                >
                  Ask your question
                </label>
                <div className="relative flex items-center rounded-2xl border border-gray-300 bg-white px-4 py-1.5">
                  <input
                    id="buyer-chat-input"
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. What are the risks for a 1980s house in Parramatta?"
                    className="h-14 w-full bg-transparent pr-12 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-base"
                  />
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:bg-gray-300 disabled:text-gray-500"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4 -translate-x-px" />
                  </button>
                </div>
              </form>
            </div>

            <p className="mt-8 text-center text-xs text-gray-500">
              Brick AI combines Australian listings, council data, and market signals to give
              first home buyers a fair advantage.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Brick AI Labs</span>
          <div className="flex items-center gap-6">
            <button onClick={() => router.push("/")} className="transition hover:text-gray-700">
              Home
            </button>
            <button
              onClick={() => router.push("/swipe")}
              className="transition hover:text-gray-700"
            >
              Browse Properties
            </button>
            <button
              onClick={() => router.push("/chat")}
              className="transition hover:text-gray-700"
            >
              Start chatting
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
