"use client";

import { useState } from "react";

import { whatsappLink } from "@/lib/site";

const parts = [
  ["Layout", "Straight, L-shaped, U-shaped or parallel, chosen to suit your room."],
  ["Material", "Plywood or board for the cabinets. We explain the difference and the cost."],
  ["Finish", "Laminate, veneer or paint, in matte or gloss."],
  ["Storage", "Drawers, corner units, tall units and racks where you need them."],
];

const tones = [
  ["Cream", "#efe6d2"],
  ["Marigold", "#f2a51a"],
  ["Terracotta", "#c9694e"],
  ["Teal", "#3f7f70"],
];

export function KitchenOptions() {
  const [open, setOpen] = useState(0);
  const [tone, setTone] = useState(0);
  const [toneName, colour] = tones[tone];

  return (
    <section className="flex flex-wrap items-start gap-12 px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-24">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px]">
        <h2 className="text-[clamp(32px,4vw,52px)]">What you can choose</h2>
        {parts.map(([name, text], n) => (
          <div key={name} className={`rounded-[20px] ${open === n ? "bg-teal text-ground" : "bg-white"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={open === n}
                aria-controls={`kitchen-part-${n}`}
                onClick={() => setOpen(n)}
                className="w-full cursor-pointer rounded-[20px] px-6 py-[18px] text-left text-2xl"
              >
                {name}
              </button>
            </h3>
            <p id={`kitchen-part-${n}`} hidden={open !== n} className="-mt-2 px-6 pb-[18px]">
              {text}
            </p>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 rounded-[28px] bg-white p-7">
        <h2 className="text-[28px]">Try a shutter colour</h2>
        <svg viewBox="0 0 400 260" role="img" aria-label={`Kitchen drawing with ${toneName.toLowerCase()} shutters`} className="h-auto w-full">
          <rect width="400" height="260" rx="20" fill="#e4ece8" />
          <g fill={colour} stroke="#14201c" strokeWidth="2">
            {[[30, 30, 80, 70], [115, 30, 80, 70], [285, 30, 85, 70], [30, 160, 85, 75], [120, 160, 85, 75], [210, 160, 75, 75], [290, 160, 80, 75]].map(([x, y, w, h]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="4" />
            ))}
          </g>
          <rect x="22" y="146" width="356" height="12" rx="3" fill="#14201c" />
          <path d="M250 146v-26q0-10 14-10" fill="none" stroke="#14201c" strokeWidth="5" />
          <path d="M215 30h60l10 34h-80z" fill="#fff" stroke="#14201c" strokeWidth="2" />
        </svg>
        <div role="group" aria-label="Shutter colour" className="flex flex-wrap gap-2.5">
          {tones.map(([name], n) => (
            <button
              key={name}
              type="button"
              aria-pressed={n === tone}
              onClick={() => setTone(n)}
              className="min-h-11 cursor-pointer rounded-full border-2 border-ink bg-white px-[18px] text-[15px] font-bold aria-pressed:bg-mint"
            >
              {name}
            </button>
          ))}
        </div>
        <a
          href={whatsappLink(`Hello Shreeji Furniture, I want a modular kitchen. I like the ${toneName.toLowerCase()} colour.`)}
          target="_blank"
          rel="noopener"
          className="rounded-full bg-whatsapp p-4 text-center font-bold text-white"
        >
          Send this colour on WhatsApp
        </a>
      </div>
    </section>
  );
}
