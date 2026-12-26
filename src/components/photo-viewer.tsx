"use client";

import Image from "next/image";
import { useId, useRef, type ReactNode } from "react";

import { whatsappLink } from "@/lib/site";
import type { Photo } from "@/sanity/content";

/** A tile that opens its photos in a window, with a WhatsApp button below them. */
export function PhotoViewer({
  title,
  photos,
  message,
  className,
  children,
}: {
  title: string;
  photos: Photo[];
  message: string;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className={className}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={heading}
        // A click on the dimmed area around the window closes it.
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[90dvh] w-[min(900px,calc(100%-24px))] overflow-y-auto rounded-3xl bg-ground p-0 text-ink backdrop:bg-ink/70"
      >
        <div className="p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 id={heading} className="text-[28px]">{title}</h3>
            <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 cursor-pointer rounded-full border-2 border-ink px-5 font-bold">
              Close
            </button>
          </div>
          <ul className="mt-4 flex flex-col gap-3">
            {photos.map((photo) => (
              <li key={photo.image} className="relative aspect-4/3">
                <Image src={photo.image} alt={photo.alt} fill sizes="900px" className="rounded-2xl object-contain" />
              </li>
            ))}
          </ul>
          <a href={whatsappLink(message)} target="_blank" rel="noopener" className="mt-4 block rounded-full bg-whatsapp p-4 text-center font-bold text-white">
            Ask about this on WhatsApp
          </a>
        </div>
      </dialog>
    </>
  );
}
