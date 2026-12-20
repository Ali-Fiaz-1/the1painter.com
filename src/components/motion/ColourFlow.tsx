"use client";
import { useEffect, useRef } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Fixed, full-screen colour field (no video). As the page scrolls, soft brand
 * colour blobs tween to the tone of whichever section is on screen
 * ([data-tone="purple|magenta|teal|ink"]). Pure GPU-composited gradients.
 */
const TONES: Record<string, [string, string]> = {
  ink: ["#1b0b3a", "#3a1170"],
  purple: ["#4b168c", "#7b2fe0"],
  magenta: ["#6a0f43", "#d81b78"],
  teal: ["#06404a", "#00a79c"],
};

export default function ColourFlow() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    const el = root.current!;
    gsap.set(el, { "--c1": TONES.ink[0], "--c2": TONES.ink[1] });
    if (prefersReducedMotion()) return;

    let current = "";
    const apply = () => {
      const line = window.innerHeight * 0.55;
      const sec = gsap.utils
        .toArray<HTMLElement>("[data-tone]")
        .find((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= line && r.bottom > line;
        });
      const tone = sec?.dataset.tone ?? "ink";
      if (tone === current) return;
      current = tone;
      const [a, b] = TONES[tone] ?? TONES.ink;
      gsap.to(el, { "--c1": a, "--c2": b, duration: 1.6, ease: "power2.out", overwrite: "auto" });
    };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: apply, onRefresh: apply });
    });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "linear-gradient(160deg, var(--c1, #1b0b3a), var(--c2, #3a1170))" }}
    >
      <div
        className="absolute -left-1/4 -top-1/4 h-[80vmax] w-[80vmax] opacity-40"
        style={{ background: "radial-gradient(circle, var(--c2, #3a1170), transparent 65%)" }}
      />
      <div
        className="absolute -bottom-1/3 -right-1/4 h-[70vmax] w-[70vmax] opacity-30"
        style={{ background: "radial-gradient(circle, #e91e73, transparent 65%)" }}
      />
    </div>
  );
}
