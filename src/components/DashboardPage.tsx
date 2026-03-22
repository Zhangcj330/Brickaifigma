"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Clock3,
  FileSearch,
  History,
  MessageCircle,
  Search,
  Send,
  Star,
  User,
} from "lucide-react";
import { AppNavigator } from "@/src/components/AppNavigator";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  EXPLORE_PROPERTIES,
  FEED_FILTERS,
  FILTER_DESCRIPTIONS,
  VERDICT_STYLES,
  findProperty,
} from "@/src/data/property-feed";
import { isMockAuthenticated } from "@/src/lib/mock-auth";

const CURRENT_SERIOUS_PROPERTY_ID = "4";
const DASHBOARD_PROMPTS = [
  "Explain this report",
  "What should I verify next?",
  "Contract concerns",
  "Summarize this suburb",
] as const;

const MEMORY_ITEMS = [
  { type: "Saved", propertyId: "4", note: "Footscray still leads on value and station access." },
  { type: "Opened report", propertyId: "2", note: "Kew is still the strongest family-fit contender." },
  { type: "Skipped", propertyId: "3", note: "South Yarra felt too premium for the current brief." },
] as const;

export function DashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [addressQuery, setAddressQuery] = useState("");
  const [askPrompt, setAskPrompt] = useState("");
  const [activeFeedFilter, setActiveFeedFilter] =
    useState<(typeof FEED_FILTERS)[number]>("Best match");

  useEffect(() => {
    setIsAuthenticated(isMockAuthenticated());
  }, []);

  const currentProperty = useMemo(
    () => findProperty(CURRENT_SERIOUS_PROPERTY_ID) ?? EXPLORE_PROPERTIES[0],
    [],
  );

  const filteredSuggestions = useMemo(() => {
    if (!addressQuery.trim()) {
      return EXPLORE_PROPERTIES.slice(0, 4);
    }

    const query = addressQuery.trim().toLowerCase();

    return EXPLORE_PROPERTIES.filter((property) =>
      `${property.address} ${property.suburb}`.toLowerCase().includes(query),
    ).slice(0, 4);
  }, [addressQuery]);

  const memoryItems = useMemo(
    () =>
      MEMORY_ITEMS.map((item) => ({
        ...item,
        property: findProperty(item.propertyId),
      })).filter(
        (
          item,
        ): item is typeof item & { property: NonNullable<ReturnType<typeof findProperty>> } =>
          item.property !== null,
      ),
    [],
  );

  const askContext = isAuthenticated
    ? `${currentProperty.address} · report ready`
    : "General buyer support";

  const handleAddressOpen = () => {
    if (filteredSuggestions[0]) {
      router.push(`/report/${filteredSuggestions[0].id}`);
    }
  };

  const handleAsk = (prompt?: string) => {
    const message = (prompt ?? askPrompt).trim();
    if (!message) return;

    if (isAuthenticated) {
      router.push(
        `/workspace/${currentProperty.id}?message=${encodeURIComponent(message)}`,
      );
      return;
    }

    router.push(`/chat?message=${encodeURIComponent(message)}`);
  };

  const topRightSlot = (
    <div className="hidden items-center gap-2 lg:flex">
      <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/88 px-3 py-2 text-xs text-gray-600 shadow-[0_16px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <Star className="h-3.5 w-3.5" />
        Saved
      </div>
      <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/88 px-3 py-2 text-xs text-gray-600 shadow-[0_16px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <History className="h-3.5 w-3.5" />
        History
      </div>
      <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/88 px-3 py-2 text-xs text-gray-600 shadow-[0_16px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <User className="h-3.5 w-3.5" />
        Account
      </div>
    </div>
  );

  return (
    <div className="relative z-10 min-h-screen">
      <header className="px-4 py-5 md:px-7">
        <AppNavigator rightSlot={topRightSlot} />
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-10 md:px-7 md:pb-14">
        <section className="rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                Address lookup / resume
              </div>
              <h1 className="mt-3 text-3xl tracking-tight text-gray-950 md:text-4xl">
                What property do you want to judge?
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
                Search an exact address or continue a property you&apos;re already evaluating.
              </p>
            </div>
            <Badge className="rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-gray-500 hover:bg-white/80">
              {isAuthenticated ? "Resume serious mode" : "Search exact address"}
            </Badge>
          </div>

          <div className="mt-6 rounded-[26px] border border-gray-200 bg-white px-4 py-3 shadow-[0_14px_40px_-26px_rgba(22,2,17,0.15)]">
            <div className="flex items-center gap-3">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                value={addressQuery}
                onChange={(event) => setAddressQuery(event.target.value)}
                placeholder="Search exact address or pick up where you left off..."
                className="h-12 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-base"
              />
              <Button
                onClick={handleAddressOpen}
                className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
              >
                Search
              </Button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {filteredSuggestions.map((property) => (
              <button
                key={property.id}
                type="button"
                onClick={() => router.push(`/report/${property.id}`)}
                className="rounded-full border border-gray-200 bg-white/85 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-300 hover:text-gray-950"
              >
                {property.address}, {property.suburb}
              </button>
            ))}
          </div>
        </section>

        {isAuthenticated ? (
          <>
            <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
              <article className="rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                      Current serious property
                    </div>
                    <h2 className="mt-3 text-3xl tracking-tight text-gray-950">
                      {currentProperty.address}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">{currentProperty.suburb}</p>
                  </div>
                  <div
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${VERDICT_STYLES[currentProperty.verdictTone].chip}`}
                  >
                    {currentProperty.verdict}
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-base leading-7 text-gray-800">
                  {currentProperty.reason}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
                  <span className="font-medium text-gray-950">Report v2</span>
                  <span>Inspection prep ready</span>
                  <span>Updated 2h ago</span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    onClick={() => router.push(`/report/${currentProperty.id}`)}
                    className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                  >
                    Open report
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </article>

              <article className="rounded-[34px] bg-gray-950 p-6 text-white shadow-[0_20px_70px_-34px_rgba(15,23,42,0.4)] md:p-8">
                <div className="text-[11px] uppercase tracking-[0.28em] text-white/55">
                  Next action
                </div>
                <h2 className="mt-3 text-3xl tracking-tight">Next best move</h2>
                <div className="mt-5 rounded-[24px] border border-white/12 bg-white/8 p-4">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                    Readiness state
                  </div>
                  <div className="mt-3 text-lg tracking-tight">
                    Prepare for inspection on {currentProperty.address}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/68">
                    You already have enough signal to stop browsing and turn this into an inspection-prep workflow.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    onClick={() =>
                      router.push(
                        `/workspace/${currentProperty.id}?message=${encodeURIComponent(
                          `Prepare me for inspecting ${currentProperty.address}.`,
                        )}`,
                      )
                    }
                    className="rounded-full bg-white text-gray-950 hover:bg-white/90"
                  >
                    Prepare for inspection
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </article>
            </section>

            <section className="mt-6 rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Ask Brick AI
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Ask from the current property context without leaving the serious-mode flow.
                  </p>
                </div>
                <Badge className="rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-gray-500 hover:bg-white/80">
                  {askContext}
                </Badge>
              </div>

              <div className="mt-5 rounded-[26px] border border-gray-200 bg-white px-4 py-3 shadow-[0_14px_40px_-26px_rgba(22,2,17,0.15)]">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-gray-400" />
                  <input
                    value={askPrompt}
                    onChange={(event) => setAskPrompt(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleAsk();
                      }
                    }}
                    placeholder="Ask about this suburb, report, contract, or what next..."
                    className="h-12 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-base"
                  />
                  <Button
                    onClick={() => handleAsk()}
                    className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                  >
                    Ask
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {DASHBOARD_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleAsk(prompt)}
                    className="rounded-full border border-gray-200 bg-white/85 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-300 hover:bg-white hover:text-gray-950"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                      Feed preview
                    </div>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      The product still helps you browse, but without overpowering the serious-mode row above.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {FEED_FILTERS.map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setActiveFeedFilter(filter)}
                        className={`rounded-full px-4 py-2 text-sm transition ${
                          activeFeedFilter === filter
                            ? "bg-gray-950 text-white"
                            : "border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {EXPLORE_PROPERTIES.slice(0, 2).map((property) => (
                    <article
                      key={property.id}
                      className="overflow-hidden rounded-[30px] border border-white/80 bg-white/82 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl"
                    >
                      <div className="relative h-44">
                        <img
                          src={property.imageUrl}
                          alt={`${property.address}, ${property.suburb}`}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/18 to-transparent" />
                        <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
                          <Badge className={`rounded-full border px-3 py-1.5 backdrop-blur-md hover:bg-white/14 ${VERDICT_STYLES[property.verdictTone].badge}`}>
                            {property.verdict}
                          </Badge>
                          <div
                            className={`rounded-full border px-3 py-1.5 text-sm font-medium backdrop-blur-md ${VERDICT_STYLES[property.verdictTone].score}`}
                          >
                            {property.aiScore.toFixed(1)}
                          </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="text-lg font-medium tracking-tight text-gray-950">
                          {property.address}
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{property.suburb}</p>
                        <p className="mt-4 text-sm leading-6 text-gray-700">
                          {property.reason}
                        </p>
                        <div className="mt-5 flex items-center gap-3">
                          <Button
                            onClick={() => router.push(`/report/${property.id}`)}
                            className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                          >
                            Open report
                            <ArrowUpRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
                <div className="rounded-[30px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                      Recent memory
                    </div>
                    <Clock3 className="h-4 w-4 text-gray-500" />
                  </div>
                  <div className="mt-4 space-y-3">
                    {memoryItems.map(({ type, note, property }) => (
                      <button
                        key={`${type}-${property.id}`}
                        type="button"
                        onClick={() => router.push(`/report/${property.id}`)}
                        className="block w-full rounded-[22px] border border-gray-200 bg-white/90 px-4 py-4 text-left transition hover:border-gray-300"
                      >
                        <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
                          {type}
                        </div>
                        <div className="mt-2 text-sm font-medium text-gray-950">
                          {property.address}
                        </div>
                        <p className="mt-1 text-sm leading-6 text-gray-600">{note}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[30px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <FileSearch className="h-5 w-5 text-gray-500" />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                        Feed lens
                      </div>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        {FILTER_DESCRIPTIONS[activeFeedFilter]}
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </section>
          </>
        ) : (
          <section className="mt-6 rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
            <div className="max-w-3xl">
              <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                Dashboard unlocks after sign-in
              </div>
              <h2 className="mt-3 text-3xl tracking-tight text-gray-950">
                Sign in to unlock saved history, current serious property, next action, and buyer memory.
              </h2>
              <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                Explore stays browse-first. The dashboard is where the system remembers what matters and helps you continue a real decision.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-full bg-gray-950 text-white hover:bg-gray-800">
                  <Link href="/auth">Sign in</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-gray-300">
                  <Link href="/explore">Keep browsing</Link>
                </Button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
