"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Heart,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  TrainFront,
  TrendingUp,
} from "lucide-react";
import { AppNavigator } from "@/src/components/AppNavigator";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/src/components/ui/drawer";

type VerdictTone = "positive" | "cautious" | "unclear";

interface ExploreProperty {
  id: string;
  address: string;
  suburb: string;
  price: string;
  imageUrl: string;
  propertyType: string;
  bedrooms: number;
  aiScore: number;
  verdict: string;
  verdictTone: VerdictTone;
  reason: string;
  recommendation: string;
  insights: [string, string, string];
  summary: string;
  tags: string[];
  watchers: string;
  chatMentions: string;
  momentum: string;
}

const FEED_FILTERS = [
  "Best match",
  "Investor value",
  "Lifestyle fit",
  "Near transit",
] as const;

const EXPLORE_PROPERTIES: ExploreProperty[] = [
  {
    id: "1",
    address: "45 Smith Street",
    suburb: "Brunswick, VIC",
    price: "Guide $750k",
    imageUrl:
      "https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBleHRlcmlvcnxlbnwxfHx8fDE3NjIzMjY4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Apartment",
    bedrooms: 2,
    aiScore: 8.4,
    verdict: "Worth pursuing",
    verdictTone: "positive",
    reason: "Inner-north convenience and budget discipline make this one easy to keep in play.",
    recommendation: "High rental fit",
    insights: [
      "Walk-to-tram access keeps tenant demand resilient.",
      "Entry price sits cleanly inside your current buy range.",
      "New-build profile lowers near-term maintenance friction.",
    ],
    summary:
      "A clean inner-north option for buyers who want transport, leasing depth, and lower operational drag.",
    tags: ["Transit", "Low maintenance", "Inner north"],
    watchers: "1.8k",
    chatMentions: "214",
    momentum: "+12%",
  },
  {
    id: "2",
    address: "128 Park Avenue",
    suburb: "Kew, VIC",
    price: "Guide $1.35M",
    imageUrl:
      "https://images.unsplash.com/photo-1564703048291-bcf7f001d83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjIzNDQxMTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "House",
    bedrooms: 4,
    aiScore: 8.8,
    verdict: "Worth pursuing",
    verdictTone: "positive",
    reason: "If you want long-term family confidence, this is one of the clearest fits in the feed.",
    recommendation: "Family standout",
    insights: [
      "Quiet residential rhythm aligns with owner-occupier priorities.",
      "Four-bed house format offers long-term space flexibility.",
      "School-zone depth supports family confidence and resale strength.",
    ],
    summary:
      "A high-confidence liveability pick with strong family fundamentals and premium suburb quality.",
    tags: ["Quiet street", "School zone", "Long-term hold"],
    watchers: "2.3k",
    chatMentions: "186",
    momentum: "+9%",
  },
  {
    id: "3",
    address: "67 Victoria Street",
    suburb: "South Yarra, VIC",
    price: "Guide $920k",
    imageUrl:
      "https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjB0b3duaG91c2V8ZW58MXx8fHwxNzYyMjYwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Townhouse",
    bedrooms: 2,
    aiScore: 8.1,
    verdict: "Proceed with caution",
    verdictTone: "cautious",
    reason: "Scarcity and lifestyle are strong, but this one needs a sharper value case before it feels easy.",
    recommendation: "Balanced growth play",
    insights: [
      "Townhouse stock here is scarcer than standard apartment inventory.",
      "Amenity and transport support both lifestyle and leasing demand.",
      "A stronger all-rounder than a purely yield-led purchase.",
    ],
    summary:
      "A premium city-fringe property that balances scarcity, walkability, and long-term flexibility.",
    tags: ["Townhouse", "Walkability", "City fringe"],
    watchers: "1.5k",
    chatMentions: "142",
    momentum: "+7%",
  },
  {
    id: "4",
    address: "18 Irving Street",
    suburb: "Footscray, VIC",
    price: "Guide $520k",
    imageUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjIzNDQyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Unit",
    bedrooms: 2,
    aiScore: 8.9,
    verdict: "Worth pursuing",
    verdictTone: "positive",
    reason: "This is the strongest value-to-transport tradeoff in your current shortlist.",
    recommendation: "Top value candidate",
    insights: [
      "One of the clearest value pockets in your current feed.",
      "Station proximity supports a broad renter and commuter pool.",
      "Two-bedroom layout improves versatility without stretching budget.",
    ],
    summary:
      "A pragmatic value-led option for buyers who want transport access and disciplined entry pricing.",
    tags: ["Value", "Station access", "Two-bed"],
    watchers: "3.1k",
    chatMentions: "267",
    momentum: "+18%",
  },
  {
    id: "5",
    address: "3 River Esplanade",
    suburb: "Mooloolaba, QLD",
    price: "Guide $825k",
    imageUrl:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGFwYXJ0bWVudCUyMGJhbGNvbnl8ZW58MXx8fHwxNzYyMzQ0MjQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Apartment",
    bedrooms: 2,
    aiScore: 8.5,
    verdict: "Worth pursuing",
    verdictTone: "positive",
    reason: "If lifestyle is doing real work in your brief, this is one of the cleanest emotional fits.",
    recommendation: "Lifestyle standout",
    insights: [
      "Beach access drives high emotional value day to day.",
      "Two-bed format gives flexibility without the burden of a house.",
      "Best suited to buyers prioritising lifestyle quality over raw size.",
    ],
    summary:
      "A premium coastal candidate for buyers leaning toward lifestyle, light, and low-maintenance living.",
    tags: ["Beach", "Natural light", "Coastal"],
    watchers: "2.1k",
    chatMentions: "193",
    momentum: "+11%",
  },
  {
    id: "6",
    address: "24 North Road",
    suburb: "Brighton, VIC",
    price: "Guide $950k",
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MjM0NDI2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Villa",
    bedrooms: 2,
    aiScore: 8.7,
    verdict: "Proceed with caution",
    verdictTone: "cautious",
    reason: "Neighbourhood quality is obvious here, but you should be sure that premium calm is worth the extra spend.",
    recommendation: "Quiet premium fit",
    insights: [
      "Villa format lands between house comfort and apartment ease.",
      "Brighton aligns with a calm, premium owner-occupier brief.",
      "Lower upkeep without sacrificing neighbourhood quality.",
    ],
    summary:
      "A composed owner-occupier option for buyers who want quieter coastal living with less maintenance.",
    tags: ["Villa", "Quiet", "Premium"],
    watchers: "1.7k",
    chatMentions: "121",
    momentum: "+8%",
  },
];

const FILTER_DESCRIPTIONS = {
  "Best match": "Balanced across liveability, value, and risk.",
  "Investor value": "Leaning into yield support and pragmatic entry points.",
  "Lifestyle fit": "Prioritising emotional quality, amenity, and neighbourhood feel.",
  "Near transit": "Favouring rail, tram, and low-friction daily movement.",
} as const;

const MARKET_SIGNALS = [
  {
    icon: Sparkles,
    label: "AI shortlist",
    value: "18 homes",
    note: "Ranked to your current preferences rather than generic listing popularity.",
  },
  {
    icon: TrainFront,
    label: "Transit fit",
    value: "7 strong matches",
    note: "Commute-aware picks stay visible when they actually improve day-to-day life.",
  },
  {
    icon: ShieldCheck,
    label: "Lower-friction picks",
    value: "5 homes",
    note: "Cleaner maintenance and risk profiles for buyers who want fewer surprises.",
  },
] as const;

const ASK_BRICK_PROMPTS = [
  "Summarize this suburb for me",
  "Explain what makes this property a fit",
  "What should I verify next?",
  "Help me compare commute and price tradeoffs",
] as const;

const RECENT_MEMORY = [
  {
    label: "Saved",
    propertyId: "4",
    note: "Footscray still leads on value and station access.",
  },
  {
    label: "Viewed",
    propertyId: "2",
    note: "Kew stays strong for long-term family confidence.",
  },
  {
    label: "Asked AI",
    propertyId: "3",
    note: "You asked whether South Yarra is worth the premium.",
  },
] as const;

const VERDICT_STYLES: Record<
  VerdictTone,
  { badge: string; score: string; chip: string }
> = {
  positive: {
    badge: "border-white/20 bg-white/14 text-white",
    score: "border-emerald-200/60 bg-emerald-50/95 text-emerald-700",
    chip: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  cautious: {
    badge: "border-amber-200/70 bg-amber-50/90 text-amber-800",
    score: "border-amber-200 bg-amber-50 text-amber-800",
    chip: "border-amber-200 bg-amber-50 text-amber-800",
  },
  unclear: {
    badge: "border-rose-200/70 bg-rose-50/90 text-rose-700",
    score: "border-rose-200 bg-rose-50 text-rose-700",
    chip: "border-rose-200 bg-rose-50 text-rose-700",
  },
};

function findProperty(propertyId: string) {
  return EXPLORE_PROPERTIES.find((property) => property.id === propertyId) ?? null;
}

export function ExplorePage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] =
    useState<(typeof FEED_FILTERS)[number]>("Best match");
  const [savedIds, setSavedIds] = useState<string[]>(["4"]);
  const [selectedProperty, setSelectedProperty] =
    useState<ExploreProperty | null>(null);
  const [currentPropertyId, setCurrentPropertyId] = useState("4");
  const [addressQuery, setAddressQuery] = useState("");

  const currentProperty = useMemo(
    () => findProperty(currentPropertyId) ?? EXPLORE_PROPERTIES[0],
    [currentPropertyId],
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

  const memoryItems = RECENT_MEMORY.map((item) => ({
    ...item,
    property: findProperty(item.propertyId),
  })).filter(
    (
      item,
    ): item is typeof item & { property: ExploreProperty } => item.property !== null,
  );

  const toggleSaved = (propertyId: string) => {
    setSavedIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId],
    );
  };

  const openProperty = (property: ExploreProperty) => {
    setCurrentPropertyId(property.id);
    setSelectedProperty(property);
  };

  const askBrickAI = (prompt: string) => {
    const message = currentProperty
      ? `${prompt} for ${currentProperty.address}, ${currentProperty.suburb}.`
      : prompt;

    router.push(`/chat?message=${encodeURIComponent(message)}`);
  };

  return (
    <Drawer
      open={selectedProperty !== null}
      onOpenChange={(open) => {
        if (!open) {
          setSelectedProperty(null);
        }
      }}
      direction="right"
    >
      <div className="relative z-10 min-h-screen">
        <header className="px-4 py-5 md:px-7">
          <AppNavigator
            rightSlot={
              <div className="hidden rounded-full border border-gray-200 bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gray-500 shadow-[0_12px_40px_-28px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:inline-flex">
                Decision desk
              </div>
            }
          />
        </header>

        <main className="mx-auto max-w-7xl px-4 pb-10 md:px-7 md:pb-14">
          <section className="rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Address lookup
                </div>
                <h1 className="mt-3 text-3xl tracking-tight text-gray-950 md:text-4xl">
                  What property do you want to judge?
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
                  Search an exact address or jump back into a property you are already treating seriously.
                </p>
              </div>
              <Badge className="rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-gray-500 hover:bg-white/80">
                Resume serious mode
              </Badge>
            </div>

            <div className="mt-6 rounded-[26px] border border-gray-200 bg-white px-4 py-3 shadow-[0_14px_40px_-26px_rgba(22,2,17,0.15)]">
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-gray-400" />
                <input
                  value={addressQuery}
                  onChange={(event) => setAddressQuery(event.target.value)}
                  placeholder="Search exact address or suburb"
                  className="h-12 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-base"
                />
                <Button
                  onClick={() => {
                    if (filteredSuggestions[0]) {
                      openProperty(filteredSuggestions[0]);
                    }
                  }}
                  className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                >
                  Open
                </Button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {filteredSuggestions.map((property) => (
                <button
                  key={property.id}
                  type="button"
                  onClick={() => openProperty(property)}
                  className="rounded-full border border-gray-200 bg-white/85 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-300 hover:text-gray-950"
                >
                  {property.address}, {property.suburb}
                </button>
              ))}
            </div>
          </section>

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
                <span className="font-medium text-gray-950">{currentProperty.price}</span>
                <span>{currentProperty.propertyType}</span>
                <span>{currentProperty.bedrooms} bed</span>
                <span>{currentProperty.recommendation}</span>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {currentProperty.insights.slice(0, 2).map((insight) => (
                  <div
                    key={insight}
                    className="rounded-[22px] border border-gray-200 bg-[#fffdf8] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gray-950 text-white">
                        <Sparkles className="h-3.5 w-3.5" />
                      </div>
                      <p className="text-sm leading-6 text-gray-700">{insight}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => openProperty(currentProperty)}
                  className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                >
                  Open report
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toggleSaved(currentProperty.id)}
                  className="rounded-full border-gray-300"
                >
                  <Heart className="mr-2 h-4 w-4" />
                  {savedIds.includes(currentProperty.id) ? "Saved" : "Save"}
                </Button>
              </div>
            </article>

            <article className="rounded-[34px] bg-gray-950 p-6 text-white shadow-[0_20px_70px_-34px_rgba(15,23,42,0.4)] md:p-8">
              <div className="text-[11px] uppercase tracking-[0.28em] text-white/55">
                Next action
              </div>
              <h2 className="mt-3 text-3xl tracking-tight">Review what still needs verifying</h2>
              <p className="mt-3 text-sm leading-6 text-white/72">
                {currentProperty.verdict === "Worth pursuing"
                  ? "This property still looks strong, but the next gain comes from clearing uncertainty rather than finding more listings."
                  : "This property has real upside, but you need one more layer of clarity before it earns stronger conviction."}
              </p>

              <div className="mt-5 rounded-[24px] border border-white/12 bg-white/8 p-4">
                <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                  Recommended next step
                </div>
                <div className="mt-3 text-lg tracking-tight">
                  Ask Brick AI what you should check next on {currentProperty.address}
                </div>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  Use the report, suburb context, and your saved history to narrow the next due-diligence move.
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                {MARKET_SIGNALS.map((signal) => {
                  const Icon = signal.icon;

                  return (
                    <div key={signal.label} className="flex items-start gap-3 rounded-[22px] border border-white/12 bg-white/6 p-4">
                      <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                          {signal.label}
                        </div>
                        <div className="mt-1 text-sm font-medium text-white">{signal.value}</div>
                        <p className="mt-1 text-sm leading-6 text-white/68">{signal.note}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </section>

          <section className="mt-6 rounded-[34px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Ask Brick AI
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
                  Use Brick AI as a buyer workspace for suburb questions, report interpretation, contract concerns, and deciding what to verify next.
                </p>
              </div>
              <Badge className="rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-gray-500 hover:bg-white/80">
                General workspace
              </Badge>
            </div>

            <div className="mt-5 rounded-[26px] border border-gray-200 bg-white px-4 py-3 shadow-[0_14px_40px_-26px_rgba(22,2,17,0.15)]">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-gray-400" />
                <button
                  type="button"
                  onClick={() => askBrickAI(ASK_BRICK_PROMPTS[0])}
                  className="w-full text-left text-sm text-gray-500 sm:text-base"
                >
                  Ask about this suburb, this report, or what to check next...
                </button>
                <Button
                  onClick={() => askBrickAI(ASK_BRICK_PROMPTS[0])}
                  className="rounded-full bg-gray-950 text-white hover:bg-gray-800"
                >
                  Open chat
                </Button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {ASK_BRICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => askBrickAI(prompt)}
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
                    Keep browsing, but with clearer reasons for why each property deserves attention.
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-gray-400">
                    {activeFilter}: {FILTER_DESCRIPTIONS[activeFilter]}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {FEED_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        activeFilter === filter
                          ? "bg-gray-950 text-white"
                          : "border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <section className="space-y-6">
                {EXPLORE_PROPERTIES.map((property) => {
                  const isSaved = savedIds.includes(property.id);

                  return (
                    <article
                      key={property.id}
                      className="group relative overflow-hidden rounded-[34px] border border-white/70 bg-black shadow-[0_28px_90px_-36px_rgba(15,23,42,0.42)] transition hover:-translate-y-1 hover:shadow-[0_32px_100px_-34px_rgba(15,23,42,0.5)]"
                    >
                      <img
                        src={property.imageUrl}
                        alt={`${property.address}, ${property.suburb}`}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/44 to-black/18" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-transparent to-black/22" />

                      <div className="relative flex min-h-[520px] flex-col justify-between p-6 md:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            <Badge className={`rounded-full border px-3 py-1.5 backdrop-blur-md hover:bg-white/14 ${VERDICT_STYLES[property.verdictTone].badge}`}>
                              {property.verdict}
                            </Badge>
                            <Badge className="rounded-full border border-white/20 bg-white/14 px-3 py-1.5 text-white backdrop-blur-md hover:bg-white/14">
                              {property.recommendation}
                            </Badge>
                          </div>
                          <div
                            className={`rounded-full border px-3 py-1.5 text-sm font-medium backdrop-blur-md ${VERDICT_STYLES[property.verdictTone].score}`}
                          >
                            {property.aiScore.toFixed(1)}
                          </div>
                        </div>

                        <div className="max-w-2xl">
                          <p className="max-w-xl text-base leading-7 text-white/88 md:text-lg">
                            {property.reason}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/72">
                            <span className="font-medium text-white">{property.price}</span>
                            <span>{property.propertyType}</span>
                            <span>{property.bedrooms} bed</span>
                          </div>

                          <h3 className="mt-4 text-3xl tracking-tight text-white md:text-4xl">
                            {property.address}
                          </h3>
                          <p className="mt-1 text-sm text-white/68 md:text-base">
                            {property.suburb}
                          </p>

                          <div className="mt-5 grid gap-3 md:grid-cols-2">
                            {property.insights.slice(0, 2).map((insight) => (
                              <div
                                key={insight}
                                className="rounded-[22px] border border-white/14 bg-white/10 p-4 backdrop-blur-md"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white text-gray-950">
                                    <Sparkles className="h-3.5 w-3.5" />
                                  </div>
                                  <p className="text-sm leading-6 text-white/82">{insight}</p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {property.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/18 bg-white/12 px-3 py-1 text-xs text-white/80 backdrop-blur-sm"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <Button
                            variant="secondary"
                            onClick={() => openProperty(property)}
                            className="rounded-full border border-white/18 bg-white/12 px-5 text-white backdrop-blur-md hover:bg-white/18"
                          >
                            Open report
                            <ArrowUpRight className="ml-2 h-4 w-4" />
                          </Button>
                          <button
                            type="button"
                            onClick={() => toggleSaved(property.id)}
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/18 bg-white/12 text-white backdrop-blur-md"
                            aria-label={isSaved ? "Remove from saved" : "Save property"}
                          >
                            <Heart
                              className={`h-5 w-5 ${isSaved ? "fill-white text-white" : "text-white"}`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => askBrickAI(`Explain why ${property.address} surfaced for me`)}
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/18 bg-white/12 text-white backdrop-blur-md"
                            aria-label="Ask about this property"
                          >
                            <MessageCircle className="h-5 w-5" />
                          </button>
                          <div className="rounded-full border border-white/18 bg-white/12 px-4 py-3 text-sm text-white/78 backdrop-blur-md">
                            {property.watchers} watching
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>
            </div>

            <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
              <div className="rounded-[30px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Recent memory
                  </div>
                  <TrendingUp className="h-4 w-4 text-gray-500" />
                </div>
                <div className="mt-4 space-y-3">
                  {memoryItems.map(({ label, note, property }) => (
                    <button
                      key={`${label}-${property.id}`}
                      type="button"
                      onClick={() => setCurrentPropertyId(property.id)}
                      className="block w-full rounded-[22px] border border-gray-200 bg-white/90 px-4 py-4 text-left transition hover:border-gray-300"
                    >
                      <div className="text-[11px] uppercase tracking-[0.24em] text-gray-400">
                        {label}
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
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Why this lens works
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {FILTER_DESCRIPTIONS[activeFilter]}
                </p>
                <div className="mt-5 space-y-4">
                  {MARKET_SIGNALS.map((signal) => {
                    const Icon = signal.icon;

                    return (
                      <div key={signal.label} className="flex items-start gap-3">
                        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 text-white">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-950">{signal.value}</div>
                          <p className="mt-1 text-sm leading-6 text-gray-600">{signal.note}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[30px] border border-dashed border-gray-300 bg-white/60 p-6 backdrop-blur-xl">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 text-gray-500" />
                  <p className="text-sm leading-6 text-gray-700">
                    Keep browsing if it helps you learn your taste, but treat the cards above as decision prompts, not just prettier listings.
                  </p>
                </div>
              </div>
            </aside>
          </section>
        </main>
      </div>

      {selectedProperty && (
        <DrawerContent className="w-full border-l border-gray-200 bg-[#fcfaf4] sm:max-w-xl">
          <DrawerHeader className="border-b border-gray-200 px-6 pb-5 pt-6">
            <div
              className={`mb-4 w-fit rounded-full border px-3 py-1.5 text-xs font-medium ${VERDICT_STYLES[selectedProperty.verdictTone].chip}`}
            >
              {selectedProperty.verdict}
            </div>
            <DrawerTitle className="text-2xl tracking-tight text-gray-950">
              {selectedProperty.address}
            </DrawerTitle>
            <DrawerDescription className="max-w-md leading-6 text-gray-600">
              {selectedProperty.reason}
            </DrawerDescription>
          </DrawerHeader>

          <div className="overflow-y-auto px-6 py-6">
            <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="relative h-56">
                <img
                  src={selectedProperty.imageUrl}
                  alt={`${selectedProperty.address}, ${selectedProperty.suburb}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-white/70">
                      Supporting score
                    </div>
                    <div className="mt-1 text-4xl tracking-tight text-white">
                      {selectedProperty.aiScore.toFixed(1)}
                    </div>
                  </div>
                  <Badge className={`rounded-full border px-3 py-1.5 backdrop-blur-md hover:bg-white/14 ${VERDICT_STYLES[selectedProperty.verdictTone].badge}`}>
                    {selectedProperty.recommendation}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-gray-200 bg-[#fffdf8] p-5 text-sm text-gray-700">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Guide
                  </div>
                  <div className="mt-1 font-medium text-gray-950">
                    {selectedProperty.price}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Type
                  </div>
                  <div className="mt-1 font-medium text-gray-950">
                    {selectedProperty.propertyType}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Bedrooms
                  </div>
                  <div className="mt-1">{selectedProperty.bedrooms} bed</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Location
                  </div>
                  <div className="mt-1">{selectedProperty.suburb}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-[28px] border border-gray-200 bg-white p-5">
              <div className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gray-400">
                <MapPin className="h-4 w-4" />
                Brick AI highlights
              </div>
              <div className="space-y-3">
                {selectedProperty.insights.map((insight) => (
                  <div
                    key={insight}
                    className="flex items-start gap-3 text-sm leading-6 text-gray-700"
                  >
                    <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-950 text-white">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DrawerFooter className="border-t border-gray-200 bg-[#fcfaf4] px-6 py-5">
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => toggleSaved(selectedProperty.id)}
                className="rounded-full border-gray-300"
              >
                <Heart className="mr-2 h-4 w-4" />
                {savedIds.includes(selectedProperty.id) ? "Saved" : "Save"}
              </Button>
              <DrawerClose asChild>
                <Button className="rounded-full bg-gray-950 text-white hover:bg-gray-800">
                  Close
                </Button>
              </DrawerClose>
            </div>
          </DrawerFooter>
        </DrawerContent>
      )}
    </Drawer>
  );
}
