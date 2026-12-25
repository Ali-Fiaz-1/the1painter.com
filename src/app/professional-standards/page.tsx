import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import Videos from "@/components/home/Videos";
import Faqs from "@/components/inner/Faqs";
import { Cards, Split, Head } from "@/components/inner/Parts";
import { questions } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "professional-standards", {
  title: "Painter Certification & Quality Control",
  description: "The standard behind the finish: surface preparation, coating selection, property protection, final walkthrough and a 5-year workmanship warranty.",
  alternates: { canonical: "/professional-standards" },
});
}

const checks = [
  { title: "Identify the surface", body: "Wood, drywall, masonry, fiber cement and previously coated surfaces each need a different approach. Condition is checked before a system is chosen." },
  { title: "Define the preparation", body: "Cleaning, scraping, sanding, patching, caulking and priming are written down rather than hidden inside the word paint." },
  { title: "Match the coating", body: "Primer, coating and sheen are selected for where the surface is and how it is used." },
  { title: "Protect the property", body: "Floors, furniture, fixtures and landscaping are covered as appropriate and the worksite is kept organized." },
  { title: "Communicate", body: "Questions, changes and progress are raised as they happen, and changes to scope or price are agreed before the work." },
  { title: "Finish with a walkthrough", body: "Completion is a defined step: the work is inspected with you and open items are settled." },
];
const covered = ["Peeling, bubbling or adhesion failure caused by improper preparation or application", "Workmanship-related blistering, cracking or flaking", "Installation or finish defects within an agreed remodeling scope", "Other conditions named in your written warranty"];
const excluded = ["Ordinary wear", "Accidents, abuse or neglect", "Natural disasters", "Structural problems", "Changes to the surface after completion"];

export default async function StandardsPage() {
  const hero = await pageHero("professional-standards");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Standard" }]}
        eyebrow="The standard behind the finish"
        title="Quality is a process, not a label."
        intro="What we expect from professional painting and remodeling work, from the first look at a surface to the final walkthrough."
        image="/services/residential-painting-banner.jpg"
        alt="Painter on a ladder working on red wooden siding"
        level="main"
      />
      <TrustMarquee />
      <Split
        eyebrow="Why it matters"
        title="Most paint problems start before the paint."
        paragraphs={[
          "A new coat can look good on the day it goes on and still fail early. Peeling, flashing patches and stains that return usually trace back to a surface that was dirty, damp, glossy or unsound.",
          "Our standard sets out what a good job should include, so you can ask for it, see it in a written scope and check it at the end.",
          "Every painter must pass our internal certification, which covers surface identification, preparation, material selection, application, safety, property protection and finish quality. It is our own training and does not replace legally required credentials.",
          "A dedicated project manager visits every active jobsite every day.",
        ]}
        image="/photos/standard-room.jpg"
        alt="Freshly painted room with a blue accent wall"
      />
      <Cards eyebrow="The checklist" title="Six things every project should cover." items={checks} />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Workmanship warranty" title="5-year warranty on painting and remodeling work." />
          <p data-reveal className="mt-5 max-w-2xl leading-relaxed text-ink/70">Coverage, exclusions, transferability and the claim process are set out in your written project documents. Read them before work begins.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[{ h: "Coverage may include", list: covered, mark: "\u2713" }, { h: "Not normally covered", list: excluded, mark: "\u2715" }].map((g) => (
              <div key={g.h} data-reveal className="rounded-3xl bg-white p-8 shadow-[0_28px_60px_-35px_rgba(27,11,58,0.5)]">
                <h3 className="font-display text-2xl font-semibold text-ink">{g.h}</h3>
                <ul className="mt-5 space-y-3">
                  {g.list.map((t) => <li key={t} className="flex gap-3 text-ink/75"><span aria-hidden className="font-bold text-magenta">{g.mark}</span>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Videos />
      <Faqs eyebrow="Questions to ask" title="Before you hire anyone." items={questions.slice(0, 3).concat(questions.slice(5, 8))} />
      <Extra type="page" slug="professional-standards" />
      <CtaBand />
    </>
  );
}
