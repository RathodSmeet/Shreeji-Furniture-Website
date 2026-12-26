import type { Metadata } from "next";

import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/manrope";
import "@fontsource/noto-sans-gujarati/600.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import { getContent } from "@/sanity/content";

import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Shreeji Furniture", template: "%s | Shreeji Furniture" },
  description: `Custom wooden furniture, made to order in ${site.location}. Enquire on WhatsApp or email.`,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { projects } = await getContent();

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-marigold px-5 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header hasWork={projects.length > 0} />
        <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <aside aria-label="Quick contact">
          <WhatsAppButton />
        </aside>
      </body>
    </html>
  );
}
