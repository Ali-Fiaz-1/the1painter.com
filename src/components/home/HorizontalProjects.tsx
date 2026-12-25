"use client";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { registerGsap } from "@/lib/gsap";

// Client project photos from the supplied package, with the same captions as the gallery.
const PROJECTS = [
  { src: "/projects/p03.jpg", label: "White exterior with black trim" },
  { src: "/projects/p01.jpg", label: "Painted brick home and garage" },
  { src: "/projects/p08.jpg", label: "Stairway and entry" },
  { src: "/projects/p09.jpg", label: "Sunroom walls and ceiling" },
  { src: "/projects/p02.jpg", label: "Painted brick front elevation" },
  { src: "/projects/p07.jpg", label: "Painted brick fireplace" },
  { src: "/projects/p05.jpg", label: "Garage doors and trim" },
  { src: "/projects/p06.jpg", label: "Skylight ceiling" },
  { src: "/projects/p04.jpg", label: "Siding and brick repaint" },
];

/**
 * Pinned horizontal scroll: scrolling down moves the photo track sideways.
 * Desktop only; phones get a native swipe strip with snap.
 */
export default function HorizontalProjects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Layout effect: its cleanup runs before React removes the section, so the pin
  // wrapper is undone first. With useEffect, leaving the page crashed (removeChild).
  useLayoutEffect(() => {
    const { gsap } = registerGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth + 80;
      gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-hp-img]").forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true },
        });
      });
    }, root.current!);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" aria-label="Projects" className="section-dark relative overflow-hidden py-20 lg:flex lg:h-screen lg:items-center lg:py-0">
      <div ref={track} className="flex items-center gap-5 px-5 max-lg:flex-col max-lg:items-stretch md:px-10 lg:w-max lg:gap-8 lg:pl-[8vw] lg:pr-[8vw]">
        <div className="shrink-0 lg:w-[34vw]">
          <p className="eyebrow">Our projects</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,4.4vw,4.6rem)] font-semibold leading-[1.02]">
            See the finished work.
          </h2>
          <p className="mt-5 max-w-sm text-cream/75">
            Painting, repair, decks and fences from Greater Tulsa homes. Keep scrolling to move through the gallery.
          </p>
        </div>
        {PROJECTS.map((p, i) => (
          <figure
            key={p.src}
            className={`group relative h-64 w-full shrink-0 overflow-hidden rounded-3xl shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/15 sm:h-80 lg:h-[62vh] lg:w-[30vw] ${i >= 6 ? "max-lg:hidden" : ""}`}
          >
            <Image
              data-hp-img
              src={p.src}
              alt={p.label}
              fill
              sizes="(min-width:1024px) 30vw, 80vw"
              className="scale-[1.18] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between">
              <span className="font-display text-xl font-semibold">{p.label}</span>
              <span className="text-xs font-bold tabular-nums tracking-widest text-cream/70">{String(i + 1).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
