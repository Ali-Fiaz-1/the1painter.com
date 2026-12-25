import { pageTitle } from "@/lib/title";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import Faqs from "@/components/inner/Faqs";
import BookingSteps from "@/components/inner/BookingSteps";
import Reviews from "@/components/home/Reviews";
import TrustMarquee from "@/components/home/TrustMarquee";
import { Cards, Head } from "@/components/inner/Parts";
import { cities, cityBySlug } from "@/content/cities";
import { itemBySlug, topLevel, childrenOf } from "@/content/catalog";
import { site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { itemData, loadContent } from "@/lib/cms/content";
import { withSeo } from "@/lib/cms/seo";

export async function generateStaticParams() {
  await loadContent();
  return cities.map((c) => ({ city: c.slug }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  await loadContent();
  const c = cityBySlug(city);
  if (!c) return {};
  const title = `House Painters & Remodeling in ${c.name}, OK`;
  const description = `Hire painters and remodelers directly in ${c.name}, OK (${c.zips?.slice(0, 3).join(", ")}). Interior, exterior, cabinets, repairs and make-ready. 5-year workmanship warranty.`;
  return withSeo("area", city, { title: pageTitle(title), description, alternates: { canonical: `/areas/${c.slug}` }, openGraph: { title, description, images: [`/areas/${c.slug}.jpg`] } });
}

const popular = ["interior-painting", "exterior-painting", "cabinet-painting", "bathroom-remodeling", "kitchen-remodeling", "deck-staining", "drywall-repair", "popcorn-ceiling-removal"];

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  await loadContent();
  const c = cityBySlug(city);
  if (!c) notFound();
  const others = cities.filter((x) => x.slug !== c.slug);
  const zips = [...(c.zips ?? []), ...(c.moreZips ?? [])];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Painting and remodeling in ${c.name}, OK`,
      serviceType: "House painting and remodeling",
      areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: "Oklahoma" } },
      provider: { "@id": `${siteUrl}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [["Home", ""], ["Service Areas", "/locations"], [c.name, `/areas/${c.slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
    },
  ];

  const reasons = [
    { title: "You hire us directly", body: `One company is responsible for your ${c.name} project: scope, management, quality and your experience.` },
    { title: "A project manager daily", body: "Every job has a dedicated project manager who visits the jobsite each day during active work." },
    { title: "Certified painters", body: "All our painters complete our extensive internal certification before performing painting work." },
    { title: "Owners available 24/7", body: "Direct access for customer service and project concerns." },
    { title: "Five-year workmanship warranty", body: "For painting and remodeling projects, under the terms in your written documents." },
    { title: "Cleaning offers", body: "Ask about sister-company Maid Joyful discounts and a complimentary one-time clean on qualifying projects." },
  ];

  const faqs = [
    { q: `Do you paint houses in ${c.name}?`, a: `Yes. We provide interior, exterior, cabinet and commercial painting, plus remodeling and repairs, in ${c.name}. We confirm availability for your street address.` },
    { q: `Which ${c.name} ZIP codes do you serve?`, a: `Representative ZIP codes include ${zips.join(", ")}. These are not exact service boundaries, so send us the property address.` },
    { q: `How do I get an estimate in ${c.name}?`, a: `Call ${site.phone} or book online. We look at the project, then explain the written scope, price and schedule.` },
    { q: "Do you work on rentals and apartments?", a: "Yes. We offer apartment, rental and short-term rental painting and make-ready services, with optional cleaning by Maid Joyful." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <InnerHero
        override={await itemData("area", c.slug)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Service Areas", href: "/locations" }, { label: c.name }]}
        eyebrow={`${c.name}, Oklahoma`}
        title={`Painting & remodeling in ${c.name}.`}
        intro={`Hire our company directly for painting, remodeling and repairs in ${c.name}, backed by a 5-year workmanship warranty.`}
        image={`/areas/${c.slug}.jpg`}
        alt={c.slug === "tulsa" ? "Downtown Tulsa skyline" : "House with a freshly finished exterior"}
        level="category"
      />

      <TrustMarquee />

      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <Head eyebrow={`Your local ${c.name} painters`} title={`House painters and remodelers serving ${c.name}.`} />
            <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink/70">
              <p data-reveal>{c.blurb}</p>
              <p data-reveal>Tell us the address, what you want done and when. We evaluate the project, put the scope, price and schedule in writing and then manage the work ourselves.</p>
              <p data-reveal>Homeowners, landlords, short-term rental hosts and businesses in {c.name} can all request an estimate.</p>
            </div>
          </div>
          <div data-reveal data-from="right" className="min-w-0 self-start rounded-3xl bg-white p-8 shadow-[0_40px_80px_-40px_rgba(27,11,58,0.55)]">
            <p className="eyebrow !text-purple">ZIP codes</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {zips.map((z) => <li key={z} className="rounded-full bg-purple/10 px-3.5 py-1.5 text-sm font-bold text-purple">{z}</li>)}
            </ul>
            <p className="mt-5 text-sm text-ink/60">Representative ZIP codes, not exact boundaries. We confirm availability by street address.</p>
            <Link href="/contact" className="btn btn-primary mt-7">Request a Free Estimate</Link>
          </div>
        </div>
      </section>

      {c.areas && (
        <section data-tone="magenta" className="relative py-20 md:py-28">
          <div className="mx-auto max-w-[1500px] px-5 md:px-10">
            <Head eyebrow="Neighborhoods" title={`Where we work around ${c.name}.`} dark />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {c.areas.map((a) => (
                <article key={a} id={a.toLowerCase().replace(/[^a-z0-9]+/g, "-")} data-reveal className="glass glass-dark scroll-mt-28 rounded-3xl p-7">
                  <h3 className="font-display text-2xl font-semibold">Painters in {a}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/80">
                    Interior, exterior and cabinet painting, drywall repair, deck and fence staining and remodeling for homes in {a}.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Popular requests" title={`What ${c.name} customers can book.`} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((slug) => {
              const s = itemBySlug(slug);
              if (!s) return null;
              return (
                <li key={slug} data-reveal>
                  <Link href={`/services/${slug}`} className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-[0_24px_50px_-32px_rgba(27,11,58,0.55)] transition-transform duration-500 hover:-translate-y-2">
                    <span className="font-display text-xl font-semibold text-ink group-hover:text-magenta">{s.title} in {c.name}</span>
                    <span className="mt-3 text-sm leading-relaxed text-ink/70">{s.short}</span>
                    <span className="mt-auto pt-5 text-sm font-bold text-purple">Learn more &rarr;</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Cards eyebrow="Why choose us" title={`Why ${c.name} hires us.`} items={reasons} />

      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="All services" title={`Every service available in ${c.name}.`} />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {topLevel.map((p) => (
              <div key={p.slug} data-reveal>
                <Link href={`/services/${p.slug}`} className="font-display block border-b border-ink/15 pb-2 text-xl font-semibold text-ink hover:text-magenta">{p.title}</Link>
                <ul className="mt-3 space-y-1.5">
                  {childrenOf(p.slug).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-sm text-ink/70 hover:text-purple">{s.title}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
          <BookingSteps />
        </div>
      </section>

      <Reviews />
      <Faqs eyebrow={`${c.name} FAQs`} title={`Questions from ${c.name}.`} items={faqs} />

      <section data-tone="ink" className="relative py-16 md:py-20">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Nearby communities</p>
          <div data-reveal className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/areas/${o.slug}`} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition-colors hover:bg-cream hover:text-ink">{o.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <Extra type="area" slug={c.slug} />
      <CtaBand title={`Ready to start your ${c.name} project?`} />
    </>
  );
}
