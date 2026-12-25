"use client";
import { useState } from "react";

const field = "mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base text-ink";

/** Optional quote request form; switched on in the dashboard. */
export default function QuoteForm() {
  const [state, setState] = useState<"idle" | "busy" | "sent" | string>("idle");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/lead/", { method: "POST", body: new FormData(e.currentTarget) }).catch(() => null);
    setState(res?.ok ? "sent" : (await res?.text().catch(() => "")) || "That did not send. Please call us instead.");
  }
  return (
    <section data-tone="ink" className="section-light relative py-16 md:py-24">
      <div className="mx-auto max-w-[800px] px-5">
        <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">Request a quote</h2>
        {state === "sent" ? (
          <p role="status" className="mt-6 text-lg text-ink">Thank you. We have your request and will be in touch.</p>
        ) : (
          <form onSubmit={send} className="mt-6 grid gap-4">
            <label className="text-sm font-bold text-ink">Name<input name="name" required maxLength={120} autoComplete="name" className={field} /></label>
            <label className="text-sm font-bold text-ink">Phone<input name="phone" type="tel" required maxLength={40} autoComplete="tel" className={field} /></label>
            <label className="text-sm font-bold text-ink">Email (optional)<input name="email" type="email" maxLength={160} autoComplete="email" className={field} /></label>
            <label className="text-sm font-bold text-ink">What would you like done?<textarea name="message" required maxLength={3000} rows={5} className={field} /></label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <p className="text-sm text-ink/60">We use these details only to answer your request.</p>
            {state !== "idle" && state !== "busy" && <p role="alert" className="text-sm font-bold text-magenta">{state}</p>}
            <button disabled={state === "busy"} className="btn btn-primary justify-self-start">{state === "busy" ? "Sending" : "Send request"}</button>
          </form>
        )}
      </div>
    </section>
  );
}
