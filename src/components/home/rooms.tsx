import Image from "next/image";

import { PhotoViewer } from "@/components/photo-viewer";
import { whatsappLink } from "@/lib/site";
import type { Room } from "@/sanity/content";

/** Keeps the furniture in view where a wide tile crops the picture. */
const focus: Record<string, string> = { "TV unit": "md:object-bottom", Study: "md:object-[50%_70%]", "Living room": "md:object-[50%_80%]" };
/** The TV cabinet sits low in its picture, so that tile's name goes at the top. */
const labelAtTop = "TV unit";

const tile = "group relative block size-full cursor-pointer overflow-hidden rounded-3xl text-left";

function RoomTile({ room }: { room: Room }) {
  const message = `Hello Shreeji Furniture, I want to ask about ${room.name.toLowerCase()} furniture.`;
  const more = room.more ?? [];
  // The short line is shown on large tiles only, so small pictures stay visible.
  const large = room.size?.includes("col-span");
  const inside = (
    <>
      <Image
        src={room.image}
        alt={room.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className={`object-cover transition-transform duration-600 group-hover:scale-107 ${focus[room.name] ?? ""}`}
      />
      <span className={`absolute bottom-3 left-3 flex max-w-[calc(100%-24px)] flex-col rounded-2xl bg-white px-4 py-2 ${room.name === labelAtTop ? "md:top-3 md:bottom-auto" : ""}`}>
        <span className="font-display text-[17px] font-extrabold md:text-xl">{room.name}</span>
        {large && <span className="hidden text-sm text-muted md:block">{room.line}</span>}
        <span className="sr-only">{more.length ? ", see more photos" : ", ask on WhatsApp"}</span>
      </span>
    </>
  );

  return more.length ? (
    <PhotoViewer title={room.name} photos={[{ image: room.image, alt: room.alt }, ...more]} message={message} className={tile}>
      {inside}
    </PhotoViewer>
  ) : (
    <a href={whatsappLink(message)} target="_blank" rel="noopener" className={tile}>
      {inside}
    </a>
  );
}

export function Rooms({ rooms }: { rooms: Room[] }) {
  return (
    <section id="rooms" className="flex flex-col gap-9 px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[clamp(34px,4.4vw,60px)]">Pick a room</h2>
        <p className="max-w-[420px] text-muted">
          Pictures show design ideas. Choose one to ask about it.
        </p>
      </div>
      <ul className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-4 md:gap-[18px]">
        {rooms.map((room) => (
          <li key={room.name} className={room.size}>
            <RoomTile room={room} />
          </li>
        ))}
      </ul>
    </section>
  );
}
