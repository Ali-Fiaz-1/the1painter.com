import { pageTitle } from "@/lib/title";
import type { Metadata } from "next";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import TrustMarquee from "@/components/home/TrustMarquee";
import BookingSteps from "@/components/inner/BookingSteps";
import Faqs from "@/components/inner/Faqs";
import { Cards, Head } from "@/components/inner/Parts";
import { cities } from "@/content/cities";
import { questions, site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";
import QuoteForm from "@/components/inner/QuoteForm";
import { catalog } from "@/content/catalog";
import { quoteFormOn } from "@/lib/cms/public";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "contact", {
  title: pageTitle("Contact Us & Free Estimate | Tulsa Painters"),
    description: "Contact The Number 1 Painter & Remodeling: call " + site.phone + " or book a free estimate online. Serving Tulsa and Northeast Oklahoma.",
  alternates: { canonical: "/contact" },
});
}

const ready = [
  { title: "The property address", body: "We confirm service availability by street address, not only by mailing ZIP code." },
  { title: "What you want done", body: "Rooms, surfaces, cabinets, siding, deck or a full list. Rough sizes are enough to start." },
  { title: "Anything damaged", body: "Cracks, stains, peeling paint, soft wood or past leaks. Photos help." },
  { title: "Your timing", body: "Move dates, tenants, guests or events we should plan around." },
  { title: "Colors and finishes", body: "What you have in mind, or tell us you would like advice." },
  { title: "Who decides", body: "For rentals and businesses, tell us who approves the scope and how we get access." },
];

export default async function ContactPage() {
  const hero = await pageHero("contact");
  const card = "group flex h-full flex-col rounded-3xl bg-white p-8 shadow-[0_30px_60px_-32px_rgba(27,11,58,0.55)] transition-transform duration-500 hover:-translate-y-2";
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Talk to us"
        title="Let’s talk about your project."
        intro="Call us or book a free estimate online. You deal directly with the company that does the work."
        image="/media/contact-banner.jpg"
        alt="Painter on a ladder working on a white house"
        level="main"
        showCtas={false}
      />
      <TrustMarquee />

      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Get in touch" title="Choose what is easiest." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div data-reveal>
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={card}>
                <span className="eyebrow !text-magenta">Fastest</span>
                <span className="font-display mt-4 text-3xl font-semibold text-ink">Book an estimate online</span>
                <span className="mt-3 leading-relaxed text-ink/70">Pick a time on our secure scheduling page.</span>
                <span className="btn btn-primary mt-8 self-start">Book online</span>
              </a>
            </div>
            <div data-reveal>
              <a href={site.phoneHref} className={card}>
                <span className="eyebrow !text-magenta">Speak with us</span>
                <span className="font-display mt-4 text-3xl font-semibold text-ink">{site.phone}</span>
                <span className="mt-3 leading-relaxed text-ink/70">Our owners are available 24/7 for customer service and project concerns.</span>
                <span className="btn btn-primary mt-8 self-start">Call now</span>
              </a>
            </div>
            <div data-reveal>
              <a href={site.gmbUrl} target="_blank" rel="noopener noreferrer" className={card}>
                <span className="eyebrow !text-magenta">Find us</span>
                <span className="font-display mt-4 text-3xl font-semibold text-ink">Google profile & map</span>
                <span className="mt-3 leading-relaxed text-ink/70">Reviews, photos and directions on Google.</span>
                <span className="btn btn-primary mt-8 self-start">Open Google</span>
              </a>
            </div>
          </div>
          <BookingSteps />
        </div>
      </section>

      {/* Plain hosting runs lead.php; the dashboard server takes the request itself. */}
      {(await quoteFormOn()) && <QuoteForm action={process.env.NEXT_PUBLIC_CMS ? "/api/lead/" : "/lead.php"} services={catalog.filter((s) => !s.parent).map((s) => s.title)} towns={cities.map((c) => c.name)} phone={site.phone} phoneHref={site.phoneHref} />}

      <Cards eyebrow="Before you call" title="Have these ready for a faster estimate." items={ready} />

      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:px-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="min-w-0">
            <Head eyebrow="Service area" title="Tulsa and Northeast Oklahoma." />
            <ul className="mt-8 flex flex-wrap gap-3">
              {cities.map((c) => (
                <li key={c.slug}><Link href={`/areas/${c.slug}`} className="block rounded-full bg-white px-4 py-2 text-sm font-bold text-ink ring-1 ring-ink/10 transition-colors hover:bg-purple hover:text-cream">{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div data-reveal className="min-h-[360px] overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_rgba(27,11,58,0.6)]">
            <iframe src={site.mapEmbedUrl} title={`${site.name} on Google Maps`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="h-full min-h-[360px] w-full border-0" />
          </div>
        </div>
      </section>

      <Faqs eyebrow="Questions" title="Before you book." items={[{ q: "I have a question about a past project. Who do I call?", a: `${site.owners} now operate ${site.fullName}. Call ${site.phone} with your project information and original written agreement so we can review the concern and help identify the next step.` }, ...questions]} />
      <Extra type="page" slug="contact" />
    </>
  );
}
