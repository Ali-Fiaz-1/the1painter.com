"use client";
import { useEffect, useState } from "react";

const field = "mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base text-ink";
const label = "text-sm font-bold text-ink";

type Props = { action: string; services: string[]; towns: string[]; phone: string; phoneHref: string };

/** Quote request form. `action` answers "ok" when the request was received. */
export default function QuoteForm({ action, services, towns, phone, phoneHref }: Props) {
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  // The form is much taller than the thank-you note, so bring the note into view.
  useEffect(() => {
    if (state === "sent") document.getElementById("quote")?.scrollIntoView({ block: "center" });
  }, [state]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy");
    const res = await fetch(action, { method: "POST", body: new FormData(e.currentTarget) }).catch(() => null);
    const text = (await res?.text().catch(() => "")) ?? "";
    // A host that cannot run the handler answers 200 with something else, so check the body too.
    if (res?.ok && text.trim() === "ok") {
      setState("sent");
      (window as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead");
    } else {
      setError(res && !res.ok && text.length < 200 && !text.includes("<") ? text : "That did not send.");
      setState("failed");
    }
  }

  return (
    <section id="quote" data-tone="ink" className="section-light relative scroll-mt-24 pb-20 md:pb-28">
      <div className="mx-auto max-w-[900px] px-5">
        <h2 className="font-display text-3xl font-semibold text-ink md:text-5xl">Request a free estimate</h2>
        <p className="mt-4 text-lg text-ink/70">Tell us about the work and we will get back to you.</p>
        {state === "sent" ? (
          <p role="status" className="mt-8 rounded-3xl bg-white p-8 text-lg text-ink">Thank you. We have your request and will be in touch.</p>
        ) : (
          <form action={action} method="post" onSubmit={send} className="mt-8 grid gap-4 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-32px_rgba(27,11,58,0.55)] sm:grid-cols-2 md:p-8">
            <label className={label}>Name<input name="name" required maxLength={120} autoComplete="name" className={field} /></label>
            <label className={label}>Phone<input name="phone" type="tel" required maxLength={40} autoComplete="tel" className={field} /></label>
            <label className={label}>Email (optional)<input name="email" type="email" maxLength={160} autoComplete="email" className={field} /></label>
            <label className={label}>Town
              <select name="town" className={field} defaultValue="">
                <option value="">Choose a town</option>
                {towns.map((t) => <option key={t}>{t}</option>)}
                <option>Somewhere else</option>
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>Service
              <select name="service" className={field} defaultValue="">
                <option value="">Choose a service</option>
                {services.map((s) => <option key={s}>{s}</option>)}
                <option>Something else</option>
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>What would you like done?<textarea name="message" required maxLength={3000} rows={5} className={field} /></label>
            {/* Hidden from people; bots fill it in. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <p className="text-sm text-ink/60 sm:col-span-2">We use these details only to answer your request.</p>
            {state === "failed" && (
              <p role="alert" className="text-sm font-bold text-magenta sm:col-span-2">{error} Please call <a href={phoneHref} className="underline">{phone}</a>.</p>
            )}
            <button disabled={state === "busy"} className="btn btn-primary justify-self-start">{state === "busy" ? "Sending" : "Send request"}</button>
          </form>
        )}
      </div>
    </section>
  );
}
