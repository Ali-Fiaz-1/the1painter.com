import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Request a Free Estimate",
  description: "Request a free painting or remodeling estimate in Greater Tulsa. Call 918-800-2714 or book online.",
};

export default function EstimatePage() {
  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Request an Estimate" }]}
        eyebrow="Start your project"
        title="Request a free estimate."
        intro="Tell us about your project and we connect you with a qualified independent professional."
        showCtas={false}
      />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1100px] gap-6 px-5 md:grid-cols-2 md:px-10">
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white p-8 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)]">
            <p className="font-display text-3xl font-semibold text-ink">Book online</p>
            <p className="mt-3 text-ink/70">Choose a time that works for you in a few minutes.</p>
            <span className="btn btn-primary mt-6">Book online</span>
          </a>
          <a href={site.phoneHref} className="rounded-2xl bg-white p-8 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)]">
            <p className="font-display text-3xl font-semibold text-ink">Call us</p>
            <p className="mt-3 text-ink/70">Talk to a real person about your project.</p>
            <span className="btn btn-primary mt-6">Call {site.phone}</span>
          </a>
        </div>
      </section>
    </>
  );
}
