import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import ServiceCard from "@/components/inner/ServiceCard";
import Faqs from "@/components/inner/Faqs";
import BookingSteps from "@/components/inner/BookingSteps";
import BeforeAfter from "@/components/home/BeforeAfter";
import Reviews from "@/components/home/Reviews";
import ReviewsSlider from "@/components/home/ReviewsSlider";
import { catalog, itemBySlug, childrenOf } from "@/content/catalog";
import { serviceDetails } from "@/content/serviceDetails";
import { cities } from "@/content/cities";
import TrustMarquee from "@/components/home/TrustMarquee";
import { questions } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => catalog.map((i) => ({ slug: i.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = itemBySlug(slug);
  return item ? { title: `${item.title} in Greater Tulsa`, description: item.intro } : {};
}

// Services whose overview shows the old-to-new slider instead of a photo.
const transformKey: Record<string, string> = {
  "exterior-painting": "exterior",
  "kitchen-remodeling": "kitchen",
  "bathroom-remodeling": "bathroom",
};

/** Individual services (no group pages), used by the "Other services" slider. */
const leaves = catalog.filter((i) => childrenOf(i.slug).length === 0);

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const item = itemBySlug(slug);
  if (!item) notFound();
  const detail = serviceDetails[item.slug];
  const parent = item.parent ? itemBySlug(item.parent) : undefined;
  const kids = childrenOf(item.slug);
  const included = item.include.length ? item.include : kids.map((k) => k.title);
  const transform = transformKey[item.slug];
  // Same family first; never the current page or cards already shown on it.
  const others = leaves
    .filter((s) => s.slug !== item.slug && s.parent !== item.slug)
    .sort((a, b) => Number(b.parent === item.parent) - Number(a.parent === item.parent));

  return (
    <>
      <InnerHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          ...(parent ? [{ label: parent.title, href: `/services/${parent.slug}` }] : []),
          { label: item.title },
        ]}
        eyebrow={parent ? parent.title : "Greater Tulsa home improvement"}
        title={item.title}
        intro={item.intro}
        alt={item.alt}
        image={`/services/${item.slug}-banner.jpg`}
        level={item.parent ? "detail" : "category"}
      />

      <TrustMarquee />

      {/* 1. Service overview */}
      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className={`mx-auto grid max-w-[1500px] items-center gap-14 px-5 md:px-10 ${transform ? "" : "lg:grid-cols-2"}`}>
          <div className={transform ? "max-w-3xl" : ""}>
            <p data-reveal data-from="left" className="eyebrow !text-purple">Service overview</p>
            <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03] text-ink">
              {item.title}, planned properly.
            </h2>
            <p data-reveal data-from="left" className="mt-6 text-lg leading-relaxed text-ink/75">{item.short}</p>
            {item.design && <p data-reveal data-from="left" className="mt-4 leading-relaxed text-ink/70">{item.design}</p>}
            <p data-reveal data-from="left" className="mt-4 leading-relaxed text-ink/70">
              Tell us what you want changed and we connect you with a qualified independent professional in the Greater Tulsa area. They discuss scope, pricing and scheduling with you directly.
            </p>
          </div>
          {transform ? (
            <div data-reveal><BeforeAfter start={transform} tabs={false} dark={false} /></div>
          ) : (
            <div data-mask className="sheen aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_50px_100px_-40px_rgba(27,11,58,0.6)]">
              <Image src={item.image} alt={item.alt} fill sizes="(min-width:1024px) 50vw, 100vw" data-pimg className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* 2. Why choose us for this service */}
      <section data-tone="purple" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Why choose us</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03]">
            Why homeowners start here for {item.title.toLowerCase()}.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[...detail.why, { title: "Screened professionals", body: "Professionals in our referral network are background checked and have their qualifications evaluated." }].map((w, i) => (
              <div key={w.title} data-reveal data-from={i % 2 ? "down" : undefined} className="h-full">
              <article data-tilt className="glass glass-dark h-full p-7">
                <span className="font-display grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-magenta to-purple text-lg font-semibold">{i + 1}</span>
                <h3 className="font-display mt-6 text-2xl font-semibold leading-tight">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/80">{w.body}</p>
              </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Service details: included, options, booking */}
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p data-reveal data-from="left" className="eyebrow !text-purple">Service details</p>
              <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] text-ink">What can be included</h2>
              <p data-reveal data-from="left" className="mt-5 max-w-md text-ink/70">The final list is set in your written scope, after the professional has seen the project.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {included.map((t) => (
                <li key={t} data-reveal data-from="right" className="flex items-start gap-4 rounded-2xl bg-white px-5 py-5 shadow-[0_18px_40px_-28px_rgba(27,11,58,0.4)]">
                  <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-magenta to-purple text-xs font-bold text-white">&#10003;</span>
                  <span className="font-semibold text-ink">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <h3 data-reveal className="font-display mt-20 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold text-ink">Common options</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {detail.options.map((o) => (
              <article key={o.title} data-reveal className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)] transition-transform duration-500 hover:-translate-y-2">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-25 bg-gradient-to-r from-magenta via-purple to-teal transition-transform duration-500 group-hover:scale-x-100" />
                <h4 className="font-display text-2xl font-semibold text-ink">{o.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{o.body}</p>
              </article>
            ))}
          </div>

          <BookingSteps />
        </div>
      </section>

      {/* Group pages also list their own services */}
      {kids.length > 0 && (
        <section data-tone="purple" className="relative py-20 md:py-28">
          <div className="mx-auto max-w-[1500px] px-5 md:px-10">
            <h2 data-reveal className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold">{item.title} services</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {kids.map((c) => <ServiceCard key={c.slug} item={c} />)}
            </div>
          </div>
        </section>
      )}

      {/* 4. Other services slider */}
      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal data-from="left" className="eyebrow !text-purple">Other services</p>
          <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] text-ink">Planning more than one job?</h2>
          <div data-reveal>
            <ReviewsSlider noun="service">
              {others.map((c) => <ServiceCard key={c.slug} item={c} reveal={false} />)}
            </ReviewsSlider>
          </div>
        </div>
      </section>

      {/* 5. Customer reviews */}
      <Reviews />

      {/* 6. Service FAQs */}
      <Faqs title={`${item.title} questions.`} items={[...detail.faqs, ...questions.slice(0, 1), ...questions.slice(3, 4)]} />

      <section data-tone="ink" className="relative py-16 md:py-20">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Where we serve</p>
          <div data-reveal className="mt-5 flex flex-wrap gap-3">
            {cities.map((c) => (
              <Link key={c.slug} href={`/areas/${c.slug}`} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition-colors hover:bg-cream hover:text-ink">{c.name}</Link>
            ))}
          </div>
          <p className="mt-5 text-sm text-cream/60">Service availability depends on the project and professional availability.</p>
        </div>
      </section>

      <CtaBand title={`Ready to talk about ${item.title.toLowerCase()}?`} />
    </>
  );
}
