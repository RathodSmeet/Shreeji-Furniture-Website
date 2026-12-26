"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Service } from "@/sanity/content";

export function Services({ services }: { services: Service[] }) {
  const [chosen, setActive] = useState(0);
  // The list can get shorter when content is refreshed.
  const active = chosen < services.length ? chosen : 0;

  return (
    <section className="flex flex-wrap items-start gap-14 bg-white px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-2">
        <h2 className="mb-5 text-[clamp(34px,4.4vw,60px)]">Our services</h2>
        {services.map((service, n) => (
          <button
            key={service.name}
            type="button"
            aria-pressed={n === active}
            onClick={() => setActive(n)}
            className="cursor-pointer rounded-[20px] bg-ground px-6 py-[18px] text-left transition-colors aria-pressed:bg-teal aria-pressed:text-ground"
          >
            <span className="block font-display text-2xl font-extrabold md:text-[28px]">{service.name}</span>
            <span className="block">{service.line}</span>
          </button>
        ))}
      </div>
      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
        <div className="relative aspect-4/5 overflow-hidden rounded-[28px]">
          <Image
            src={services[active].image}
            alt={services[active].name}
            fill
            sizes="(min-width: 990px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Link href="/services" className="self-start py-2.5 font-bold text-teal underline">
          More about our services
        </Link>
      </div>
    </section>
  );
}
