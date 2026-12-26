import type { Metadata } from "next";
import Image from "next/image";

import { KitchenOptions } from "@/components/services/kitchen-options";
import { site, whatsappLink } from "@/lib/site";
import { getContent } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Modular kitchens made to the size of your wall, and our other furniture services.",
};

const featured = "Modular kitchen";

export default async function ServicesPage() {
  const { services } = await getContent();
  const kitchen = services.find((service) => service.name === featured);

  return (
    <>
      <section className="flex flex-col gap-7 bg-white px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-24">
        <h1 className="animate-rise text-[clamp(46px,6vw,88px)]">Our services</h1>
        <p className="max-w-[560px] text-lg">Choose one to ask about it on WhatsApp. {site.serviceNote}</p>
        <ul className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.name}>
              <a
                href={whatsappLink(`Hello Shreeji Furniture, I want to ask about ${service.name.toLowerCase()}.`)}
                target="_blank"
                rel="noopener"
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-ground"
              >
                <span className="relative block h-[240px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-600 group-hover:scale-107"
                  />
                </span>
                <h2 className="px-5 pt-4 font-display text-xl">{service.name}</h2>
                <span className="px-5 pb-4 text-muted">{service.line}</span>
                <span className="sr-only">Ask on WhatsApp</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="kitchen" className="flex flex-wrap items-center gap-12 bg-teal px-5 py-14 text-ground md:px-[clamp(20px,5vw,72px)] md:py-24">
        <div className="flex min-w-0 flex-[1_1_400px] animate-rise flex-col items-start gap-[22px]">
          <h2 className="text-[clamp(46px,6vw,88px)]">{featured}</h2>
          <p className="max-w-[480px] text-lg">A kitchen planned around the way you cook, made to the exact size of your wall.</p>
          <a
            href={whatsappLink("Hello Shreeji Furniture, I want a modular kitchen.")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-marigold px-[30px] py-4 font-bold text-ink"
          >
            Ask about your kitchen
          </a>
        </div>
        <div className="relative aspect-5/4 w-full min-w-0 flex-[1.3_1_440px] overflow-hidden rounded-[240px_240px_28px_28px]">
          <Image
            src={kitchen?.image ?? "/images/rooms/kitchen.jpg"}
            alt="Modular kitchen"
            fill
            sizes="(min-width: 990px) 56vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <KitchenOptions />
    </>
  );
}
