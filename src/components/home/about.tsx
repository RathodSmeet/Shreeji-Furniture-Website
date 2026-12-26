import Image from "next/image";

import type { About as AboutContent } from "@/sanity/content";

/** Shown once "About us" is published in the admin panel. */
export function About({ about }: { about: AboutContent | null }) {
  if (!about) return null;

  return (
    <section id="about" className="flex flex-wrap items-center gap-12 bg-white px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
        <h2 className="text-[clamp(34px,4.4vw,60px)]">{about.title}</h2>
        <p className="text-lg whitespace-pre-line">{about.text}</p>
      </div>
      {about.image && (
        <div className="relative aspect-4/3 min-w-0 flex-[1_1_340px] overflow-hidden rounded-[28px]">
          <Image src={about.image} alt="" fill sizes="(min-width: 990px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
    </section>
  );
}
