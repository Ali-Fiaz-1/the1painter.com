"use client";
import { useEffect, useRef } from "react";
import { clips } from "@/content/clips";

/** Muted looping clip that only plays while on screen (saves data and battery). */
export default function ClipVideo({ name, className = "", label }: { name: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const clip = clips[name];

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  if (!clip) return null;
  return (
    <video
      ref={ref}
      className={className}
      poster={clip.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    >
      <source src={clip.src} type="video/mp4" />
    </video>
  );
}
