import { steps } from "@/lib/content";

export function Process() {
  return (
    <section className="flex flex-col gap-9 px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <h2 className="text-[clamp(34px,4.4vw,60px)]">From message to fitted</h2>
      <ol className="grid gap-[18px] sm:grid-cols-2 min-[1100px]:grid-cols-4">
        {steps.map((step, n) => (
          <li key={step.title} className="flex flex-col gap-3 rounded-3xl bg-mint p-7">
            <span aria-hidden="true" className="font-display text-5xl font-extrabold text-terracotta">
              {n + 1}
            </span>
            <h3 className="font-sans text-xl leading-snug font-bold">{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
