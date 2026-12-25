import type { Metadata } from "next";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import { SavingsCalculator } from "@/components/inner/Calculators";
import { Head } from "@/components/inner/Parts";
import { pageTitle } from "@/lib/title";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "diy-savings", {
  title: pageTitle("DIY Painting Savings Calculator"),
  description: "See what you might save by painting the easier areas yourself while our team handles the high, technical and finish-critical work.",
  alternates: { canonical: "/diy-savings" },
});
}

export default async function DiySavingsPage() {
  const hero = await pageHero("diy-savings");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "DIY Savings" }]}
        eyebrow="DIY partnership"
        title="DIY savings calculator."
        intro="You take the easier parts. We take the high and finish-critical ones."
        image="/media/diy-banner.jpg"
        alt="People painting a wall with a roller beside a ladder"
        level="category"
      />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <Head eyebrow="Calculator" title="Try your own numbers." />
          <div className="mt-10">
            <SavingsCalculator />
          </div>
          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-bold text-purple">
            <Link href="/services/diy-partnership" className="hover:text-magenta">How the DIY partnership works &rarr;</Link>
            <Link href="/cost-calculator" className="hover:text-magenta">Painting cost calculator &rarr;</Link>
          </p>
        </div>
      </section>
      <Extra type="page" slug="diy-savings" />
      <CtaBand />
    </>
  );
}
