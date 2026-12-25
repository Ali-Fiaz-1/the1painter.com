import type { Metadata } from "next";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import { CostCalculator } from "@/components/inner/Calculators";
import { Head } from "@/components/inner/Parts";
import { pageTitle } from "@/lib/title";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "cost-calculator", {
  title: pageTitle("House Painting Cost Calculator"),
  description: "Get a planning range for interior, exterior, cabinet, deck and fence painting, then request a written estimate from our Tulsa-area team.",
  alternates: { canonical: "/cost-calculator" },
});
}

export default async function CostCalculatorPage() {
  const hero = await pageHero("cost-calculator");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Cost Calculator" }]}
        eyebrow="Plan your budget"
        title="Painting cost calculator."
        intro="A quick planning range before you request a written estimate."
        image="/media/cost-banner.jpg"
        alt="Chart of paint color samples"
        level="category"
      />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <Head eyebrow="Calculator" title="Try your own numbers." />
          <div className="mt-10">
            <CostCalculator />
          </div>
          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-bold text-purple">
            <Link href="/learn/house-painting-cost" className="hover:text-magenta">Tulsa painting price ranges &rarr;</Link>
            <Link href="/diy-savings" className="hover:text-magenta">DIY savings calculator &rarr;</Link>
          </p>
        </div>
      </section>
      <Extra type="page" slug="cost-calculator" />
      <CtaBand />
    </>
  );
}
