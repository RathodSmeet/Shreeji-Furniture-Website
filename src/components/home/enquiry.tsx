"use client";

import { useState } from "react";

import { site, whatsappLink } from "@/lib/site";

const items = [
  ["Full home", "full home furniture"], ["Bed", "a bed"],
  ["Wardrobe", "a wardrobe"], ["Kitchen", "a modular kitchen"], ["TV unit", "a TV unit"],
  ["Sofa", "a sofa"], ["Doors", "wooden doors"], ["Temple", "a home temple"], ["Study table", "a study table"],
  ["Repair work", "furniture repair"],
];

const times = [
  ["This month", "this month"],
  ["In 1 to 3 months", "in 1 to 3 months"],
  ["Just exploring", "later, I am just exploring"],
];

function Choices({ legend, options, value, onPick }: {
  legend: string;
  options: string[][];
  value: string;
  onPick: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map(([label, option]) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onPick(option)}
            className="min-h-11 cursor-pointer rounded-full border-2 border-white px-5 text-[15px] font-bold focus-visible:outline-white aria-pressed:bg-white aria-pressed:text-terracotta"
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Enquiry() {
  const [item, setItem] = useState(items[0][1]);
  const [time, setTime] = useState(times[0][1]);
  const message = `Hello Shreeji Furniture, I am looking for ${item}, ${time}. Can we talk?`;

  return (
    <section id="enquire" className="flex flex-wrap items-center gap-14 bg-terracotta px-5 py-14 text-white md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px]">
        <h2 className="text-[clamp(34px,4.4vw,60px)]">Write your enquiry in two taps</h2>
        <Choices legend="What do you need?" options={items} value={item} onPick={setItem} />
        <Choices legend="When?" options={times} value={time} onPick={setTime} />
      </div>
      <div className="flex max-w-[520px] min-w-0 flex-[1_1_360px] flex-col gap-[18px] rounded-[28px] bg-cream p-6 text-ink">
        <p className="font-bold">Your message preview</p>
        <p aria-live="polite" className="self-end rounded-[18px_18px_4px_18px] bg-[#d8f5c8] px-5 py-4 text-lg">
          {message}
        </p>
        <a href={whatsappLink(message)} target="_blank" rel="noopener" className="rounded-full bg-whatsapp p-4 text-center font-bold text-white">
          Send on WhatsApp
        </a>
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Furniture enquiry")}&body=${encodeURIComponent(message)}`} className="p-2 text-center font-bold underline">
          or send an email
        </a>
      </div>
    </section>
  );
}
