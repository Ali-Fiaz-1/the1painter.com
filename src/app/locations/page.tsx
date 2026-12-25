import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import Faqs from "@/components/inner/Faqs";
import BookingSteps from "@/components/inner/BookingSteps";
import Reviews from "@/components/home/Reviews";
import TrustMarquee from "@/components/home/TrustMarquee";
import { cities } from "@/content/cities";
import { topLevel, childrenOf } from "@/content/catalog";
import { site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "locations", {
  title: "Service Areas in Greater Tulsa, Oklahoma",
  description: "House painters and remodelers serving Tulsa, Broken Arrow, Bixby, Jenks, Owasso, Sapulpa, Sand Springs, Glenpool, Coweta, Wagoner, Catoosa and Claremore.",
  alternates: { canonical: "/locations" },
});
}

const conditions = [
  { title: "Strong summer sun", body: "Sun-facing walls, doors, decks and fences tend to fade and dry out first. Ask which exterior coating or stain suits those sides." },
  { title: "Storms and hail", body: "After rough weather, check siding, trim and fences for chips and cracks where water can get in, and repair them before painting." },
  { title: "Humid spells", body: "Moisture trapped behind a coating leads to peeling and mildew. Surfaces should be dry, and bathrooms and laundry rooms need finishes suited to damp air." },
  { title: "Freezing nights", body: "Water in open joints and soft wood expands when it freezes. Caulking and wood repair before the cold season protect the finish." },
];

const properties = [
  { title: "Family homes", body: "Interior and exterior painting, cabinets, kitchens, bathrooms, decks and everyday repairs." },
  { title: "Apartments & rentals", body: "Unit repaints, common-area improvements and make-ready work between tenants." },
  { title: "Short-term rentals", body: "Touch-ups and improvements planned around the days the property is empty." },
  { title: "Commercial spaces", body: "Offices, shops and workplaces, with work planned around the hours you are open." },
];

const faqs = [
  { q: "Do you serve my address?", a: "Send the physical property address with your request. The ZIP codes on this page are representative of our service region rather than exact boundaries, and availability is confirmed for each project." },
  { q: "My town is not listed. Can I still ask?", a: `Yes. Call ${site.phone} or request an estimate with the property address and we will confirm whether a professional is available.` },
  { q: "Is every service offered in every community?", a: "You can request any listed service. What can be scheduled depends on the project and on professional availability." },
  { q: "Can I use my mailing ZIP code?", a: "Use the address where the work will happen. A mailing or PO box ZIP code does not identify the jobsite; for example, 74018 in Claremore is a mailing code." },
  { q: "Who will do the work at my home?", a: "Our own team. We assign a dedicated project manager and discuss pricing, scheduling and the details with you." },
];

export default async function LocationsPage() {
  const hero = await pageHero("locations");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Service Areas" }]}
        eyebrow="Greater Tulsa communities we serve"
        title="Painters and remodelers near you."
        intro="Twelve communities around Tulsa, one place to request painting, repair and remodeling work. Choose yours to see its ZIP codes and neighborhoods."
        image="/services/areas-banner.jpg"
        alt="Aerial view of a tree-lined residential neighborhood"
        level="main"
      />

      <TrustMarquee />

      {/* Overview */}
      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p data-reveal className="eyebrow !text-purple">Local service</p>
            <h2 data-reveal className="font-display mt-5 text-[clamp(2.3rem,4.8vw,4.4rem)] font-semibold leading-[1.02] text-ink">Painting and remodeling across {site.region}.</h2>
            <div className="mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/70">
              <p data-reveal>{site.fullName} paints and remodels for homeowners, landlords and businesses in and around Tulsa. You hire us directly.</p>
              <p data-reveal>Homes here differ a great deal, from older houses with wood trim and plaster to new subdivisions with drywall and fiber siding. That is why each request starts with your property: where it is, what condition it is in and what you want done.</p>
              <p data-reveal>Tell us the address and the work. We confirm availability for your address and arrange your estimate.</p>
            </div>
            <div data-reveal className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary">Request a Free Estimate</Link>
              <a href="#communities" className="text-sm font-bold text-purple hover:text-magenta">See all communities &rarr;</a>
            </div>
          </div>
          <div data-mask className="sheen aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_50px_100px_-45px_rgba(27,11,58,0.65)]">
            <Image src="/services/areas-street.jpg" alt="Homes along a shaded residential street" fill sizes="(min-width:1024px) 48vw, 100vw" data-pimg className="object-cover" />
          </div>
        </div>
      </section>

      {/* Communities */}
      <section id="communities" data-tone="purple" className="relative scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Our communities</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03]">Where would you like the work done?</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cities.map((c, i) => (
              <Link key={c.slug} href={`/areas/${c.slug}`} data-reveal className="group flex flex-col rounded-3xl bg-cream p-7 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:-translate-y-2">
                <span aria-hidden className="text-xs font-bold tracking-widest text-magenta">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display mt-2 block text-3xl font-semibold">{c.name}</span>
                <span className="mt-3 block text-sm leading-relaxed text-ink/70">{c.blurb}</span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {c.areas?.map((a) => <span key={a} className="rounded-full bg-purple/10 px-3 py-1 text-xs font-semibold text-purple">{a}</span>)}
                </span>
                <span className="mt-auto block pt-6 text-sm font-bold text-purple transition-colors group-hover:text-magenta">View {c.name} &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ZIP codes */}
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 md:px-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="min-w-0">
            <p data-reveal className="eyebrow !text-purple">ZIP codes</p>
            <h2 data-reveal className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.04] text-ink">Check your ZIP code.</h2>
            <p data-reveal className="mt-5 max-w-md leading-relaxed text-ink/70">These are representative ZIP codes within our service region, not exclusive boundaries. We confirm availability using your physical property address.</p>
          </div>
          <dl className="min-w-0 divide-y divide-ink/10 rounded-3xl bg-white px-6 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)] md:px-9">
            {cities.map((c) => (
              <div key={c.slug} data-reveal className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-display text-xl font-semibold text-ink">{c.name}</dt>
                <dd className="text-sm font-semibold leading-relaxed text-purple">{[...(c.zips ?? []), ...(c.moreZips ?? [])].join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Property types and services */}
      <section data-tone="magenta" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">What we can do at your property</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03]">Every kind of property, one request.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {properties.map((p) => (
              <article key={p.title} data-reveal className="glass glass-dark rounded-3xl p-8" data-tilt>
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">{p.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {topLevel.map((p) => (
              <div key={p.slug} data-reveal className="min-w-0">
                <Link href={`/services/${p.slug}`} className="font-display text-xl font-semibold transition-colors hover:text-teal">{p.title}</Link>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {childrenOf(p.slug).map((s) => (
                    <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-cream/75 transition-colors hover:text-teal">{s.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local conditions and booking */}
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow !text-purple">Oklahoma conditions</p>
          <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.03] text-ink">What the weather asks of your paint.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {conditions.map((c) => (
              <article key={c.title} data-reveal className="rounded-3xl border-t-4 border-magenta bg-white p-7 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)]">
                <h3 className="font-display text-2xl font-semibold text-ink">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{c.body}</p>
              </article>
            ))}
          </div>
          <BookingSteps />
        </div>
      </section>

      <Reviews />

      {/* Map */}
      <section data-tone="ink" className="relative py-16 md:py-24">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Find us on Google</p>
          <div data-reveal className="mt-8 overflow-hidden rounded-3xl bg-white/10 p-2 shadow-2xl md:p-3">
            <iframe
              title="The Number 1 Painter on Google Maps"
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-[320px] w-full rounded-2xl border-0 md:h-[460px]"
            />
          </div>
        </div>
      </section>

      <Faqs eyebrow="Service area FAQs" title="Questions about where we work." items={faqs} />
      <Extra type="page" slug="locations" />
      <CtaBand />
    </>
  );
}
