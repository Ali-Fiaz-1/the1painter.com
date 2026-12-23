import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import Link from "next/link";
import Reviews from "@/components/home/Reviews";
import { Cards, Split, Head } from "@/components/inner/Parts";
import { cities } from "@/content/cities";
import { topLevel } from "@/content/catalog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "The Number 1 Painter helps Greater Tulsa homeowners connect with screened independent painting and remodeling professionals.",
  alternates: { canonical: "/about-us" },
};

const values = [
  { title: "Be straight with people", body: "Say what we are: a referral and professional-matching service. The work is performed by independent professionals." },
  { title: "Screen before we refer", body: "Background checks and an evaluation of qualifications come before any homeowner project." },
  { title: "Clear scope", body: "Encourage written detail on surfaces, preparation, finishes and exclusions so nothing is assumed." },
  { title: "Respect the home", body: "A home is where people live. Protection, cleanliness and courtesy are part of the job." },
  { title: "Finish properly", body: "A final walkthrough turns done into agreed." },
  { title: "Stand behind quality", body: "Qualifying work may include a 5-year workmanship warranty under the project terms." },
];

export default function AboutPage() {
  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="Who we are"
        title="Because nobody wants Number 2 on your house."
        intro="A Greater Tulsa service that helps homeowners find the right independent professional for painting, repairs and remodeling."
        image="/services/home-remodeling.jpg"
        alt="Tradespeople working inside a home renovation"
        level="main"
      />
      <TrustMarquee />
      <Split
        eyebrow="About us"
        title="Local help choosing who works on your home."
        paragraphs={[
          `${site.fullName} serves homeowners, landlords and businesses across ${site.region}. The line in our name is half a joke and all serious: the person you let into your home should be a first choice, not a fallback.`,
          "We connect you with independent painting and remodeling professionals. Those in our referral network are screened and evaluated before they are eligible to receive homeowner projects.",
          "Our part is to understand your project, match it sensibly and help you know what to ask for. The professional prices it, schedules it and does the work.",
        ]}
        image="/services/about.jpg"
        alt="Loading a paint brush from a tray"
      />
      <Cards eyebrow="What we care about" title="The way we like things done." items={values} />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="What and where" title="Services across Greater Tulsa." />
          {[topLevel.map((s) => ({ name: s.title, href: `/services/${s.slug}` })), cities.map((c) => ({ name: c.name, href: `/areas/${c.slug}` }))].map((group, i) => (
            <div key={i} data-reveal className="mt-8 flex flex-wrap gap-3">
              {group.map((l) => <Link key={l.href} href={l.href} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-[0_12px_30px_-20px_rgba(27,11,58,0.6)] transition-colors hover:bg-purple hover:text-cream">{l.name}</Link>)}
            </div>
          ))}
        </div>
      </section>
      <Reviews />
      <CtaBand />
    </>
  );
}
