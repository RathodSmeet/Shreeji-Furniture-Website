import { site } from "@/lib/site";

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
          <a className="underline" href={`tel:${site.phone}`}>
            {site.phoneDisplay}
          </a>
          <a className="break-all underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        <div className="flex max-w-[240px] flex-col gap-1">
          <h2 className="font-sans text-base leading-relaxed font-bold">On-site service</h2>
          <p>{site.serviceNote}</p>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-sans text-base leading-relaxed font-bold">Follow</h2>
          <a className="underline" href={site.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
          <a className="underline" href={site.facebook} target="_blank" rel="noopener">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
