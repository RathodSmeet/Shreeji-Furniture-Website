"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";

import type { Service } from "@/sanity/content";

export function Services({ services }: { services: Service[] }) {
  const [chosen, setActive] = useState(0);
  // The list can get shorter when content is refreshed.
  const active = chosen < services.length ? chosen : 0;

  // On phones the picture above closes, so keep the tapped name where the finger is.
  function choose(n: number, button: HTMLButtonElement) {
    const before = button.getBoundingClientRect().top;
    flushSync(() => setActive(n));
    window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: "instant" });
  }

  const picture = (service: Service, shape: string) => (
    <div className={`relative overflow-hidden ${shape}`}>
      <Image src={service.image} alt={service.name} fill sizes="(min-width: 900px) 50vw, 100vw" className="object-cover" />
    </div>
  );

  return (
    <section className="flex flex-col gap-4 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-14 bg-white px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex min-w-0 flex-col gap-2 min-[900px]:flex-[1_1_380px]">
        <h2 className="mb-5 text-[clamp(34px,4.4vw,60px)]">Our services</h2>
        {services.map((service, n) => (
          <div key={service.name}>
            <button
              type="button"
              aria-pressed={n === active}
              onClick={(event) => choose(n, event.currentTarget)}
              className="w-full cursor-pointer rounded-[20px] bg-ground px-6 py-[18px] text-left transition-colors aria-pressed:bg-teal aria-pressed:text-ground"
            >
              <span className="block font-display text-2xl font-extrabold md:text-[28px]">{service.name}</span>
              <span className="block">{service.line}</span>
            </button>
            {n === active && <div className="min-[900px]:hidden">{picture(service, "mt-2 aspect-4/3 rounded-[20px]")}</div>}
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-col gap-4 min-[900px]:flex-[1_1_360px]">
        <div className="hidden min-[900px]:block">{picture(services[active], "aspect-4/5 rounded-[28px]")}</div>
        <Link href="/services" className="self-start py-2.5 font-bold text-teal underline">
          More about our services
        </Link>
      </div>
    </section>
  );
}
