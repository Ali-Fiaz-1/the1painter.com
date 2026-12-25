"use client";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";

// Rates and formulas are the ones on the client's own site. The repaint rates are US national averages.
const rates: Record<string, { label: string; low: number; high: number; unit: string; size: string }> = {
  exterior: { label: "Exterior painting", low: 1.5, high: 4, unit: "sq ft", size: "Project size (square feet)" },
  interior: { label: "Interior painting", low: 2, high: 6, unit: "sq ft", size: "Project size (square feet)" },
  walls: { label: "Interior walls", low: 1.5, high: 3.5, unit: "sq ft", size: "Wall area (square feet)" },
  ceilings: { label: "Ceilings", low: 1, high: 2.5, unit: "sq ft", size: "Ceiling area (square feet)" },
  trim: { label: "Trim", low: 1, high: 4, unit: "linear ft", size: "Trim length (linear feet)" },
  doors: { label: "Doors", low: 75, high: 200, unit: "door", size: "Number of doors" },
  windows: { label: "Windows", low: 40, high: 150, unit: "window", size: "Number of windows" },
  deck: { label: "Deck staining or painting", low: 2, high: 5, unit: "sq ft", size: "Deck area (square feet)" },
  fence: { label: "Fence staining or painting", low: 3, high: 10, unit: "linear ft", size: "Fence length (linear feet)" },
  garage: { label: "Garage interior", low: 1.5, high: 4, unit: "sq ft", size: "Project size (square feet)" },
};
const CABINET_RATE = 150;

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const count = (v: string) => Math.min(1_000_000, Math.max(0, Number(v) || 0));

const field = "mt-2 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-base text-ink outline-none focus:border-purple focus:ring-2 focus:ring-purple/30";
const label = "block text-sm font-bold text-ink";

function Result({ title, value, note }: { title: string; value: string; note: string }) {
  return (
    <div className="flex flex-col justify-center rounded-3xl bg-ink p-8 text-cream md:p-10">
      <p className="eyebrow">{title}</p>
      <p aria-live="polite" className="font-display mt-4 break-words text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-tight">{value}</p>
      <p className="mt-4 leading-relaxed text-cream/75">{note}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/contact" className="btn btn-primary">Request a Free Estimate</Link>
        <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
      </div>
    </div>
  );
}

const shell = "grid gap-8 rounded-[2rem] bg-white p-5 shadow-[0_40px_80px_-40px_rgba(27,11,58,0.55)] md:p-8 lg:grid-cols-2";

export function CostCalculator() {
  const [service, setService] = useState("exterior");
  const [size, setSize] = useState("2000");
  const [doors, setDoors] = useState("0");
  const [drawers, setDrawers] = useState("0");
  const cabinet = service === "cabinet";
  const r = rates[service];
  const amount = count(size);
  const pieces = count(doors) + count(drawers);

  const value = cabinet ? money(pieces * CABINET_RATE) : `${money(amount * r.low)} \u2013 ${money(amount * r.high)}`;
  const note = cabinet
    ? `${pieces} doors and drawers at ${money(CABINET_RATE)} each. Exposed cabinet sides are priced in your written estimate.`
    : `Based on ${money(r.low)} to ${money(r.high)} per ${r.unit}, a US national average including typical labor and materials. It is not a quote.`;

  return (
    <div className={shell}>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <label className={label}>
          Project type
          <select value={service} onChange={(e) => setService(e.target.value)} className={field}>
            {Object.entries(rates).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            <option value="cabinet">Cabinet painting</option>
          </select>
        </label>
        {cabinet ? (
          <>
            <label className={label}>Cabinet doors<input type="number" min="0" inputMode="numeric" value={doors} onChange={(e) => setDoors(e.target.value)} className={field} /></label>
            <label className={label}>Cabinet drawers<input type="number" min="0" inputMode="numeric" value={drawers} onChange={(e) => setDrawers(e.target.value)} className={field} /></label>
          </>
        ) : (
          <label className={label}>{r.size}<input type="number" min="0" inputMode="numeric" value={size} onChange={(e) => setSize(e.target.value)} className={field} /></label>
        )}
        <p className="text-sm leading-relaxed text-ink/60">Preparation, access, condition and finish level change the real price.</p>
      </form>
      <Result title="Planning range" value={value} note={note} />
    </div>
  );
}

export function SavingsCalculator() {
  const [full, setFull] = useState("5000");
  const [share, setShare] = useState("0.2");
  const [difficulty, setDifficulty] = useState("1");
  const value = money(count(full) * Number(share) * Number(difficulty) * 0.9);

  return (
    <div className={shell}>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <label className={label}>Estimated full project price ($)<input type="number" min="0" inputMode="numeric" value={full} onChange={(e) => setFull(e.target.value)} className={field} /></label>
        <label className={label}>
          Portion you plan to do yourself
          <select value={share} onChange={(e) => setShare(e.target.value)} className={field}>
            <option value="0.1">Small amount (10%)</option>
            <option value="0.2">Moderate amount (20%)</option>
            <option value="0.3">Large amount (30%)</option>
          </select>
        </label>
        <label className={label}>
          Difficulty of your part
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={field}>
            <option value="1">Standard</option>
            <option value="0.9">Mostly easy work</option>
            <option value="0.8">Very easy prep work</option>
          </select>
        </label>
        <p className="text-sm leading-relaxed text-ink/60">Final savings depend on scope, preparation quality, access and what our team still does.</p>
      </form>
      <Result title="Estimated DIY savings" value={value} note="A ballpark for the easier work you handle yourself. Your written estimate shows the actual split and price." />
    </div>
  );
}
