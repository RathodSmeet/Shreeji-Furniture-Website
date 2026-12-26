"use client";

import { useState, type FormEvent } from "react";

import { whatsappLink } from "@/lib/site";

const field = "mt-1.5 block min-h-12 w-full rounded-[14px] border-2 border-muted bg-white px-4 py-2.5 font-normal";

export function ReviewForm() {
  const [rating, setRating] = useState(5);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const who = [value("name"), value("town")].filter(Boolean).join(", ");
    const message = `Review for Shreeji Furniture\nRating: ${rating} out of 5\n${value("review")}\nFrom: ${who}\nYou may show this on your website.`;
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  return (
    <div className="flex flex-wrap gap-9 rounded-[28px] bg-mint p-5 md:p-12">
      <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-3">
        <h3 className="text-[32px]">Write a review</h3>
        <p>
          Worked with us? Tell others how it went. Your review opens in WhatsApp, and we check it before it
          appears on the site.
        </p>
      </div>
      <form onSubmit={send} className="flex min-w-0 flex-[2_1_420px] flex-col gap-4">
        <div className="flex flex-wrap gap-4">
          <label className="min-w-0 flex-[1_1_200px] font-bold">
            Your name
            <input name="name" required pattern=".*\S.*" maxLength={60} autoComplete="name" className={field} />
          </label>
          <label className="min-w-0 flex-[1_1_200px] font-bold">
            Town or area (optional)
            <input name="town" maxLength={60} className={field} />
          </label>
        </div>
        <fieldset>
          <legend className="mb-1.5 font-bold">Your rating</legend>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex size-12 items-center justify-center rounded-[14px] border-2 border-teal text-2xl peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-terracotta ${n <= rating ? "bg-teal text-marigold" : "bg-white text-teal"}`}
                >
                  ★
                </span>
                <span className="sr-only">{n} out of 5 stars</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="font-bold">
          Your review
          <textarea name="review" required rows={4} maxLength={600} className={field} />
        </label>
        <label className="flex min-h-11 items-start gap-2.5">
          <input type="checkbox" required className="mt-0.5 size-[22px] shrink-0" />
          I agree to show my name, town and review on this website.
        </label>
        <button type="submit" className="min-h-12 cursor-pointer self-start rounded-full bg-teal px-7 font-bold text-ground transition-transform hover:-translate-y-0.5">
          Send review on WhatsApp
        </button>
      </form>
    </div>
  );
}
