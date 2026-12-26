"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { FaPhone } from "react-icons/fa6";

import { navLinks, site, whatsappLink } from "@/lib/site";

export function Header({ hasWork }: { hasWork: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const links = (className: string) =>
    (hasWork ? [{ label: "Our work", href: "/#work" }, ...navLinks] : navLinks).map((link) => (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`${className} font-semibold underline-offset-8 hover:underline aria-[current=page]:text-marigold aria-[current=page]:underline`}
        >
          {link.label}
        </Link>
      </li>
    ));

  return (
    <header
      className="bg-teal text-ground"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="flex items-center justify-between gap-3 px-5 py-4 md:px-[clamp(20px,5vw,72px)]">
        <Link href="/" onClick={() => setOpen(false)} className="flex flex-col leading-tight">
          <span className="font-display text-[22px] font-extrabold">{site.name}</span>
          <span lang="gu" className="font-gujarati text-[13px] text-marigold">
            {site.gujaratiName}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-9">{links("")}</ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(site.greeting)}
            target="_blank"
            rel="noopener"
            className="hidden rounded-full bg-marigold px-[22px] py-[11px] font-bold whitespace-nowrap text-ink transition-transform hover:-translate-y-0.5 min-[520px]:block"
          >
            WhatsApp us
          </a>
          <a href={`tel:${site.phone}`} aria-label="Call us" className="flex size-11 items-center justify-center rounded-full bg-teal-light md:hidden">
            <FaPhone aria-hidden />
          </a>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="min-h-11 min-w-20 cursor-pointer rounded-full border-2 border-ground px-4 font-bold md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-teal-light px-5 py-3 md:hidden">
        <ul className="flex flex-col">{links("block py-3 text-lg")}</ul>
      </nav>
    </header>
  );
}
