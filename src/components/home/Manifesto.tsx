"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";
import { catalog } from "@/content/catalog";

const TEXT =
  "People hire The Number 1 Painter because they don't want number 2 on their house. We define the scope, prepare the surface, protect your space, check the work every day and walk it with you.";

const STATS = [
  { to: 12, label: "Greater Tulsa communities served" },
  { to: catalog.filter((i) => i.parent).length, label: "Painting, remodeling and property services" },
  { to: 4, label: "Simple steps from request to finished home" },
  { to: 5, label: "Year workmanship warranty" },
];

/**
 * Scroll-scrubbed statement: every word lights up as you scroll through it,
 * followed by counters that count up once. Text is pinned for the duration.
 */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const el = root.current!;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>("[data-w]");
      if (reduce) {
        gsap.set(words, { opacity: 1 });
      } else {
        gsap.set(words, { opacity: 0.32 });
        gsap.to(words, {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: pin.current, start: "top 75%", end: "bottom 55%", scrub: 0.4 },
        });
      }

      el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
        const to = Number(n.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: to,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 90%", once: true },
          onUpdate: () => (n.textContent = String(Math.round(o.v))),
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="purple" className="relative">
      <div ref={pin} className="flex items-center">
        <div className="mx-auto grid w-full max-w-[1500px] items-center gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1.55fr_1fr]">
          <div>
            <p className="eyebrow">How we are different</p>
            <p className="font-display mt-8 text-[clamp(1.9rem,3.7vw,3.7rem)] font-medium leading-[1.14]">
              {TEXT.split(" ").map((w, i) => (
                <span key={i} data-w className="inline-block pr-[0.28em]">
                  {w}
                </span>
              ))}
            </p>
          </div>

          <div className="relative hidden h-[34rem] lg:block" aria-hidden>
            <div className="float-a absolute right-0 top-0 h-[22rem] w-[16rem] overflow-hidden rounded-3xl shadow-[0_30px_60px_-20px_rgba(10,4,30,0.7)] ring-1 ring-white/30">
              <Image src="/photos/rollers.jpg" alt="" fill sizes="16rem" className="object-cover" />
            </div>
            <div className="float-b absolute bottom-0 left-0 h-[17rem] w-[18rem] overflow-hidden rounded-3xl shadow-[0_30px_60px_-20px_rgba(10,4,30,0.7)] ring-1 ring-white/30">
              <Image src="/photos/interior-painting.jpg" alt="" fill sizes="18rem" className="object-cover" />
              <div className="glass glass-dark absolute inset-x-3 bottom-3 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em]">
                Prep &middot; Protect &middot; Finish
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 pb-28 md:px-10">
        <div data-stagger className="grid gap-4 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="glass glass-dark p-8">
              <p className="font-display text-7xl font-semibold leading-none">
                <span data-count={s.to}>0</span>
                <span className="text-magenta">{s.to === 5 ? "-yr" : ""}</span>
              </p>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-cream/80 [overflow-wrap:anywhere] md:max-lg:text-xs md:max-lg:tracking-normal">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

