import type { Review } from "@/lib/content";

import { ReviewForm } from "./review-form";

export function Reviews({ reviews }: { reviews: Review[] }) {
  return (
    <section id="reviews" className="flex flex-col gap-9 bg-white px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <h2 className="text-[clamp(34px,4.4vw,60px)]">
        {reviews.length > 0 ? "What our clients say" : "Worked with us?"}
      </h2>
      {reviews.length > 0 && (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-[18px]">
          {reviews.map((review) => (
            <li key={`${review.name}-${review.text}`} className="flex flex-col gap-3.5 rounded-3xl bg-ground p-7">
              <p className="text-[22px] tracking-[3px] text-terracotta">
                <span aria-hidden="true">{"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}</span>
                <span className="sr-only">{review.rating} out of 5 stars</span>
              </p>
              <p className="text-lg">{review.text}</p>
              <p className="font-bold">{[review.name, review.town].filter(Boolean).join(", ")}</p>
            </li>
          ))}
        </ul>
      )}
      <ReviewForm />
    </section>
  );
}
