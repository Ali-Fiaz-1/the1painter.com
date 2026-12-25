import { pageTitle } from "@/lib/title";
import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import ReviewWall from "@/components/inner/ReviewWall";
import { Cards, Head } from "@/components/inner/Parts";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";
import ContentSync from "@/components/cms/ContentSync";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "reviews", {
  title: pageTitle("Customer Reviews | Tulsa Painters & Remodelers"),
  description: `Read ${reviews.length} Google reviews of our painting and remodeling team: preparation, communication, carpentry, brick, cabinets and exteriors.`,
  alternates: { canonical: "/reviews" },
});
}

const tips = [
  { title: "Look for your kind of job", body: "Filter by exterior, interior, brick, cabinets or repairs to read about work like yours." },
  { title: "Read about the process", body: "Comments on preparation, daily cleanup and communication tell you what a project feels like." },
  { title: "Ask us anything", body: "Raise any question during your estimate. Our owners are available 24/7 for concerns." },
];

export default async function ReviewsPage() {
  const hero = await pageHero("reviews");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
        eyebrow="Customer feedback"
        title="What homeowners say."
        intro="Feedback from customers who have worked with our owners and team, including earlier operations."
        image="/photos/general-contracting.jpg"
        alt="Team reviewing a project together"
        level="main"
      />
      <TrustMarquee />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Google reviews" title={`${reviews.length} reviews, in their own words.`} />
          <p data-reveal className="mt-5 max-w-2xl text-ink/70">
            These are reviews left on Google, shown as written. Many refer to our team under its earlier name, That 1 Painter.
          </p>
          <ContentSync data={(await loadContent()) && { reviews }} />
          <ReviewWall />
          <a href={site.gmbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-12">See us on Google</a>
        </div>
      </section>
      <Cards eyebrow="Reading reviews" title="How to get the most from them." items={tips} />
      <Extra type="page" slug="reviews" />
      <CtaBand title="Let us show you the difference." />
    </>
  );
}
