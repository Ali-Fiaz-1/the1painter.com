import Image from "next/image";

/** Shared building blocks for the information pages. */
export function Head({ eyebrow, title, dark = false }: { eyebrow: string; title: string; dark?: boolean }) {
  return (
    <>
      <p data-reveal className={`eyebrow ${dark ? "" : "!text-purple"}`}>{eyebrow}</p>
      <h2 data-reveal className={`font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03] ${dark ? "" : "text-ink"}`}>{title}</h2>
    </>
  );
}

export function Split({ eyebrow, title, paragraphs, image, alt }: { eyebrow: string; title: string; paragraphs: string[]; image: string; alt: string }) {
  return (
    <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Head eyebrow={eyebrow} title={title} />
          <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink/70">
            {paragraphs.map((t) => <p key={t} data-reveal>{t}</p>)}
          </div>
        </div>
        <div data-mask className="sheen relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_50px_100px_-45px_rgba(27,11,58,0.65)]">
          <Image src={image} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" data-pimg className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function Cards({ eyebrow, title, items, tone = "purple" }: { eyebrow: string; title: string; items: { title: string; body: string }[]; tone?: "purple" | "magenta" | "ink" }) {
  return (
    <section data-tone={tone} className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <Head eyebrow={eyebrow} title={title} dark />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => (
            <div key={c.title} data-reveal data-from={i % 2 ? "down" : undefined} className="h-full">
              <article data-tilt className="glass glass-dark h-full p-7">
                <span className="font-display grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-magenta to-purple text-lg font-semibold">{i + 1}</span>
                <h3 className="font-display mt-6 text-2xl font-semibold leading-tight">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/80">{c.body}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
