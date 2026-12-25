"use client";
import { useState } from "react";
import { ReviewCard } from "@/components/home/Reviews";
import { reviews } from "@/content/reviews";

const STEP = 18;

/** Every review, filterable by topic. All are in the page source for search engines. */
export default function ReviewWall() {
  const [topic, setTopic] = useState("All");
  const TOPICS = ["All", ...Array.from(new Set(reviews.map((r) => r.topic)))];
  const [limit, setLimit] = useState(STEP);
  const match = reviews.filter((r) => topic === "All" || r.topic === topic);
  const visible = new Set(match.slice(0, limit).map((r) => r.name));
  return (
    <>
      <div role="group" aria-label="Filter reviews" className="mt-8 flex flex-wrap gap-3">
        {TOPICS.map((t) => (
          <button key={t} type="button" aria-pressed={topic === t} onClick={() => { setTopic(t); setLimit(STEP); }} className={`rounded-full px-5 py-2.5 text-sm font-bold shadow-[0_12px_30px_-20px_rgba(27,11,58,0.6)] transition-colors ${topic === t ? "bg-purple text-cream" : "bg-white text-ink hover:bg-purple/10"}`}>{t}</button>
        ))}
      </div>
      <div className="mt-10 gap-5 md:columns-2 xl:columns-3">
        {reviews.map((r) => (
          <div key={r.name} hidden={!visible.has(r.name)} className="mb-5 break-inside-avoid animate-[galIn_0.6s_cubic-bezier(0.22,1,0.36,1)_both]">
            <ReviewCard r={r} />
          </div>
        ))}
      </div>
      {match.length > limit && (
        <button type="button" onClick={() => setLimit((n) => n + STEP)} className="btn btn-primary mt-6">Show more reviews ({match.length - limit})</button>
      )}
      <style>{`@keyframes galIn{from{opacity:0;transform:translate3d(0,24px,0)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}
