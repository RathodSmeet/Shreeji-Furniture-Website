import Image from "next/image";

import { whatsappLink } from "@/lib/site";
import type { Room } from "@/sanity/content";

export function Rooms({ rooms }: { rooms: Room[] }) {
  return (
    <section id="rooms" className="flex flex-col gap-9 px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[clamp(34px,4.4vw,60px)]">Pick a room</h2>
        <p className="max-w-[420px] text-muted">
          Choose what you want made. Each photo starts your WhatsApp message for you.
        </p>
      </div>
      <ul className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-4 md:gap-[18px]">
        {rooms.map((room) => (
          <li key={room.name} className={room.size}>
            <a
              href={whatsappLink(`Hello Shreeji Furniture, I want to ask about ${room.name.toLowerCase()} furniture.`)}
              target="_blank"
              rel="noopener"
              className="group relative block size-full overflow-hidden rounded-3xl"
            >
              <Image
                src={room.image}
                alt={room.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-600 group-hover:scale-107"
              />
              <span className="absolute inset-x-3.5 bottom-3.5 flex flex-col rounded-2xl bg-white px-4 py-2.5">
                <span className="font-display text-[17px] font-extrabold md:text-[22px]">{room.name}</span>
                <span className="hidden text-sm text-muted md:block">{room.line}</span>
                <span className="sr-only">, ask on WhatsApp</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
