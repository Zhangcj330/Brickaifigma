import { useState } from "react";
import { Send } from "lucide-react";
import logoImage from "figma:asset/779211cf21518e8617b11ebf5f3cab81d77ce824.png";
import { AuthPage } from "./components/AuthPage";
import { ChatInterface } from "./components/ChatInterface";
import { ProfilePage } from "./components/ProfilePage";
import { DesignSystem } from "./components/DesignSystem";
import { SwipeablePropertyCards } from "./components/SwipeablePropertyCards";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type VariantConfig = {
  label: string;
  heading: string;
  subheading: string;
  placeholder: string;
  summary: string;
  background: {
    base: string;
    overlay: string;
  };
  conversation: ChatMessage[];
};

const VARIANTS: Record<string, VariantConfig> = {
  aurora: {
    label: "AUSTRALIAN PROPERTY INTELLIGENCE",
    heading:
      "Discover Australian property with Brick AI's Property Agent",
    subheading:
      "Talk naturally about your property goals and let AI instantly surface Australian recommendations tuned to price, commute, lifestyle, and more.",
    placeholder:
      "Ask Brick AI for the home you want, e.g. find a coastal townhouse near a good primary school.",
    summary:
      "Brick AI blends Australian listings, market signals, and your preferences to refine every recommendation.",
    background: {
      base: "bg-gradient-to-b from-blue-50 via-white to-emerald-50",
      overlay:
        "bg-[radial-gradient(circle_at_top,_rgba(74,95,255,0.08),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(92,255,211,0.08),_transparent_45%)]",
    },
    conversation: [
      {
        role: "user",
        content:
          "I'm after a two-bedroom in Melbourne around AUD 1.2M with an easy CBD commute.",
      },
      {
        role: "assistant",
        content:
          "No worries. Brunswick, Richmond, and South Yarra match the budget and have frequent train and tram links. Do you prefer an apartment or townhouse?",
      },
      {
        role: "user",
        content:
          "Apartment would be great - gym and secure parking are on my wishlist.",
      },
    ],
  },
  dusk: {
    label: "INVESTOR MODE",
    heading:
      "Find Australian suburbs that match your investment thesis",
    subheading:
      "Brief Brick AI on yield targets, vacancy tolerance, and tenant profile. We surface suburbs with the right momentum, transport, and amenities to match.",
    placeholder:
      "e.g. recommend a Perth suburb with 4% yield and new rail connections.",
    summary:
      "Brick AI scans council plans, transport projects, and sales history to shortlist properties aligned with your strategy.",
    background: {
      base: "bg-gradient-to-b from-orange-50 via-white to-amber-50",
      overlay:
        "bg-[radial-gradient(circle_at_top,_rgba(255,148,74,0.12),_transparent_52%),radial-gradient(circle_at_bottom,_rgba(255,191,105,0.1),_transparent_50%)]",
    },
    conversation: [
      {
        role: "user",
        content:
          "Show me Adelaide townhouses around AUD 850k with strong rental demand.",
      },
      {
        role: "assistant",
        content:
          "Consider Prospect and Norwood - low vacancy, tram access, and renovated stock. Want to prioritise newer builds or character homes?",
      },
      {
        role: "user",
        content:
          "Character homes with recent upgrades would be ideal.",
      },
    ],
  },
  coastal: {
    label: "COASTAL LIFESTYLE CURATION",
    heading: "Design your Australian sea-change with Brick AI",
    subheading:
      "Describe the beach lifestyle you're chasing and Brick AI filters coastal towns by commute, community vibe, and hidden local gems.",
    placeholder:
      "e.g. find a Gold Coast apartment under AUD 900k near surf breaks and cafes.",
    summary:
      "Brick AI weighs school ratings, beach access, and local culture to craft a shortlist without hours of scrolling.",
    background: {
      base: "bg-gradient-to-b from-cyan-50 via-white to-blue-50",
      overlay:
        "bg-[radial-gradient(circle_at_top,_rgba(76,201,240,0.12),_transparent_58%),radial-gradient(circle_at_bottom,_rgba(129,236,236,0.1),_transparent_48%)]",
    },
    conversation: [
      {
        role: "user",
        content:
          "Looking for a Sunshine Coast apartment under AUD 950k, walkable to the beach and markets.",
      },
      {
        role: "assistant",
        content:
          "Mooloolaba and Alexandra Headland tick the boxes - boardwalk access, Sunday markets, and strong rental demand. Do you need pet-friendly bylaws?",
      },
      {
        role: "user",
        content:
          "Yes, pet-friendly please, plus secure bike storage.",
      },
    ],
  },
};

export default function App() {
  const [message, setMessage] = useState("");
  const [currentView, setCurrentView] = useState<
    "home" | "chat" | "auth" | "profile" | "design" | "swipe"
  >("home");
  const [variantKey] = useState<keyof typeof VARIANTS>(() => {
    const keys = Object.keys(VARIANTS) as Array<
      keyof typeof VARIANTS
    >;
    const randomIndex = Math.floor(Math.random() * keys.length);
    return keys[randomIndex];
  });
  const activeVariant = VARIANTS[variantKey];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    // Simulate navigation to chat
    setCurrentView("chat");
    console.log("Navigating to chat with message:", message);
  };

  const navigateToChat = () => {
    setCurrentView("chat");
  };

  const navigateToAuth = () => {
    setCurrentView("auth");
  };

  const navigateHome = () => {
    setCurrentView("home");
  };

  const navigateToProfile = () => {
    setCurrentView("profile");
  };

  const navigateToDesign = () => {
    setCurrentView("design");
  };

  const navigateToSwipe = () => {
    setCurrentView("swipe");
  };

  if (currentView === "auth") {
    return <AuthPage onBack={navigateHome} />;
  }

  if (currentView === "profile") {
    return <ProfilePage onBack={navigateHome} />;
  }

  if (currentView === "design") {
    return <DesignSystem onBack={navigateHome} />;
  }

  if (currentView === "swipe") {
    return <SwipeablePropertyCards onBack={navigateHome} />;
  }

  if (currentView === "chat") {
    return <ChatInterface onBack={navigateHome} initialMessage={message} />;
  }

  return (
    <div
      className={`relative min-h-screen overflow-hidden text-gray-900 ${activeVariant.background.base}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${activeVariant.background.overlay}`}
      />
      <header className="relative z-10 border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            onClick={navigateHome}
            className="flex items-center gap-2 text-sm tracking-wide text-gray-700 transition hover:text-gray-900"
          >
            <img
              src={logoImage}
              alt="Brick AI logo"
              className="h-24 w-auto"
            />
          </button>
          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={navigateToAuth}
              className="rounded-full border border-gray-300 px-4 py-1.5 text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              Sign in
            </button>
            <button
              onClick={navigateToSwipe}
              className="rounded-full border border-gray-300 px-4 py-1.5 text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              Swipe Mode
            </button>
            <button
              onClick={navigateToProfile}
              className="rounded-full border border-gray-300 px-4 py-1.5 text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              Profile
            </button>
            <button
              onClick={navigateToDesign}
              className="rounded-full border border-gray-300 px-4 py-1.5 text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              Design System
            </button>
            <button
              onClick={navigateToChat}
              className="rounded-full bg-gray-900 px-4 py-1.5 font-medium text-white transition hover:bg-gray-800"
            >
              Try the chat
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center">
        <div className="mx-auto max-w-3xl px-6 pt-24 text-center sm:pt-28">
          <div className="inline-flex items-center rounded-full border border-gray-200 bg-white/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-gray-600 backdrop-blur-sm">
            {activeVariant.label}
          </div>
          <h1 className="mt-6 tracking-tight text-gray-900 sm:text-5xl">
            {activeVariant.heading}
          </h1>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">
            {activeVariant.subheading}
          </p>
        </div>

        <section className="mx-auto mt-16 w-full max-w-3xl px-4">
          <div className="rounded-3xl border border-gray-200 bg-white/80 p-6 shadow-[0_20px_70px_-15px_rgba(0,0,0,0.1)] backdrop-blur-xl sm:p-8">
            <div className="flex flex-col gap-6">
              {activeVariant.conversation.map(
                (messageItem, index) => (
                  <div
                    key={index}
                    className={`flex ${messageItem.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl border px-4 py-3 text-sm leading-6 sm:text-base ${
                        messageItem.role === "user"
                          ? "border-gray-900 bg-gray-900 text-white"
                          : "border-gray-200 bg-gray-50 text-gray-900"
                      }`}
                    >
                      {messageItem.content}
                    </div>
                  </div>
                ),
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-12 space-y-3"
            >
              <label
                htmlFor="landing-chat-input"
                className="text-[10px] uppercase tracking-[0.35em] text-gray-500"
              >
                Start chatting now
              </label>
              <div className="relative flex items-center rounded-2xl border border-gray-300 bg-white px-4 py-1.5">
                <input
                  id="landing-chat-input"
                  type="text"
                  value={message}
                  onChange={(event) =>
                    setMessage(event.target.value)
                  }
                  placeholder={activeVariant.placeholder}
                  className="h-14 w-full bg-transparent pr-12 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-base"
                  aria-label="Start your intelligent property conversation"
                />
                <button
                  type="submit"
                  className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-gray-800 disabled:bg-gray-300 disabled:text-gray-500"
                  disabled={!message.trim()}
                  aria-label="Send first message"
                >
                  <Send className="h-4 w-4 -translate-x-px" />
                </button>
              </div>
            </form>
          </div>

          <p className="mt-10 text-center text-xs text-gray-500">
            {activeVariant.summary}
          </p>
        </section>
      </main>

      <footer className="relative z-10 mt-24 border-t border-gray-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 text-xs text-gray-500">
          <span>
            © {new Date().getFullYear()} Brick AI Labs
          </span>
          <div className="flex items-center gap-6">
            <button
              onClick={navigateToAuth}
              className="hover:text-gray-700 transition"
            >
              Sign in
            </button>
            <button
              onClick={navigateToSwipe}
              className="hover:text-gray-700 transition"
            >
              Swipe Mode
            </button>
            <button
              onClick={navigateToDesign}
              className="hover:text-gray-700 transition"
            >
              Design System
            </button>
            <button
              onClick={navigateToChat}
              className="hover:text-gray-700 transition"
            >
              Product demo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}