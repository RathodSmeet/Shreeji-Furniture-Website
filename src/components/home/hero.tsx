"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

import { slides } from "@/lib/content";
import { site } from "@/lib/site";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const playing = choice ?? !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setSlide((n) => (n + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <section className="flex flex-wrap items-center gap-12 bg-teal px-5 pt-6 pb-12 text-ground md:px-[clamp(20px,5vw,72px)] md:pt-14 md:pb-22">
      <div className="flex min-w-0 flex-[1_1_420px] animate-rise flex-col items-start gap-6">
        <p className="font-bold text-marigold">All types of wooden furniture, made to order in {site.location}</p>
        <h1 className="text-[clamp(44px,6.4vw,94px)] leading-[0.98] tracking-[-0.02em]">
          Furniture made to fit your space.
        </h1>
        <p className="max-w-[480px] text-lg opacity-90">
          Beds, wardrobes, modular kitchens, TV units, doors and temples. Tell us the room and the size, and we
          build it in wood.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a href="#enquire" className="rounded-full bg-marigold px-[30px] py-4 font-bold text-ink transition-transform hover:-translate-y-0.5">
            Start an enquiry
          </a>
          <a href="#rooms" className="rounded-full border-2 border-ground px-7 py-3.5 font-bold transition-transform hover:-translate-y-0.5">
            See design ideas
          </a>
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-3.5">
        <div className="relative aspect-4/3 overflow-hidden rounded-t-[min(240px,40vw)] rounded-b-[28px] bg-teal-light">
          {slides.map((item, n) => (
            <Image
              key={item.name}
              src={item.image}
              alt={n === slide ? item.alt : ""}
              fill
              preload={n === 0}
              sizes="(min-width: 990px) 50vw, 100vw"
              className={`object-cover transition-[opacity,transform] duration-900 ${n === slide ? "scale-106 opacity-100" : "scale-100 opacity-0"}`}
            />
          ))}
        </div>
        <div className="relative flex flex-wrap gap-2.5 pr-16 md:pr-0">
          {slides.map((item, n) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={n === slide}
              onClick={() => {
                setSlide(n);
                setChoice(false);
              }}
              className="min-h-11 cursor-pointer rounded-full bg-teal-light px-5 text-sm font-bold aria-pressed:bg-marigold aria-pressed:text-ink"
            >
              {item.name}
            </button>
          ))}
          {/* Seen only by keyboard users: they need a way to stop the slides. */}
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            className="pointer-events-none absolute top-0 right-0 min-h-11 rounded-full border border-ground/40 bg-teal px-[18px] text-sm font-bold opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100"
          >
            {playing ? "Pause slides" : "Play slides"}
          </button>
        </div>
      </div>
    </section>
  );
}
