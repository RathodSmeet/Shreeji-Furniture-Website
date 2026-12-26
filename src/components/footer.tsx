import { FaEnvelope, FaFacebook, FaInstagram, FaPhone } from "react-icons/fa6";

import { site } from "@/lib/site";

const link = "flex min-h-8 items-center gap-2.5";

export function Footer() {
  return (
    <footer className="bg-teal px-5 pt-14 pb-28 text-ground md:px-[clamp(20px,5vw,72px)]">
      <div className="flex flex-wrap justify-between gap-8">
        <div className="flex flex-col gap-1.5">
          <p className="font-display text-[32px] font-extrabold">{site.name}</p>
          <p lang="gu" className="font-gujarati text-marigold">
            {site.gujaratiName}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-sans text-base leading-relaxed font-bold">Contact</h2>
          <a className={link} href={`tel:${site.phone}`}>
            <FaPhone aria-hidden className="shrink-0 text-marigold" />
            <span className="underline">{site.phoneDisplay}</span>
          </a>
          <a className={link} href={`mailto:${site.email}`}>
            <FaEnvelope aria-hidden className="shrink-0 text-marigold" />
            <span className="break-all underline">{site.email}</span>
          </a>
        </div>

        <div className="flex max-w-[240px] flex-col gap-1">
          <h2 className="font-sans text-base leading-relaxed font-bold">On-site service</h2>
          <p>{site.serviceNote}</p>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-sans text-base leading-relaxed font-bold">Follow</h2>
          <a className={link} href={site.instagram} target="_blank" rel="noopener">
            <FaInstagram aria-hidden className="shrink-0 text-marigold" />
            <span className="underline">Instagram</span>
          </a>
          <a className={link} href={site.facebook} target="_blank" rel="noopener">
            <FaFacebook aria-hidden className="shrink-0 text-marigold" />
            <span className="underline">Facebook</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
