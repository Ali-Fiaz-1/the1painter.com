import Image from "next/image";
import Link from "next/link";
import { standardChecklist } from "@/content/site";

export default function Standard() {
  return (
    <section id="standards" data-tone="ink" className="section-light relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-5 md:px-10 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative min-w-0">
          <div data-mask className="relative aspect-[4/5] overflow-hidden shadow-[0_50px_100px_-40px_rgba(27,11,58,0.6)] md:aspect-[5/6] rounded-3xl">
            <Image
              src="/photos/standard-room.jpg"
              alt="Freshly painted living room with a bold blue accent wall"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              quality={85}
              data-pimg
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          </div>

          {/* Glass badges floating over the photo */}
          <div data-reveal data-from="right" className="glass glass-dark absolute -right-3 top-10 w-60 p-5 md:-right-10">
            <p className="font-display text-4xl font-semibold text-cream">5-Year</p>
            <p className="mt-1 text-sm font-semibold text-cream/85">Workmanship warranty on painting and remodeling</p>
          </div>
          <div data-reveal data-from="left" className="glass glass-dark absolute -left-3 bottom-10 w-64 p-5 md:-left-8">
            <p className="eyebrow !text-[0.65rem]">Final walkthrough</p>
            <p className="mt-2 text-sm font-semibold leading-snug text-cream">
              Every project ends with an inspection and a customer walkthrough.
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <p data-reveal className="eyebrow !text-purple">The standard behind the finish</p>
          <h2 data-reveal className="font-display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02] text-ink">
            Professional isn&apos;t a label. It&apos;s a process.
          </h2>
          <p data-reveal className="mt-6 text-lg leading-relaxed text-ink/70">
            Our certification framework is designed to raise expectations for professionalism, craftsmanship and
            customer value. The goal is simple: make quality more repeatable instead of leaving it to chance.
          </p>
          <ol className="mt-10 grid gap-3">
            {standardChecklist.map((c, i) => (
              <li
                key={c}
                data-reveal
                data-from={i % 2 ? "left" : "right"}
                className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-white/70 px-5 py-4 shadow-[0_10px_30px_-20px_rgba(27,11,58,0.4)] backdrop-blur-xl"
              >
                <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple to-magenta text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-ink/85">{c}</span>
              </li>
            ))}
          </ol>
          <Link data-reveal href="/professional-standards" className="btn btn-primary mt-10">
            See what our standard means
          </Link>
        </div>
      </div>
    </section>
  );
}
