"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Endless card slider (reviews, services): small round arrows, drifts on its own, pauses on hover. */
export default function ReviewsSlider({ children, noun = "review" }: { children: ReactNode; noun?: string }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const [perView, setPerView] = useState(3);
  const [idx, setIdx] = useState(n);
  const [animate, setAnimate] = useState(true);
  const paused = useRef(false);
  const busy = useRef(false);

  useEffect(() => {
    const set = () => setPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  const go = useCallback((d: number) => {
    if (busy.current) return;
    busy.current = true;
    setAnimate(true);
    setIdx((i) => i + d);
  }, []);

  // After a move, jump (without animation) back into the middle copy so it never runs out.
  const onEnd = () => {
    busy.current = false;
    if (idx >= 2 * n || idx < n) {
      setAnimate(false);
      setIdx((i) => (i >= 2 * n ? i - n : i + n));
    }
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!paused.current && !document.hidden) go(1);
    }, 5500);
    return () => clearInterval(t);
  }, [go]);

  const looped = [...slides, ...slides, ...slides];
  const arrow =
    "grid h-11 w-11 place-items-center rounded-full bg-white text-[#3c4043] shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition hover:scale-105 hover:text-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-magenta";

  return (
    <div
      className="mt-14"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="-mx-3 overflow-hidden px-0 py-4">
        <div
          className="flex"
          style={{
            transform: `translateX(-${(idx * 100) / perView}%)`,
            transition: animate ? "transform 700ms cubic-bezier(0.65, 0, 0.35, 1)" : "none",
          }}
          onTransitionEnd={onEnd}
        >
          {looped.map((s, i) => (
            <div key={i} className="flex px-3" style={{ flex: `0 0 ${100 / perView}%` }}>
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button type="button" aria-label={`Previous ${noun}`} className={arrow} onClick={() => go(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" aria-label={`Next ${noun}`} className={arrow} onClick={() => go(1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
