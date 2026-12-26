"use client";

import { useState } from "react";

import { categories } from "@/lib/content";

export function Marquee() {
  const [paused, setPaused] = useState(false);
  const line = `${categories.join(" ✦ ")} ✦`;

  return (
    <div className="relative flex items-center bg-marigold text-ink">
      <p className="sr-only">We make furniture for: {categories.join(", ")}.</p>
      {/* A tap or click stops the strip. Mouse users can also just rest the pointer on it. */}
      <div
        aria-hidden="true"
        onClick={() => setPaused(!paused)}
        className="group min-w-0 flex-1 overflow-hidden py-3.5 whitespace-nowrap"
      >
        <div
          className={`inline-flex animate-marquee font-display text-[28px] font-extrabold group-hover:[animation-play-state:paused] ${paused ? "[animation-play-state:paused]" : ""}`}
        >
          <span className="pr-9">{line}</span>
          <span className="pr-9">{line}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="pointer-events-none absolute right-3 min-h-11 rounded-full border-2 border-ink bg-marigold px-4 text-sm font-bold opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100 motion-reduce:hidden"
      >
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> moving text</span>
      </button>
    </div>
  );
}
