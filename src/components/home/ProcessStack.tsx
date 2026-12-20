"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { registerGsap } from "@/lib/gsap";
import { steps } from "@/content/site";

const IMAGES = [
  "/photos/general-contracting.jpg",
  "/photos/interior-painting.jpg",
  "/photos/kitchen-remodeling.jpg",
  "/photos/standard-room.jpg",
];

/**
 * Sticky card stack: each step slides up and parks; the cards behind scale
 * down and dim as the next one arrives. Desktop only: phones get a plain list.
 */
export default function ProcessStack() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack]");
      cards.forEach((card, i) => {
        const img = card.querySelector("[data-img]");
        if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top 95%", end: "top 20%", scrub: true } });
        const next = cards[i + 1];
        if (!next) return;
        const st = { trigger: next, start: "top 85%", end: "top 18%", scrub: true };
        gsap.to(card, { scale: 0.94, ease: "none", scrollTrigger: st });
        gsap.to(card.querySelector("[data-dim]"), { opacity: 0.1, ease: "none", scrollTrigger: st });
      });
    }, root.current!);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-tone="teal" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <p data-reveal className="eyebrow">How it works</p>
        <h2 data-reveal className="font-display mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,5rem)] font-semibold leading-[1.02]">
          Four simple steps from idea to finished home.
        </h2>

        <div className="mt-12 space-y-5 md:mt-16 lg:space-y-[18vh]">
          {steps.map((s, i) => (
            <article
              key={s.title}
              data-stack
              className="relative grid overflow-hidden rounded-3xl bg-gradient-to-br from-[#3a1478] via-[#2a0f58] to-[#1b0b3a] shadow-[0_30px_70px_-20px_rgba(10,4,30,0.7)] ring-1 ring-white/15 lg:sticky lg:top-[var(--stack-top)] lg:min-h-[60vh] lg:grid-cols-[1fr_1.1fr]"
              style={{ "--stack-top": `calc(7rem + ${i * 1.6}rem)` } as React.CSSProperties}
            >
              <div className="relative flex flex-col justify-between gap-6 p-6 md:p-12">
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                <span className="font-display text-6xl font-semibold leading-none text-magenta/70 md:text-[clamp(5rem,12vw,10rem)]">
                  0{i + 1}
                </span>
                <div>
                  <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-teal">
                    <span className="h-px w-8 bg-teal" />
                    Step {i + 1} of {steps.length}
                  </p>
                  <h3 className="font-display text-2xl font-semibold md:text-5xl">{s.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-cream/80 md:mt-4 md:text-lg">{s.body}</p>
                </div>
              </div>
              <div className="relative h-44 overflow-hidden max-lg:order-first sm:h-60 lg:h-auto lg:min-h-[16rem]">
                <Image data-img src={IMAGES[i]} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent" />
              </div>
              <div data-dim className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
            </article>
          ))}
        </div>

        <p data-reveal className="mt-12 max-w-3xl text-sm leading-relaxed text-cream/65">
          The Number 1 Painter provides referral and professional-matching services. Painting and remodeling work is
          performed by independent professionals, not employees of The Number 1 Painter.
        </p>
        <Link data-reveal href="/estimate" className="btn btn-primary mt-8">
          Get Matched With a Professional
        </Link>
      </div>
    </section>
  );
}
