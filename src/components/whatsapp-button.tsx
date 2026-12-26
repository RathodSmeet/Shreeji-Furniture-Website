import { site, whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(site.greeting)}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-20 z-50 flex size-15 animate-ring items-center justify-center rounded-full bg-whatsapp"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
      </svg>
    </a>
  );
}
