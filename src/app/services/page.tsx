import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <div className="flex flex-1 flex-col items-start justify-center gap-6 px-5 py-24 md:px-[clamp(20px,5vw,72px)]">
      <h1 className="text-5xl sm:text-7xl">Services</h1>
      <p className="max-w-md text-lg">This page is being built.</p>
    </div>
  );
}
