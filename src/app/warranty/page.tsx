import { pageTitle } from "@/lib/title";
import type { Metadata } from "next";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import Faqs from "@/components/inner/Faqs";
import { Cards, Head } from "@/components/inner/Parts";
import { site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "warranty", {
  title: pageTitle("5-Year Painting & Remodeling Workmanship Warranty"),
  description: "Our painting and remodeling projects carry a 5-year workmanship warranty. See what it may cover, what it does not and how to request help.",
  alternates: { canonical: "/warranty" },
});
}

const lists = [
  { title: "Painting coverage may include", items: ["Peeling, bubbling or adhesion failure caused by improper preparation or application", "Workmanship-related blistering, cracking or flaking", "Other conditions in your written warranty, including qualifying fading or chalking beyond ordinary wear"] },
  { title: "Remodeling coverage", items: ["The same five-year workmanship warranty applies to remodeling projects", "Concerns relating to workmanship under your agreed scope, such as applicable installation or finish defects", "The written warranty for each project defines coverage, exclusions and terms"] },
  { title: "Not normally covered", items: ["Ordinary wear, accidents, abuse or neglect", "Natural disasters and structural problems", "Changes to the surface after completion", "Transferability and other conditions depend on your written warranty"] },
];

const claim = [
  { title: "Contact us", body: "Reach us within the warranty period. Describe the issue and give the property address and project details." },
  { title: "We review it", body: "We look at the affected area and determine whether it falls under your written workmanship warranty." },
  { title: "We correct it", body: "If covered, we arrange the corrective work under your written warranty terms." },
];

export default async function WarrantyPage() {
  const hero = await pageHero("warranty");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Warranty" }]}
        eyebrow="Painting & remodeling"
        title="Five-year workmanship warranty."
        intro="We back our painting and remodeling projects. The coverage, exclusions and claim process are stated in your written project documents."
        image="/media/warranty-banner.jpg"
        alt="Painted entry railing beside a home"
        level="main"
      />
      <TrustMarquee />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Coverage" title="What it means for you." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {lists.map((l) => (
              <article key={l.title} data-reveal className="rounded-3xl border-t-4 border-magenta bg-white p-8 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)]">
                <h3 className="font-display text-2xl font-semibold text-ink">{l.title}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/75">
                  {l.items.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="text-magenta">&#10003;</span>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p data-reveal className="mt-10 text-ink/70">Read about <Link href="/professional-standards" className="font-bold text-purple hover:text-magenta">the standard behind the finish</Link>.</p>
        </div>
      </section>
      <Cards eyebrow="Making a claim" title="How to request warranty help." items={claim} />
      <Faqs
        eyebrow="Warranty FAQs"
        title="Common questions."
        items={[
          { q: "How long is the warranty?", a: "Five years on workmanship for painting and remodeling projects, under the written terms of your project." },
          { q: "Does it cover everyday wear?", a: "No. Ordinary wear, accidents, abuse and neglect are not normally covered." },
          { q: "Whom do I contact?", a: `Call ${site.phone}. You hired our company directly, so you deal with us.` },
        ]}
      />
      <Extra type="page" slug="warranty" />
      <CtaBand />
    </>
  );
}
