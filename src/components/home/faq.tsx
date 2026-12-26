import type { Faq as Question } from "@/sanity/content";

export function Faq({ faqs }: { faqs: Question[] }) {
  return (
    <section id="faq" className="flex flex-col gap-7 bg-ground px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-24">
      <h2 className="text-[clamp(34px,4.4vw,60px)]">Common questions</h2>
      <div className="flex max-w-[860px] flex-col gap-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-[20px] bg-white px-6 py-4">
            <summary className="min-h-8 cursor-pointer text-lg font-bold">{faq.question}</summary>
            <p className="pt-2 whitespace-pre-line text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
