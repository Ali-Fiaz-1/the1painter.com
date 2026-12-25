"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

const sets = [
  { key: "exterior", label: "Exterior painting", note: "Faded siding and tired trim, repainted.", chips: ["#7e7c74", "#2e7fc0"], before: "/transform/exterior-before.webp", after: "/transform/exterior-after.webp", alt: "Home exterior" },
  { key: "kitchen", label: "Kitchen remodeling", note: "Yellowed walls and cabinets, refinished.", before: "/transform/kitchen-before.webp", after: "/transform/kitchen-after.webp", alt: "Kitchen" },
  { key: "bathroom", label: "Bathroom remodeling", note: "Dated, stained finishes, refreshed.", before: "/transform/bathroom-before.webp", after: "/transform/bathroom-after.webp", alt: "Bathroom" },
];

const BANDS = 8;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const HOLD_A = 1500, PAINT = 4200, HOLD_B = 2400, FADE = 1500;
const TOTAL = HOLD_A + PAINT + HOLD_B + FADE;

/**
 * Old home -> new home. Auto mode: a painter's roller lays the finished look down in
 * strokes (top to bottom, ease in/out), holds, then fades back to the old look and repeats.
 * Drag anywhere to compare by hand with a split line. The "before" is an illustration.
 */
export default function BeforeAfter({ start = "exterior", dark = true, tabs = true }: { start?: string; dark?: boolean; tabs?: boolean }) {
  const [idx, setIdx] = useState(Math.max(0, sets.findIndex((s) => s.key === start)));
  const [p, setP] = useState(0); // paint progress 0..1
  const [op, setOp] = useState(1); // opacity of the finished layer
  const [split, setSplit] = useState<number | null>(null); // manual mode position 0..100
  const box = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const dragging = useRef(false);
  const manualUntil = useRef(0);
  const clock = useRef(0);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    const el = box.current!;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const still = requestAnimationFrame(() => setP(1));
      return () => { cancelAnimationFrame(still); io.disconnect(); };
    }
    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (split !== null && !dragging.current && now > manualUntil.current) { setSplit(null); clock.current = 0; }
      if (!visible.current || dragging.current || now < manualUntil.current) { clock.current = 0; return; }
      if (!clock.current) clock.current = now;
      const t = (now - clock.current) % TOTAL;
      if (t < HOLD_A) { setP(0); setOp(1); }
      else if (t < HOLD_A + PAINT) { setP(ease((t - HOLD_A) / PAINT)); setOp(1); }
      else if (t < HOLD_A + PAINT + HOLD_B) { setP(1); setOp(1); }
      else { setP(1); setOp(1 - ease((t - HOLD_A - PAINT - HOLD_B) / FADE)); }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [split === null]);

  const drag = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setSplit(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
    setOp(1);
    manualUntil.current = performance.now() + 7000;
  };

  const s = sets[idx];
  // Roller position (auto mode)
  const k = Math.min(BANDS - 1, Math.floor(p * BANDS));
  const f = Math.min(1, Math.max(0, p * BANDS - k));
  const rollerX = k % 2 === 0 ? f : 1 - f;
  const showRoller = split === null && p > 0 && p < 1;

  return (
    <div className={dark ? "text-cream" : "text-ink"}>
      {tabs && <div className="mb-6 flex flex-wrap gap-3">
        {sets.map((x, i) => (
          <button
            key={x.key}
            type="button"
            onClick={() => { setIdx(i); setP(0); setOp(1); setSplit(null); clock.current = 0; manualUntil.current = 0; }}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${i === idx ? "bg-gradient-to-r from-magenta to-purple text-white" : dark ? "bg-white/10 text-cream ring-1 ring-white/20 hover:bg-white/20" : "bg-white text-ink ring-1 ring-ink/10 hover:bg-ink/5"}`}
          >
            {x.label}
          </button>
        ))}
      </div>}

      <div
        ref={box}
        className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/15"
        onPointerDown={(e) => { dragging.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) drag(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <svg width="0" height="0" className="absolute" aria-hidden>
          <defs>
            <clipPath id={`${id}-bands`} clipPathUnits="objectBoundingBox">
              {Array.from({ length: BANDS }, (_, i) => {
                const local = Math.min(1, Math.max(0, p * BANDS - i));
                const w = split !== null ? split / 100 : local;
                const x = split !== null ? 0 : i % 2 === 0 ? 0 : 1 - w;
                return <rect key={i} x={x} y={i / BANDS - 0.001} width={w} height={1 / BANDS + 0.002} />;
              })}
            </clipPath>
          </defs>
        </svg>

        <Image src={s.before} alt={`${s.alt} before (illustration)`} fill sizes="(min-width:1280px) 1200px, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `url(#${id}-bands)`, opacity: op }}>
          <Image src={s.after} alt={`${s.alt} after`} fill sizes="(min-width:1280px) 1200px, 100vw" className="object-cover" />
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cream backdrop-blur transition-opacity duration-500" style={{ opacity: split !== null ? (split < 88 ? 1 : 0) : p < 0.6 || op < 0.5 ? 1 : 0 }}>Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ink backdrop-blur transition-opacity duration-500" style={{ opacity: split !== null ? (split > 12 ? 1 : 0) : p > 0.9 && op > 0.5 ? 1 : 0 }}>After</span>

        {showRoller && (
          <span
            className="pointer-events-none absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-purple shadow-2xl ring-4 ring-magenta/40"
            style={{ left: `${rollerX * 100}%`, top: `${((k + 0.5) / BANDS) * 100}%` }}
          >
            <Roller />
          </span>
        )}
        {split !== null && (
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)]" style={{ left: `${split}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-purple shadow-2xl ring-4 ring-magenta/40"><Roller /></span>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          {s.note}
          {"chips" in s && s.chips && (
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-90">
              <span className="h-5 w-5 rounded-full ring-2 ring-white/60" style={{ background: s.chips[0] }} aria-label="Old siding colour" />
              &rarr;
              <span className="h-5 w-5 rounded-full ring-2 ring-white/60" style={{ background: s.chips[1] }} aria-label="New siding colour" />
            </span>
          )}
        </p>
        <p className={`text-xs ${dark ? "text-cream/60" : "text-ink/60"}`}>
          Illustrative preview. Drag the image to compare. Real completed projects are in our gallery.
        </p>
      </div>
    </div>
  );
}

function Roller() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="15" height="6" rx="1.5" fill="#e91e73" stroke="#e91e73" />
      <path d="M18 6h2.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H12v3" />
      <rect x="10" y="14" width="4" height="7" rx="1" />
    </svg>
  );
}
