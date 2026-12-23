import { site } from "@/content/site";

/** Page-specific FAQ accordion with matching FAQ structured data. */
export default function Faqs({ title, items, eyebrow = "Service FAQs" }: { eyebrow?: string; title: string; items: { q: string; a: string }[] }) {
  return (
    <section data-tone="purple" className="relative py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a } })),
          }),
        }}
      />
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:px-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p data-reveal data-from="left" className="eyebrow">{eyebrow}</p>
          <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.03]">{title}</h2>
          <a data-reveal href={site.phoneHref} className="btn btn-primary mt-8">Call {site.phone}</a>
        </div>
        <div className="space-y-3">
          {items.map((q) => (
            <details key={q.q} data-reveal data-from="right" className="group rounded-2xl bg-white/10 px-6 py-5 ring-1 ring-white/15">
              <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold md:text-xl [&::-webkit-details-marker]:hidden">
                {q.q}
                <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-magenta text-xl transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-cream/80">{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
