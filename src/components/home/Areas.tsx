import Link from "next/link";
import { cities } from "@/content/cities";

/** Big editorial index: each community is a full-width row that fills on hover. */
export default function Areas() {
  return (
    <section data-tone="magenta" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Greater Tulsa communities we serve</p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02]">
              Find a qualified painter in your area.
            </h2>
            <p className="mt-6 max-w-sm text-cream/75">
              Service availability depends on the project and professional availability.
            </p>
          </div>

          <ul className="border-t border-white/25">
            {cities.map((c, i) => (
              <li key={c.slug} data-reveal data-from="right" className="border-b border-white/25">
                <Link
                  href={`/areas/${c.slug}`}
                  className="group relative flex items-center justify-between gap-6 overflow-hidden rounded-2xl px-3 py-4 md:px-5 md:py-6"
                >
                  <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-cream transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="flex items-baseline gap-5 transition-transform duration-500 ease-out group-hover:translate-x-2">
                    <span className="text-xs font-bold tabular-nums tracking-widest text-cream/60 transition-colors group-hover:text-magenta">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[clamp(1.8rem,4vw,3.4rem)] font-semibold leading-none transition-colors duration-300 group-hover:text-ink">
                      {c.name}
                    </span>
                  </span>
                  <span className="flex items-center gap-4 md:gap-6">
                    {c.zips && (
                      <span className="hidden text-sm font-semibold text-cream/60 transition-colors duration-300 group-hover:text-ink/70 md:block">
                        {c.zips.join(" · ")}
                      </span>
                    )}
                    <span
                      aria-hidden
                      className="grid h-11 w-11 shrink-0 rounded-xl place-items-center border border-white/35 text-xl text-white transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-cream md:h-12 md:w-12"
                    >
                      <span className="inline-block transition-transform duration-500 ease-out group-hover:-rotate-45">&rarr;</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="mt-16 overflow-hidden rounded-3xl bg-white/10 p-2 shadow-2xl md:mt-24 md:p-3">
          <iframe
            title="The Number 1 Painter on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6450.041660285187!2d-95.7968928883606!3d36.06859601328623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b68bc87450a827%3A0x531ac31a495bc1e5!2sThe%20Number%201%20Painter!5e0!3m2!1sen!2s!4v1797880037574!5m2!1sen!2s"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-[320px] w-full rounded-2xl border-0 md:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}
