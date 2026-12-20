"use client";
import { useState } from "react";
import { services } from "@/content/services";
import { cities } from "@/content/cities";
import { site } from "@/content/site";

/**
 * Two-step project chooser. It sends nothing anywhere: it helps the visitor
 * describe the job, then hands off to the real scheduling page (no personal
 * data in the URL). The full on-site estimate form comes with the database.
 */
export default function QuoteChooser() {
  const [service, setService] = useState(services[0].title);
  const [city, setCity] = useState(cities[0].name);

  return (
    <div className="mt-10 text-left">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">1 &middot; What do you need?</p>
      <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Project type">
        {services.map((s) => (
          <button
            key={s.slug}
            type="button"
            role="radio"
            aria-checked={service === s.title}
            onClick={() => setService(s.title)}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
              service === s.title
                ? "border-magenta bg-magenta text-white shadow-[0_8px_20px_-8px_rgba(233,30,115,0.8),inset_0_1px_0_rgba(255,255,255,0.5)]"
                : "border-white/30 bg-ink/40 text-cream hover:border-white/70 hover:bg-ink/60"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-white">2 &middot; Where is the project?</p>
      <div className="relative mt-4">
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label="Community"
          className="w-full appearance-none rounded-xl border border-white/30 bg-ink/50 px-5 py-4 pr-12 text-base font-semibold text-white backdrop-blur focus:border-white focus:outline-none"
        >
          {cities.map((c) => (
            <option key={c.slug} value={c.name} className="text-ink">
              {c.name}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-white">&#9662;</span>
      </div>

      <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Request {service} in {city}
        </a>
        <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
      </div>
      <p className="mt-5 text-xs text-cream/75">
        Next you&apos;ll choose a time on our secure scheduling page. Professionals are independent and matched through our network.
      </p>
    </div>
  );
}
