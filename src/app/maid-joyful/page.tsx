import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import { Cards, Head } from "@/components/inner/Parts";
import { site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "maid-joyful", {
  title: "Maid Joyful Cleaning | Our Sister Company",
  description: "Maid Joyful Cleaning Co. is our sister company: post-construction, move-in, move-out and turnover cleaning, with offers on qualifying projects.",
  alternates: { canonical: "/maid-joyful" },
});
}

const services = [
  { title: "Post-construction cleanup", body: "Ordinary job-related dust removed after painting or remodeling." },
  { title: "One-time residential cleaning", body: "A thorough clean for your home." },
  { title: "Move-in and move-out", body: "Ready for keys to change hands." },
  { title: "Apartment and rental turnover", body: "Coordinated with make-ready work." },
  { title: "Short-term rental cleaning", body: "Prepared for the next guest." },
  { title: "Sister-company discounts", body: "Ask about savings when you use both companies." },
];

export default async function MaidJoyfulPage() {
  const hero = await pageHero("maid-joyful");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Maid Joyful" }]}
        eyebrow="Our sister company"
        title="Clean homes. Joyful hearts."
        intro="Maid Joyful Cleaning Co. helps you enjoy the result of your painting, remodeling or make-ready project."
        image="/media/cleaning-banner.jpg"
        alt="Person cleaning a bright living room floor"
        level="main"
      />
      <TrustMarquee />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal data-from="left" className="rounded-3xl bg-white p-10 shadow-[0_40px_80px_-40px_rgba(27,11,58,0.55)]">
            <Image src="/media/maid-joyful-logo.webp" alt="Maid Joyful Cleaning Co. logo" width={700} height={560} className="mx-auto h-auto w-full max-w-md" />
          </div>
          <div className="min-w-0">
            <Head eyebrow="The offer" title="A complimentary one-time clean on qualifying projects." />
            <p data-reveal className="mt-7 text-lg leading-relaxed text-ink/70">
              Customers who choose {site.fullName} may qualify for a complimentary one-time cleaning service performed by {site.sisterName} We confirm the qualifying project, included cleaning scope and scheduling in writing before work begins.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-ink/70">
              We are responsible for your painting and remodeling work. Cleaning is performed by Maid Joyful under its agreed cleaning scope.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary">Ask about the offer</Link>
              <a href={site.sisterUrl} target="_blank" rel="noopener" className="self-center text-sm font-bold text-purple hover:text-magenta">Visit MaidJoyful.com &rarr;</a>
            </div>
          </div>
        </div>
      </section>
      <Cards eyebrow="Cleaning services" title="For homes and rental properties." items={services} />
      <Extra type="page" slug="maid-joyful" />
      <CtaBand title="Finished, and ready to enjoy." />
    </>
  );
}
