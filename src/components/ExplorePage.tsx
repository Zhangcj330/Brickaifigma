"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  FileText,
  Heart,
  Landmark,
  MapPin,
  MessageCircle,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrainFront,
  TrendingUp,
  Trees,
  Waves,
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

interface ExploreProperty {
  id: string;
  suburb: string;
  price: string;
  imageUrl: string;
  propertyType: string;
  bedrooms: number;
  aiScore: number;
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
    suburb: "Brunswick, VIC",
    price: "Guide $750k",
    imageUrl:
      "https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBleHRlcmlvcnxlbnwxfHx8fDE3NjIzMjY4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Apartment",
    bedrooms: 2,
    aiScore: 8.4,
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
    suburb: "Kew, VIC",
    price: "Guide $1.35M",
    imageUrl:
      "https://images.unsplash.com/photo-1564703048291-bcf7f001d83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjIzNDQxMTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "House",
    bedrooms: 4,
    aiScore: 8.8,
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
    suburb: "South Yarra, VIC",
    price: "Guide $920k",
    imageUrl:
      "https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjB0b3duaG91c2V8ZW58MXx8fHwxNzYyMjYwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Townhouse",
    bedrooms: 2,
    aiScore: 8.1,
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
    suburb: "Footscray, VIC",
    price: "Guide $520k",
    imageUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjIzNDQyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Unit",
    bedrooms: 2,
    aiScore: 8.9,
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
    suburb: "Mooloolaba, QLD",
    price: "Guide $825k",
    imageUrl:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGFwYXJ0bWVudCUyMGJhbGNvbnl8ZW58MXx8fHwxNzYyMzQ0MjQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Apartment",
    bedrooms: 2,
    aiScore: 8.5,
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
    suburb: "Brighton, VIC",
    price: "Guide $950k",
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MjM0NDI2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    propertyType: "Villa",
    bedrooms: 2,
    aiScore: 8.7,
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

const MARKET_SIGNALS = [
  {
    icon: Sparkles,
    label: "AI shortlist",
    value: "18 homes",
    note: "ranked to your current preferences",
  },
  {
    icon: TrainFront,
    label: "Transit fit",
    value: "7 strong matches",
    note: "under 10 minutes to rail or tram",
  },
  {
    icon: ShieldCheck,
    label: "Low-risk picks",
    value: "5 homes",
    note: "cleaner risk and maintenance profile",
  },
] as const;

const FILTER_DESCRIPTIONS = {
  "Best match": "Balanced across liveability, value, and risk.",
  "Investor value": "Leaning into yield support and pragmatic entry points.",
  "Lifestyle fit": "Prioritising emotional quality, amenity, and neighbourhood feel.",
  "Near transit": "Favouring rail, tram, and low-friction daily movement.",
} as const;

const WATCHLIST_PULSE = [
  {
    suburb: "Footscray",
    note: "value conversations rising fast",
    delta: "+18%",
  },
  {
    suburb: "Brunswick",
    note: "steady renter demand signal",
    delta: "+12%",
  },
  {
    suburb: "Mooloolaba",
    note: "lifestyle-led saves climbing",
    delta: "+11%",
  },
] as const;

const SIDEBAR_ITEMS = [
  {
    id: "for-you",
    label: "For you",
    description: "AI-ranked recommendations",
    icon: Sparkles,
  },
  {
    id: "preference",
    label: "Preference",
    description: "Tune search priorities",
    icon: SlidersHorizontal,
  },
  {
    id: "saved-property",
    label: "Saved property",
    description: "Homes you want to revisit",
    icon: Heart,
  },
  {
    id: "alerts",
    label: "Alerts",
    description: "Price moves and new matches",
    icon: Bell,
  },
  {
    id: "finance",
    label: "Finance",
    description: "Budget and borrowing context",
    icon: Landmark,
  },
  {
    id: "docs",
    label: "Docs",
    description: "Reports and saved files",
    icon: FileText,
  },
] as const;

export function ExplorePage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FEED_FILTERS)[number]>("Best match");
  const [savedIds, setSavedIds] = useState<string[]>(["4"]);
  const [selectedProperty, setSelectedProperty] =
    useState<ExploreProperty | null>(null);
  const [activeSidebarItem, setActiveSidebarItem] =
    useState<(typeof SIDEBAR_ITEMS)[number]["id"]>("for-you");

  const toggleSaved = (propertyId: string) => {
    setSavedIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId],
    );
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
                Logged in
              </div>
            }
          />
        </header>

        <main className="mx-auto max-w-7xl px-4 pb-10 md:px-7 md:pb-14">
          <section className="grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
              <div className="rounded-[30px] border border-white/80 bg-white/82 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Explore nav
                  </div>
                  <div className="rounded-full bg-gray-100 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-gray-500">
                    dashboard
                  </div>
                </div>
                <div className="mt-5 space-y-2">
                  {SIDEBAR_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSidebarItem === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSidebarItem(item.id)}
                        className={`flex w-full items-center gap-3 rounded-[22px] px-4 py-3 text-left transition ${
                          isActive
                            ? "bg-gray-950 text-white"
                            : "bg-white/80 text-gray-700 hover:bg-white"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${
                            isActive
                              ? "bg-white/14 text-white"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium">{item.label}</div>
                          <div
                            className={`text-xs ${
                              isActive ? "text-white/65" : "text-gray-500"
                            }`}
                          >
                            {item.description}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[30px] bg-gray-950 p-5 text-white shadow-[0_20px_70px_-34px_rgba(15,23,42,0.4)]">
                <div className="text-[11px] uppercase tracking-[0.28em] text-white/55">
                  Active section
                </div>
                <div className="mt-2 text-2xl tracking-tight">
                  {SIDEBAR_ITEMS.find((item) => item.id === activeSidebarItem)?.label}
                </div>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  {SIDEBAR_ITEMS.find((item) => item.id === activeSidebarItem)?.description}
                </p>
                <div className="mt-4 rounded-[20px] border border-white/10 bg-white/6 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-white/55">
                    Current lens
                  </div>
                  <div className="mt-2 text-lg tracking-tight">{activeFilter}</div>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {FILTER_DESCRIPTIONS[activeFilter]}
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] border border-white/80 bg-white/76 p-5 shadow-[0_18px_60px_-34px_rgba(15,23,42,0.22)] backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                    Watching now
                  </div>
                  <TrendingUp className="h-4 w-4 text-gray-500" />
                </div>
                <div className="mt-4 space-y-3">
                  {WATCHLIST_PULSE.map((item) => (
                    <div
                      key={item.suburb}
                      className="rounded-2xl border border-gray-200 bg-white/85 px-4 py-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-medium text-gray-950">
                          {item.suburb}
                        </div>
                        <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                          {item.delta}
                        </div>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] border border-white/80 bg-white/76 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Saved shortlist
                </div>
                <div className="mt-3 text-4xl tracking-tight text-gray-950">
                  {savedIds.length}
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  Homes you have flagged across Explore. Chat can use these to
                  compare tradeoffs and narrow a shortlist.
                </p>
              </div>

              <div className="rounded-[30px] border border-white/80 bg-white/76 p-6 shadow-[0_20px_70px_-34px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                <div className="grid gap-4">
                  {MARKET_SIGNALS.map((signal) => {
                    const Icon = signal.icon;
                    return (
                      <div key={signal.label} className="flex items-start gap-3">
                        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 text-white">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                            {signal.label}
                          </div>
                          <div className="mt-1 text-lg tracking-tight text-gray-950">
                            {signal.value}
                          </div>
                          <p className="mt-1 text-sm leading-6 text-gray-600">
                            {signal.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[30px] border border-dashed border-gray-300 bg-white/60 p-6 backdrop-blur-xl">
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Why this works
                </div>
                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <TrainFront className="mt-1 h-4 w-4 text-gray-500" />
                    <p className="text-sm leading-6 text-gray-700">
                      Commute-aware ranking boosts suburbs with rail, tram, and
                      daily convenience.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Trees className="mt-1 h-4 w-4 text-gray-500" />
                    <p className="text-sm leading-6 text-gray-700">
                      Lifestyle cues prioritise quiet streets, coastal access,
                      and neighbourhood feel where relevant.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Waves className="mt-1 h-4 w-4 text-gray-500" />
                    <p className="text-sm leading-6 text-gray-700">
                      AI score weights value, fit, and friction instead of just
                      surface listing quality.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-6 flex flex-wrap items-center gap-2">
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
                        alt={property.suburb}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/10" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

                      <div className="relative flex min-h-[640px] flex-col justify-between p-6 md:min-h-[720px] md:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            <Badge className="rounded-full border border-white/20 bg-white/14 px-3 py-1.5 text-white backdrop-blur-md hover:bg-white/14">
                              For you
                            </Badge>
                            <Badge className="rounded-full border border-white/20 bg-white/14 px-3 py-1.5 text-white backdrop-blur-md hover:bg-white/14">
                              {property.recommendation}
                            </Badge>
                          </div>
                          <div className="hidden rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/75 backdrop-blur-md md:block">
                            {property.momentum} suburb momentum
                          </div>
                        </div>

                        <div className="relative pr-0 md:pr-24">
                          <div className="max-w-2xl">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70">
                              <span className="font-medium text-white">
                                {property.price}
                              </span>
                              <span>{property.propertyType}</span>
                              <span>{property.bedrooms} bed</span>
                            </div>
                            <h3 className="mt-4 text-4xl tracking-tight text-white md:text-6xl">
                              {property.suburb}
                            </h3>
                            <p className="mt-4 max-w-xl text-base leading-7 text-white/78">
                              {property.summary}
                            </p>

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

                            <div className="mt-6 grid gap-3 md:grid-cols-2">
                              {property.insights.slice(0, 2).map((insight) => (
                                <div
                                  key={insight}
                                  className="rounded-[22px] border border-white/14 bg-white/10 p-4 backdrop-blur-md"
                                >
                                  <div className="flex items-start gap-3">
                                    <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white text-gray-950">
                                      <Sparkles className="h-3.5 w-3.5" />
                                    </div>
                                    <p className="text-sm leading-6 text-white/82">
                                      {insight}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-6 flex items-center gap-3 md:hidden">
                            <button
                              type="button"
                              onClick={() => toggleSaved(property.id)}
                              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/18 bg-white/12 text-white backdrop-blur-md"
                              aria-label={
                                isSaved ? "Remove from saved" : "Save property"
                              }
                            >
                              <Heart
                                className={`h-5 w-5 ${isSaved ? "fill-white text-white" : "text-white"}`}
                              />
                            </button>
                            <Button
                              variant="secondary"
                              onClick={() => setSelectedProperty(property)}
                              className="rounded-full border border-white/18 bg-white/12 px-5 text-white backdrop-blur-md hover:bg-white/18"
                            >
                              Open report
                              <ArrowUpRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="absolute bottom-8 right-6 hidden flex-col items-center gap-5 md:flex">
                          <div className="flex flex-col items-center gap-1 text-white">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/18 bg-white/12 text-xl font-medium backdrop-blur-md">
                              {property.aiScore.toFixed(1)}
                            </div>
                            <span className="text-[11px] uppercase tracking-[0.22em] text-white/70">
                              AI
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleSaved(property.id)}
                            className="flex flex-col items-center gap-2 text-white"
                            aria-label={
                              isSaved ? "Remove from saved" : "Save property"
                            }
                          >
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/18 bg-white/12 backdrop-blur-md">
                              <Heart
                                className={`h-5 w-5 ${isSaved ? "fill-white text-white" : "text-white"}`}
                              />
                            </div>
                            <span className="text-sm text-white/78">
                              {property.watchers}
                            </span>
                          </button>

                          <div className="flex flex-col items-center gap-2 text-white">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/18 bg-white/12 backdrop-blur-md">
                              <MessageCircle className="h-5 w-5" />
                            </div>
                            <span className="text-sm text-white/78">
                              {property.chatMentions}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProperty(property)}
                            className="flex flex-col items-center gap-2 text-white"
                          >
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/18 bg-white/12 backdrop-blur-md">
                              <ArrowUpRight className="h-5 w-5" />
                            </div>
                            <span className="text-sm text-white/78">
                              Open
                            </span>
                          </button>

                          <div className="flex flex-col items-center gap-2 text-white">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/18 bg-white/12 backdrop-blur-md">
                              <Share2 className="h-5 w-5" />
                            </div>
                            <span className="text-sm text-white/78">
                              Share
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>

              <div className="mt-6 rounded-[30px] border border-dashed border-gray-300 bg-white/60 p-6 backdrop-blur-xl">
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  Next step
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-700">
                  If this direction is right, I can push it further into a true
                  swipe-style experience with one-card-per-viewport, keyboard
                  navigation, and richer feed reactions.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {selectedProperty && (
        <DrawerContent className="w-full border-l border-gray-200 bg-[#fcfaf4] sm:max-w-xl">
          <DrawerHeader className="border-b border-gray-200 px-6 pb-5 pt-6">
            <DrawerTitle className="text-2xl tracking-tight text-gray-950">
              {selectedProperty.suburb}
            </DrawerTitle>
            <DrawerDescription className="max-w-md leading-6 text-gray-600">
              {selectedProperty.summary}
            </DrawerDescription>
          </DrawerHeader>

          <div className="overflow-y-auto px-6 py-6">
            <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="relative h-56">
                <img
                  src={selectedProperty.imageUrl}
                  alt={selectedProperty.suburb}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-white/70">
                      AI score
                    </div>
                    <div className="mt-1 text-4xl tracking-tight text-white">
                      {selectedProperty.aiScore.toFixed(1)}
                    </div>
                  </div>
                  <Badge className="rounded-full border border-white/20 bg-white/14 px-3 py-1.5 text-white backdrop-blur-md hover:bg-white/14">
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
