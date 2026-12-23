import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import Reviews from "@/components/home/Reviews";
import Faq from "@/components/home/Faq";
import TrustMarquee from "@/components/home/TrustMarquee";
import { topLevel, childrenOf } from "@/content/catalog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Painting & Remodeling Services in Greater Tulsa",
  description:
    "Residential painting, home remodeling, carpentry, general contracting and mold & moisture assessment in Greater Tulsa. Get matched with a qualified independent professional.",
};

const reasons = [
  { title: "Background checked", body: "Professionals in our referral network are checked before they are eligible for homeowner projects." },
  { title: "Qualifications evaluated", body: "Screening looks at qualifications, not just availability." },
  { title: "Matched to your project", body: "We review what you need and identify an appropriate independent professional." },
  { title: "Clear written scope", body: "Surfaces, preparation, finishes and exclusions are defined before work starts." },
  { title: "Final walkthrough", body: "Completion is a defined step, with an inspection and a walkthrough with you." },
  { title: "Warranty on qualifying work", body: "Qualifying work may include a 5-year workmanship warranty under the applicable project terms." },
];

export default function ServicesPage() {
  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Painting, repairs & remodeling"
        title="Our residential & commercial services."
        intro="Tell us about your project and we connect you with a qualified independent professional. Choose a service to see what it can include."
        image="/services/services-banner.jpg"
        alt="Two painters rolling a wall in red and blue"
        level="main"
      />

      <TrustMarquee />

      {/* Our services */}
      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow !text-purple">Our services</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,5.2vw,4.8rem)] font-semibold leading-[1.02] text-ink">
            Five ways we help with your home.
          </h2>
          <nav aria-label="Service categories" data-reveal className="mt-8 flex flex-wrap gap-3">
            {topLevel.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-[0_12px_30px_-20px_rgba(27,11,58,0.6)] transition-colors hover:bg-purple hover:text-cream">{s.title}</a>
            ))}
          </nav>

          <div className="mt-16 space-y-20 md:space-y-28">
            {topLevel.map((s, i) => (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link
                  href={`/services/${s.slug}`}
                  data-reveal
                  data-from={i % 2 ? "right" : "left"}
                  className={`sheen group block aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_50px_100px_-45px_rgba(27,11,58,0.65)] ${i % 2 ? "lg:order-2" : ""}`}
                >
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span aria-hidden className="font-display absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/90 text-xl font-semibold text-purple">0{i + 1}</span>
                </Link>
                <div data-reveal data-from={i % 2 ? "left" : "right"} className="min-w-0">
                  <h3 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.05] text-ink">{s.title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">{s.short}</p>
                  <ul className="mt-7 grid gap-2 sm:grid-cols-2">
                    {childrenOf(s.slug).map((c) => (
                      <li key={c.slug}>
                        <Link href={`/services/${c.slug}`} className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-ink shadow-[0_14px_30px_-24px_rgba(27,11,58,0.6)] transition-all hover:-translate-y-0.5 hover:text-magenta">
                          {c.title}<span aria-hidden className="transition-transform group-hover:translate-x-1">&rarr;</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="btn btn-primary mt-8">Explore {s.title}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About us */}
      <section data-tone="purple" className="relative overflow-hidden py-20 md:py-32">
        <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.05fr]">
          <div data-mask className="sheen aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_50px_100px_-40px_rgba(0,0,0,0.7)] lg:aspect-[5/6]">
            <Image src="/services/about.jpg" alt="Loading a paint brush from a tray" fill sizes="(min-width:1024px) 48vw, 100vw" data-pimg className="object-cover" />
          </div>
          <div>
            <p data-reveal className="eyebrow">About us</p>
            <h2 data-reveal className="font-display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02]">{site.tagline}</h2>
            <p data-reveal className="mt-7 text-lg leading-relaxed text-cream/85">
              {site.fullName} helps homeowners across {site.region} connect with independent painting and remodeling professionals.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-cream/75">
              Professionals in our referral network are screened and evaluated before they are eligible to receive homeowner project opportunities. Painting and remodeling work is performed by the independent professionals matched with you.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-cream/75">
              Our goal is simple: a clear scope, careful preparation and a finish you are glad to live with.
            </p>
            <div data-reveal className="mt-9 flex flex-wrap gap-4">
              <Link href="/estimate" className="btn btn-primary">Request a Free Estimate</Link>
              <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow !text-purple">Why choose us</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.02] text-ink">
            A better way to find the right professional.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <article key={r.title} data-reveal className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)] transition-transform duration-500 hover:-translate-y-2">
                <span aria-hidden className="font-display pointer-events-none absolute -right-2 -top-6 text-[7rem] font-semibold text-purple/10 transition-colors duration-500 group-hover:text-magenta/20">{i + 1}</span>
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-magenta to-purple text-lg font-bold text-white">&#10003;</span>
                <h3 className="font-display mt-6 text-2xl font-semibold text-ink">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Reviews />
      <Faq />
      <CtaBand />
    </>
  );
}
