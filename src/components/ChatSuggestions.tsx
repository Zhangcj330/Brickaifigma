"use client";

const SUGGESTIONS = [
  "What can I ask you to do?",
  "Which suburbs match my budget and commute?",
  "What projects should I be concerned about right now?",
];

interface ChatSuggestionsProps {
  onSuggestionClick: (prompt: string) => void;
}

export function ChatSuggestions({ onSuggestionClick }: ChatSuggestionsProps) {
  return (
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
  );
}
