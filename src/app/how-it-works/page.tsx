import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import ProcessStack from "@/components/home/ProcessStack";
import Faqs from "@/components/inner/Faqs";
import { Cards, Split } from "@/components/inner/Parts";
import { questions } from "@/content/site";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Tell us about your project, we review it and match it with a screened independent painting or remodeling professional in Greater Tulsa.",
  alternates: { canonical: "/how-it-works" },
};

const stages = [
  { title: "Before you send it", body: "Note the rooms or surfaces, any damage you can see and your timing. A few photos are useful when the professional gets in touch." },
  { title: "When you hear from us", body: "We may ask for details so the project is matched properly. Availability depends on the work, the address and the professional." },
  { title: "Meeting your professional", body: "They look at the project and discuss preparation, materials, price and schedule with you directly." },
  { title: "Agreeing the scope", body: "Get it in writing: what is included, what is excluded, how changes are approved and what warranty applies." },
  { title: "While work is under way", body: "Keep access clear, secure pets and valuables, and raise questions early rather than at the end." },
  { title: "At the finish", body: "Walk through the work together in good light, list anything outstanding and keep your project documents." },
];

export default function HowItWorksPage() {
  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
        eyebrow="From idea to finished home"
        title="Simple steps from request to result."
        intro="Tell us what you need once. We match your project with an independent professional, who takes it from there."
        image="/services/general-contracting-banner.jpg"
        alt="Hands drawing a floor plan"
        level="main"
      />
      <TrustMarquee />
      <Split
        eyebrow="The idea"
        title="One request, one suitable professional."
        paragraphs={[
          "Finding someone for work in your home often means a long list of names and little to compare them by. We narrow that first step.",
          "You describe the project. We review it and identify an appropriate independent professional from our referral network, whose background has been checked and qualifications evaluated.",
          "The professional prices and performs the work and is your contact for scope and scheduling.",
        ]}
        image="/services/about.jpg"
        alt="Loading a paint brush from a tray"
      />
      <ProcessStack />
      <Cards tone="magenta" eyebrow="Good to know" title="What to expect at each stage." items={stages} />
      <Faqs eyebrow="Process FAQs" title="Questions about how it works." items={questions.slice(3, 7)} />
      <CtaBand />
    </>
  );
}
