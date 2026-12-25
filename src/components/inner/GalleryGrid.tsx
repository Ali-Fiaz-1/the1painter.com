"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { galleryPhotos } from "@/content/gallery";



/** Filterable project photos with a full-screen viewer. */
export default function GalleryGrid() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const CATS = ["All", ...Array.from(new Set(galleryPhotos.map((p) => p.cat)))];
  const shown = galleryPhotos.filter((p) => cat === "All" || p.cat === cat);
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length));

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", key);
      window.__lenis?.start();
    };
  });

  const current = open === null ? null : shown[open];
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-3">
        {CATS.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-sm font-bold shadow-[0_12px_30px_-20px_rgba(27,11,58,0.6)] transition-colors ${cat === c ? "bg-purple text-cream" : "bg-white text-ink hover:bg-purple/10"}`}>{c}</button>
        ))}
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.src} className="animate-[galIn_0.6s_cubic-bezier(0.22,1,0.36,1)_both]" style={{ animationDelay: `${i * 50}ms` }}>
            <button type="button" onClick={() => setOpen(i)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(27,11,58,0.6)]">
              <Image src={p.src} alt={p.label} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-12 text-left text-cream">
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-teal">{p.cat}</span>
                <span className="font-display block text-xl font-semibold">{p.label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.label} className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-5 bg-ink/95 p-5" onClick={() => setOpen(null)}>
          <div className="relative h-[70svh] w-full max-w-5xl">
            <Image src={current.src} alt={current.label} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="text-center text-cream">{current.label}</p>
          <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="btn btn-ghost" onClick={() => step(-1)}>Previous</button>
            <button type="button" autoFocus className="btn btn-primary" onClick={() => setOpen(null)}>Close</button>
            <button type="button" className="btn btn-ghost" onClick={() => step(1)}>Next</button>
          </div>
        </div>
      )}
      <style>{`@keyframes galIn{from{opacity:0;transform:translate3d(0,24px,0)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}
