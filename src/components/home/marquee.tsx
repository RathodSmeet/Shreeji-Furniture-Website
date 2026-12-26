"use client";

import { useState } from "react";

import { categories } from "@/lib/content";

export function Marquee() {
  const [paused, setPaused] = useState(false);
  const line = `${categories.join(" ✦ ")} ✦`;

  return (
    <div className="flex items-center bg-marigold text-ink">
      <p className="sr-only">We make furniture for: {categories.join(", ")}.</p>
      <div aria-hidden="true" className="min-w-0 flex-1 overflow-hidden py-3.5 whitespace-nowrap">
        <div
          className={`inline-flex animate-marquee font-display text-[28px] font-extrabold ${paused ? "[animation-play-state:paused]" : ""}`}
        >
          <span className="pr-9">{line}</span>
          <span className="pr-9">{line}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="mx-3 min-h-11 shrink-0 cursor-pointer rounded-full border-2 border-ink px-4 text-sm font-bold motion-reduce:hidden"
      >
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> moving text</span>
      </button>
    </div>
  );
}
