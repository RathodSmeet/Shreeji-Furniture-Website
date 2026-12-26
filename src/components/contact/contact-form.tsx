"use client";

import { useState, type FormEvent } from "react";

import { site, whatsappLink } from "@/lib/site";

// Public by design: a Web3Forms access key can only send mail to its own inbox.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const needs = ["Full home furniture", "Bed or wardrobe", "Modular kitchen", "TV unit or storage", "Sofa", "Doors", "Home temple", "Repair or remodeling"];

const field = "w-full min-h-12 rounded-[14px] border-2 border-[#7c8d86] bg-white px-4 font-normal";

type Status = "idle" | "sending" | "sent" | "opened" | "failed";

const notes: Record<Status, string> = {
  idle: "",
  sending: "Sending your message…",
  sent: "Thank you. Your message has been sent to us.",
  opened: "WhatsApp is opening with your message. Press send there.",
  failed: `Your message could not be sent. Please WhatsApp or call ${site.phoneDisplay}.`,
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!accessKey) {
      const message = `Hello Shreeji Furniture, I am ${data.get("name")} (${data.get("phone")}). I need: ${data.get("need")}. ${data.get("message")}`;
      window.open(whatsappLink(message.trim()), "_blank", "noopener");
      setStatus("opened");
      return;
    }

    setStatus("sending");
    data.set("access_key", accessKey);
    data.set("subject", `Website enquiry: ${data.get("need")}`);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error("Web3Forms refused the message");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={send} className="flex min-w-0 flex-[1.2_1_420px] flex-col gap-[18px] rounded-[28px] bg-white p-[clamp(20px,3vw,40px)]">
      <h2 className="text-4xl">Send a message</h2>
      <label className="flex flex-col gap-1.5 font-bold">
        Your name
        <input type="text" name="name" autoComplete="name" required maxLength={80} className={field} />
      </label>
      <label className="flex flex-col gap-1.5 font-bold">
        Phone number
        <input type="tel" name="phone" autoComplete="tel" required maxLength={20} pattern="[0-9+ \-]{8,20}" title="Use digits, spaces, + or -" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 font-bold">
        What do you need?
        <select name="need" className={field}>
          {needs.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 font-bold">
        Message (optional)
        <textarea name="message" rows={4} maxLength={1000} className={`${field} py-3.5`} />
      </label>
      {/* Spam trap: people never see or tick this. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="min-h-13 cursor-pointer rounded-full bg-terracotta font-bold text-white disabled:opacity-60">
        {accessKey ? "Send message" : "Send on WhatsApp"}
      </button>
      <p aria-live="polite" className="font-bold text-whatsapp">
        {notes[status]}
      </p>
    </form>
  );
}
