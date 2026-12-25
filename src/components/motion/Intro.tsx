"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";

export const INTRO_EVENT = "intro:done";
const KEY = "t1p-intro-seen";

declare global {
  interface Window {
    __introDone?: boolean;
  }
}

/**
 * Opening sequence on REAL footage: painters working blue paint onto a home wall.
 * Brand name rises in, holds, then the whole screen lifts away while the hero
 * headline starts animating underneath (the event fires mid-exit, so there is
 * no dead moment). Plays once per session; click to skip.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  // Decide before first paint so repeat visits never flash the overlay.
  useLayoutEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (seen || prefersReducedMotion()) {
      window.__introDone = true;
      // Must happen before the first paint, so the overlay never flashes.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGone(true);
      window.dispatchEvent(new Event(INTRO_EVENT));
    }
  }, []);

  useEffect(() => {
    if (gone) return;
    const { gsap } = registerGsap();
    const el = root.current!;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    let exiting = false;
    const exit = () => {
      if (exiting) return;
      exiting = true;
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      gsap
        .timeline({
          onComplete: () => {
            document.documentElement.style.overflow = "";
            window.__lenis?.start();
            setGone(true);
          },
        })
        .to(el.querySelector("[data-intro-copy]"), { opacity: 0, y: -24, duration: 0.45, ease: "power2.in" })
        .to(el.querySelector("[data-intro-video]"), { scale: 1.08, duration: 1.1, ease: "power2.in" }, "<")
        .add(() => {
          window.__introDone = true;
          window.dispatchEvent(new Event(INTRO_EVENT));
        }, "-=0.55")
        .to(el, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.5");
    };

    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll("[data-intro-line] > span");
      gsap.set(lines, { yPercent: 110 });
      gsap.set(el.querySelectorAll("[data-intro-fade]"), { opacity: 0, y: 16 });
      gsap.fromTo(
        el.querySelector("[data-intro-video]"),
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" },
      );
      gsap
        .timeline({ delay: 0.5 })
        .to(lines, { yPercent: 0, duration: 1.2, ease: "power4.out", stagger: 0.13 })
        .to(el.querySelectorAll("[data-intro-fade]"), { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }, "-=0.7");
      gsap.fromTo(
        el.querySelector("[data-intro-bar]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 3.2, ease: "power1.inOut", transformOrigin: "left center" },
      );
    }, el);

    const timer = window.setTimeout(exit, 3600);
    const skip = () => {
      window.clearTimeout(timer);
      exit();
    };
    el.addEventListener("click", skip);
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("click", skip);
      ctx.revert();
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [gone]);

  if (gone) return null;

  return (
    <div
      ref={root}
      role="presentation"
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-ink will-change-transform"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-intro-video
        src="/media/intro-poster.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      {/* Brand wash: keeps footage visible but guarantees the wordmark is legible */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-ink/35" />
      

      <div
        data-intro-copy
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p data-intro-fade className="eyebrow mb-7 justify-center text-cream/85">
          Painting &amp; remodeling professionals
        </p>
        <div
          aria-hidden
          className="font-display text-[clamp(3rem,10vw,9.5rem)] font-semibold leading-[0.95] text-cream [text-shadow:0_6px_40px_rgba(20,8,40,0.55)]"
        >
          <span data-intro-line className="split-line">
            <span className="block">The Number 1</span>
          </span>
          <span data-intro-line className="split-line">
            <span className="block italic text-magenta">Painter</span>
          </span>
        </div>
        <p data-intro-fade className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-cream/80">
          Greater Tulsa, Oklahoma
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
        <div data-intro-bar className="h-full origin-left bg-gradient-to-r from-violet via-magenta to-teal" />
      </div>
      <span className="absolute bottom-6 right-6 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/60">
        Click to skip
      </span>
    </div>
  );
}
