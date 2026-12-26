import type { Metadata } from "next";

import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/manrope";
import "@fontsource/noto-sans-gujarati/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreeji Furniture",
  description: "Custom wooden furniture, made to order. Enquire on WhatsApp or email.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
