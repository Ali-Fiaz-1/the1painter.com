import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import { ReviewCard, reviews, GoogleG, Stars } from "@/components/home/Reviews";
import { Cards, Head } from "@/components/inner/Parts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: "Read Google reviews from Greater Tulsa homeowners about painting, drywall, brick and wood repair projects.",
  alternates: { canonical: "/reviews" },
};

const tips = [
  { title: "Look for specifics", body: "Reviews that describe preparation, protection and communication tell you more than a star count." },
  { title: "Match the job", body: "Notice comments about work like yours: interiors, brick, wood rot, drywall or exteriors." },
  { title: "Share your own", body: "If you have had work done, an honest Google review helps your neighbours choose." },
];

export default function ReviewsPage() {
  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
        eyebrow="Recent customer reviews"
        title="Homeowners say it best."
        intro="Google reviews from customers about painting, repair and drywall work."
        image="/photos/general-contracting.jpg"
        alt="Bright living room with freshly painted walls"
        level="main"
      />
      <TrustMarquee />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="From Google" title="In their words." />
          <div data-reveal className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-[0_18px_40px_-24px_rgba(27,11,58,0.4)]">
            <GoogleG size={28} />
            <div className="leading-tight"><p className="text-sm font-semibold text-[#202124]">Google reviews</p><div className="mt-0.5 flex items-center gap-2"><Stars /><span className="text-xs text-[#5f6368]">5.0</span></div></div>
          </div>
          <p data-reveal className="mt-5 max-w-2xl text-sm text-ink/60">Reviews may refer to our team under its earlier name, That 1 Painter.</p>
          <div className="mt-10 columns-1 gap-6 md:columns-2 xl:columns-3">
            {reviews.map((r) => <div key={r.name} data-reveal className="mb-6 break-inside-avoid"><ReviewCard r={r} /></div>)}
          </div>
          <a data-reveal href={site.gmbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">See more customer reviews on Google</a>
        </div>
      </section>
      <Cards eyebrow="Reading reviews" title="What to look for." items={tips} />
      <CtaBand />
    </>
  );
}
