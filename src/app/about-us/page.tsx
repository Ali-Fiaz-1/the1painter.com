import { pageTitle } from "@/lib/title";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import Reviews from "@/components/home/Reviews";
import { Cards, Head, Split } from "@/components/inner/Parts";
import { cities } from "@/content/cities";
import { topLevel } from "@/content/catalog";
import { site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "about-us", {
  title: pageTitle("About Us | Locally Owned Tulsa Painting Company"),
  description: `Meet ${site.owners}, owners of The Number 1 Painter & Remodeling. Certified painters, daily quality checks and owner access 24/7.`,
  alternates: { canonical: "/about-us" },
});
}

const values = [
  { title: "Direct company accountability", body: "You hire us. Responsibility for the finished work stays with us." },
  { title: "Written estimates and scope", body: "What is included, how it will be prepared and what it costs are set out before work starts." },
  { title: "Respect for your property", body: "Floors, belongings and work areas are protected and kept organized." },
  { title: "Daily checks and walkthrough", body: "Your project manager visits every active day, then walks the result with you." },
  { title: "Five-year warranty", body: "Workmanship warranty on painting and remodeling work." },
  { title: "Customer-friendly", body: "Our goal is to be the most customer-friendly painting company in Northeast Oklahoma. We want to show you, not just tell you." },
];

export default async function AboutPage() {
  const hero = await pageHero("about-us");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Locally owned"
        title="Meet The Number 1 Painter."
        intro="A locally owned painting and remodeling company committed to earning your trust through our work."
        image="/services/home-remodeling.jpg"
        alt="Tradespeople working inside a home renovation"
        level="main"
      />
      <TrustMarquee />

      <section data-tone="ink" className="section-light relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div data-mask className="sheen relative aspect-[6/5] overflow-hidden rounded-3xl bg-white shadow-[0_50px_100px_-45px_rgba(27,11,58,0.65)]">
            <Image src="/media/owners.webp" alt={`${site.owners}, owners of ${site.fullName}`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain object-bottom" />
          </div>
          <div className="min-w-0">
            <Head eyebrow="Meet the owners" title="Joshua & Misty McGee." />
            <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink/70">
              <p data-reveal>We serve homeowners and businesses throughout Northeast Oklahoma. When you hire us, you hire the company responsible for the finished work, quality control and your experience.</p>
              <p data-reveal>We are available 24/7 for customer service and project concerns, so you are never left wondering who to talk to.</p>
              <p data-reveal className="font-display text-2xl text-purple">&ldquo;{site.tagline}&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      <Cards eyebrow="Our commitment" title="The Number 1 Standard." items={values} />

      <Split
        eyebrow="Our sister company"
        title="A beautiful finish. A joyful clean."
        paragraphs={[
          "Maid Joyful Cleaning Co. completes the experience with post-construction cleanup, move-in and move-out cleaning, rental turnover cleaning and residential cleaning.",
          "Ask about sister-company discounts and a complimentary one-time cleaning service on qualifying painting and remodeling projects.",
        ]}
        image="/services/about.jpg"
        alt="Loading a paint brush from a tray"
      />

      <section data-tone="ink" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="What we do" title="Painting, remodeling and property services." dark />
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            {topLevel.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 hover:bg-cream hover:text-ink">{s.title}</Link>)}
            <Link href="/maid-joyful" className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 hover:bg-cream hover:text-ink">Maid Joyful cleaning</Link>
          </div>
          <p data-reveal className="eyebrow mt-12">Where we work</p>
          <div data-reveal className="mt-5 flex flex-wrap gap-3">
            {cities.map((c) => <Link key={c.slug} href={`/areas/${c.slug}`} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 hover:bg-cream hover:text-ink">{c.name}</Link>)}
          </div>
        </div>
      </section>

      <Reviews />
      <Extra type="page" slug="about-us" />
      <CtaBand title="Let us show you the difference." />
    </>
  );
}
