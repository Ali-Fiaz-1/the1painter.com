"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { services } from "@/content/services";

/**
 * Glass showcase. Desktop: a full-bleed photo stage that cross-fades as you
 * hover or tap a service; a frosted-glass detail card floats over it with a
 * mirror sheen. Mobile: stacked glass cards, each with its own photo.
 */
export default function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const s = services[active];
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  // Gentle auto-advance on desktop until the visitor interacts
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % services.length), 5200);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section id="services" data-tone="ink" className="section-light relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p data-reveal className="eyebrow !text-purple">Painting + remodeling under one roof</p>
            <h2 data-reveal className="font-display mt-5 text-[clamp(2.4rem,5.4vw,5rem)] font-semibold leading-[1.02] text-ink">
              Love the home you&apos;re already in.
            </h2>
          </div>
          <p data-reveal className="max-w-xl text-lg leading-relaxed text-ink/70">
            From a fresh coat of paint to a new kitchen, bathroom or deck, we help Greater Tulsa homeowners improve the
            way their homes look, feel and function.
          </p>
        </div>

        {/* Desktop stage */}
        <div data-reveal onMouseEnter={() => setPaused(true)} className="relative mt-14 hidden h-[min(78vh,46rem)] overflow-hidden rounded-3xl shadow-[0_50px_100px_-40px_rgba(27,11,58,0.5)] lg:block">
          {services.map((sv, i) => (
            <Image
              key={sv.slug}
              src={sv.image}
              alt={sv.alt}
              fill
              sizes="1400px"
              quality={80}
              priority={i === 0}
              className={`object-cover transition-all duration-[1100ms] ease-out ${
                i === active ? "scale-100 opacity-100 kenburns" : "scale-110 opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/10 to-ink/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

          {/* Glass list */}
          <ul className="glass glass-dark absolute bottom-6 left-6 top-6 flex w-[22rem] flex-col justify-between overflow-hidden p-3">
            {services.map((sv, i) => (
              <li key={sv.slug} className="flex-1">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`flex h-full w-full items-center justify-between rounded-xl gap-4 px-5 text-left transition-all duration-500 ${
                    i === active
                      ? "bg-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                      : "hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className={`text-xs font-bold tabular-nums tracking-widest ${i === active ? "text-magenta" : "text-cream/45"}`}>{pad(i)}</span>
                    <span className={`font-display text-xl font-semibold transition-colors ${i === active ? "text-white" : "text-cream/80"}`}>
                      {sv.title}
                    </span>
                  </span>
                  <span className={`text-lg transition-all duration-500 ${i === active ? "translate-x-0 text-magenta opacity-100" : "-translate-x-2 opacity-0"}`}>
                    &rarr;
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Glass detail card */}
          <div key={s.slug} data-tilt className="glass glass-dark glass-sweep animate-[cardIn_0.8s_cubic-bezier(0.22,1,0.36,1)] absolute bottom-6 right-6 w-[27rem] p-8">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Service</p>
              <p className="font-display text-sm font-semibold tabular-nums text-cream/70">
                <span className="text-2xl text-white">{pad(active)}</span> / {pad(services.length - 1)}
              </p>
            </div>
            <h3 className="font-display mt-4 text-4xl font-semibold leading-tight text-white">{s.title}</h3>
            <p className="mt-4 leading-relaxed text-cream/90">{s.short}</p>
            <div className="mt-6 h-[2px] w-full bg-white/20">
              <span key={`${active}-${paused}`} className={`block h-full bg-magenta ${paused ? "w-full" : "progress"}`} />
            </div>
            <Link href={`/services/${s.slug}`} className="btn btn-primary mt-7 !py-3.5 text-sm">
              Explore {s.title.toLowerCase()}
            </Link>
          </div>
        </div>

        {/* Mobile / tablet cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:hidden">
          {services.map((sv) => (
            <Link
              key={sv.slug}
              data-reveal
              href={`/services/${sv.slug}`}
              className="relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/20"
            >
              <Image src={sv.image} alt={sv.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="glass glass-dark absolute inset-x-4 bottom-4 p-5">
                <h3 className="font-display text-2xl font-semibold">{sv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80">{sv.short}</p>
                <span className="mt-3 inline-block text-sm font-bold text-teal">Explore &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <style>{`.kenburns{animation:kb 9s ease-out both}@keyframes kb{from{transform:scale(1.08)}to{transform:scale(1)}}.progress{animation:prog 5.2s linear both;transform-origin:left}@keyframes prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes cardIn{from{opacity:0;transform:translate3d(0,24px,0)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
