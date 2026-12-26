import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa6";

import { ContactForm } from "@/components/contact/contact-form";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Shreeji Furniture on WhatsApp, by phone or by email.",
};

const cards = [
  { label: "WhatsApp", Icon: FaWhatsapp, value: site.phoneDisplay, href: whatsappLink(site.greeting), style: "bg-whatsapp text-white", external: true },
  { label: "Call", Icon: FaPhone, value: site.phoneDisplay, href: `tel:${site.phone}`, style: "bg-marigold text-ink" },
  { label: "Email", Icon: FaEnvelope, value: site.email, href: `mailto:${site.email}`, style: "bg-ground text-ink", size: "text-[clamp(20px,5.6vw,28px)] lg:text-2xl" },
];

export default function ContactPage() {
  return (
    <>
      <section className="flex flex-col gap-7 bg-teal px-5 py-14 text-ground md:px-[clamp(20px,5vw,72px)] md:py-24">
        <h1 className="animate-rise text-[clamp(46px,6vw,88px)]">Let us talk furniture.</h1>
        <p className="max-w-[560px] text-lg">Send a photo of your room on WhatsApp, or write to us below.</p>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-[18px]">
          {cards.map((card) => (
            <li key={card.label}>
              <a
                href={card.href}
                {...(card.external ? { target: "_blank", rel: "noopener" } : {})}
                className={`flex h-full flex-col gap-2.5 rounded-[28px] p-[30px] ${card.style}`}
              >
                <span className="flex items-center gap-2.5 font-bold">
                  <card.Icon aria-hidden className="size-5" />
                  {card.label}
                </span>
                <span className={`font-display leading-tight font-extrabold wrap-anywhere ${card.size ?? "text-[28px]"}`}>
                  {card.value.split("@").map((part, n) => (
                    <Fragment key={part}>
                      {n > 0 && (
                        <>
                          <wbr />@
                        </>
                      )}
                      {part}
                    </Fragment>
                  ))}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-wrap items-start gap-12 px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-24">
        <ContactForm />
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
          <div className="flex flex-col gap-1.5 rounded-[28px] bg-white p-7">
            <h2 className="text-[28px]">We come to you</h2>
            <p>{site.serviceNote} Send us a message to arrange a visit for measurements.</p>
          </div>
          <div className="relative h-[280px] overflow-hidden rounded-[28px] md:h-[420px]">
            <Image src="/images/workshop.jpg" alt="Hand plane and wood shavings on a workbench" fill sizes="(min-width: 990px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
