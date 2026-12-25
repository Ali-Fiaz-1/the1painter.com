import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import ProcessStack from "@/components/home/ProcessStack";
import Faqs from "@/components/inner/Faqs";
import { Cards, Split } from "@/components/inner/Parts";
import { questions } from "@/content/site";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "how-it-works", {
  title: "How It Works",
  description: "What happens when you hire us: request an estimate, agree a written scope, daily project manager visits and a final walkthrough.",
  alternates: { canonical: "/how-it-works" },
});
}

const stages = [
  { title: "Before you call", body: "Note the rooms or surfaces, any damage you can see and your timing. A few photos help." },
  { title: "Your estimate", body: "We look at the project and discuss preparation, materials, price and schedule with you." },
  { title: "Agreeing the scope", body: "You get it in writing: what is included, what is excluded, how changes are approved and what warranty applies." },
  { title: "Your project manager", body: "A dedicated manager visits every day while work is active to check quality, progress and your satisfaction." },
  { title: "While work is under way", body: "Keep access clear, secure pets and valuables, and raise questions early. Owners are available 24/7 for concerns." },
  { title: "At the finish", body: "We walk through the work together, address agreed items and explain the warranty terms." },
];

export default async function HowItWorksPage() {
  const hero = await pageHero("how-it-works");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
        eyebrow="From idea to finished home"
        title="Simple steps from request to result."
        intro="You hire us directly. We agree the scope, manage the work and walk the result with you."
        image="/services/general-contracting-banner.jpg"
        alt="Hands drawing a floor plan"
        level="main"
      />
      <TrustMarquee />
      <Split
        eyebrow="The idea"
        title="One company, start to finish."
        paragraphs={[
          "Hiring should not mean chasing several people. With us the company that writes your estimate is the company responsible for the work.",
          "We evaluate the project, set out the scope, price and schedule, and assign a dedicated project manager.",
          "Our certified painters carry out the work and your project manager checks it every active day.",
        ]}
        image="/services/about.jpg"
        alt="Loading a paint brush from a tray"
      />
      <ProcessStack />
      <Cards tone="magenta" eyebrow="Good to know" title="What to expect at each stage." items={stages} />
      <Faqs eyebrow="Process FAQs" title="Questions about how it works." items={questions.slice(3, 9)} />
      <Extra type="page" slug="how-it-works" />
      <CtaBand />
    </>
  );
}
