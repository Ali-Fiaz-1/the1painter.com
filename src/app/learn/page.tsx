import type { Metadata } from "next";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import Videos from "@/components/home/Videos";
import { Head } from "@/components/inner/Parts";
import { guides } from "@/content/guides";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "learn", {
  title: "Painting Guides & Learning Center | Tulsa",
  description: "Straight answers about paint costs, peeling and fading, cabinets, decks, drywall and brick for Tulsa-area properties, plus short training videos.",
  alternates: { canonical: "/learn" },
});
}

export default async function LearnPage() {
  const hero = await pageHero("learn");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Learning Center" }]}
        eyebrow="Customer learning center"
        title="Know what you are buying."
        intro="Understand the choices behind a better paint and remodeling project before you approve one."
        image="/media/learn-banner.jpg"
        alt="Hands choosing from paint color swatches"
        level="main"
      />
      <TrustMarquee />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Guides" title="Answers by topic." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <li key={g.slug} data-reveal>
                <Link href={`/learn/${g.slug}`} className="group flex h-full flex-col rounded-3xl bg-white p-8 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.55)] transition-transform duration-500 hover:-translate-y-2">
                  <span className="font-display text-5xl font-semibold text-purple/25 group-hover:text-magenta/50">0{i + 1}</span>
                  <span className="font-display mt-4 text-2xl font-semibold text-ink">{g.title}</span>
                  <span className="mt-3 leading-relaxed text-ink/70">{g.summary}</span>
                  <span className="mt-auto pt-6 text-sm font-bold text-purple">{g.items.length} questions answered &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Videos />
      <Extra type="page" slug="learn" />
      <CtaBand />
    </>
  );
}
