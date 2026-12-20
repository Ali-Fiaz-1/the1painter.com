import { questions, site } from "@/content/site";

/** Native <details> accordion: accessible, no JS, no layout thrash. */
export default function Faq() {
  return (
    <section data-tone="ink" className="section-light relative py-28 md:py-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: questions.map((q) => ({
              "@type": "Question",
              name: q.q,
              acceptedAnswer: { "@type": "Answer", text: q.a },
            })),
          }),
        }}
      />
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p data-reveal data-from="left" className="eyebrow !text-purple">Before you hire</p>
          <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.02] text-ink">
            Questions worth asking.
          </h2>
          <div data-reveal className="mt-10 max-w-sm rounded-2xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(27,11,58,0.35)]">
            <p className="font-display text-2xl font-semibold text-ink">Still have a question?</p>
            <p className="mt-2 text-sm text-ink/70">Talk to a real person about your project.</p>
            <a href={site.phoneHref} className="btn btn-primary mt-5 !py-3 text-sm">Call {site.phone}</a>
          </div>
        </div>
        <div className="space-y-3">
          {questions.map((q) => (
            <details key={q.q} data-reveal data-from="right" className="group rounded-2xl bg-white/70 px-6 py-5 shadow-[0_18px_40px_-28px_rgba(27,11,58,0.35)]">
              <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold text-ink md:text-2xl [&::-webkit-details-marker]:hidden">
                {q.q}
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple text-xl text-cream transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
