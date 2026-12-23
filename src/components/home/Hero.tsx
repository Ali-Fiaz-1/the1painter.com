"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";
import { INTRO_EVENT } from "@/components/motion/Intro";
import { site, trustChips } from "@/content/site";

const LINES = ["Beautiful homes", "start with the", "right professional."];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const el = root.current!;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(el.querySelectorAll("[data-h] > span, [data-h2]"), { clearProps: "all" });
        return;
      }
      gsap.set(el.querySelectorAll("[data-h] > span"), { yPercent: 115, rotate: 3, opacity: 0 });
      gsap.set(el.querySelectorAll("[data-h2]"), { opacity: 0, y: 30 });
      gsap.set(el.querySelector("[data-bg]"), { scale: 1.18 });

      const play = () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .to(el.querySelector("[data-bg]"), { scale: 1, duration: 2.4, ease: "power2.out" }, 0)
          .to(el.querySelectorAll("[data-h] > span"), { yPercent: 0, rotate: 0, opacity: 1, duration: 1.4, stagger: 0.14 }, 0.1)
          .to(el.querySelectorAll("[data-h2]"), { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.7);
      };
      if (window.__introDone) play();
      else window.addEventListener(INTRO_EVENT, play, { once: true });
      // Failsafe: the headline can never stay hidden, whatever happens upstream.
      gsap.delayedCall(8, () => {
        gsap.set(el.querySelectorAll("[data-h] > span, [data-h2]"), { yPercent: 0, rotate: 0, opacity: 1, y: 0, overwrite: "auto" });
      });

      // Scroll: video drifts slower than the page and the copy fades out.
      gsap.to(el.querySelector("[data-bg]"), {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(el.querySelector("[data-copy]"), {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom 30%", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      data-tone="ink"
      className="grain relative flex h-auto min-h-[100svh] items-start overflow-hidden pb-14 pt-48 md:h-[100svh] md:min-h-[600px] md:items-center md:pb-12 md:pt-28"
    >
      <div className="absolute inset-0 overflow-hidden">
        <video
          data-bg
          className="h-full w-full object-cover will-change-transform"
          
          poster="/media/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/media/hero-sm.mp4" media="(max-width: 767px)" type="video/mp4" />
          <source src="/media/hero-hd.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/10 to-ink/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      </div>

      <div data-copy className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.55fr_1fr]">
        <div>
          <p data-h2 className="eyebrow mb-4 md:mb-6">Professional referral &amp; matching &middot; Greater Tulsa</p>
          <h1 className="font-display text-[clamp(min(2.3rem,10vw),min(6.4vw,10.5vh),6.25rem)] font-semibold leading-[0.98] text-cream">
            {LINES.map((l, i) => (
              <span key={l} data-h className="split-line">
                <span className={`block ${i === 2 ? "italic text-magenta" : ""}`}>{l}</span>
              </span>
            ))}
          </h1>
          <p data-h2 className="mt-5 max-w-xl text-base leading-relaxed md:mt-6 md:text-lg text-cream/80">
            Tell us about your project. We match Greater Tulsa homeowners with an independent painting or remodeling
            professional whose qualifications have been evaluated for our network.
          </p>
          <div data-h2 className="mt-8 flex flex-wrap gap-3 md:mt-8 md:gap-4">
            <Link href="/estimate" className="btn btn-primary">
              Get Matched With a Professional
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost">
              Call {site.phone}
            </a>
          </div>
          <ul data-h2 className="mt-6 flex flex-wrap gap-x-6 gap-y-2 md:mt-8 text-xs font-bold uppercase tracking-[0.16em] text-cream/70">
            {trustChips.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-teal" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div data-h2 className="hidden justify-self-end lg:block">
          <div data-tilt className="glass flex max-w-[20rem] items-center gap-5 p-5">
            <Image src="/img/warranty-seal.webp" alt="5-year workmanship warranty" width={96} height={96} className="h-24 w-24 shrink-0 object-contain" />
            <p className="text-sm leading-relaxed text-cream/85">
              Qualifying work may include a 5-year workmanship warranty provided under the applicable project terms.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-cream/60 md:flex">
        Scroll
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-cream/70 to-transparent" />
      </div>
    </section>
  );
}
