import { trustStrip } from "@/content/site";

/** Infinite marquee on a compositor-only CSS animation (transform), zero JS. */
export default function TrustMarquee() {
  const items = [...trustStrip, ...trustStrip, ...trustStrip, ...trustStrip];
  return (
    <section data-tone="purple" aria-label="Our promises" className="relative overflow-hidden border-y border-white/10 bg-purple/40 py-6 backdrop-blur-sm">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="font-display flex items-center gap-12 text-3xl font-medium italic text-cream md:text-5xl">
            {t}
            <span aria-hidden className="h-3 w-3 bg-gradient-to-br from-magenta to-teal" />
          </span>
        ))}
      </div>
      <style>{`
        .marquee{animation:marquee 38s linear infinite;will-change:transform}
        @keyframes marquee{to{transform:translate3d(-50%,0,0)}}
        @media (prefers-reduced-motion:reduce){.marquee{animation:none}}
      `}</style>
    </section>
  );
}
