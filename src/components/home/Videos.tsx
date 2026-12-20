"use client";
import { useState } from "react";
import { learningVideos, OLD_SITE_VIDEO_BASE } from "@/content/site";

const FIRST = 3;

export default function Videos() {
  const [all, setAll] = useState(false);
  const shown = all ? learningVideos : learningVideos.slice(0, FIRST);
  const rest = learningVideos.length - FIRST;

  return (
    <section data-tone="purple" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <p data-reveal className="eyebrow">Customer learning center</p>
        <h2 data-reveal className="font-display mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,5rem)] font-semibold leading-[1.02]">
          See why all paint, and all painting, is not the same.
        </h2>
        <p data-reveal className="mt-6 max-w-2xl text-lg text-cream/80">
          We would rather help you understand what quality actually depends on. These short selections from our
          professional training show the thinking behind the work.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((v, i) => (
            <article
              key={v.src}
              className={`glass glass-dark overflow-hidden ${i >= FIRST ? "animate-[vidIn_0.7s_cubic-bezier(0.22,1,0.36,1)_both]" : ""}`}
              style={i >= FIRST ? { animationDelay: `${(i - FIRST) * 90}ms` } : undefined}
              data-reveal={i < FIRST ? "" : undefined}
            >
              <video
                controls
                preload="none"
                poster={v.poster || undefined}
                className="aspect-video w-full bg-black object-cover"
                src={`${OLD_SITE_VIDEO_BASE}${v.src}.mp4#t=0.5`}
              />
              <div className="p-7">
                <h3 className="font-display text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">{v.body}</p>
              </div>
            </article>
          ))}
        </div>

        {rest > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setAll((a) => !a)}
              aria-expanded={all}
              className="btn btn-ghost"
            >
              {all ? "Show fewer videos" : `Load ${rest} more videos`}
            </button>
          </div>
        )}
      </div>
      <style>{`@keyframes vidIn{from{opacity:0;transform:translate3d(0,28px,0)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
