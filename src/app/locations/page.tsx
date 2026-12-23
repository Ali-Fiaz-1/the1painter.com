import type { Metadata } from "next";
import Link from "next/link";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import { cities } from "@/content/cities";

export const metadata: Metadata = {
  title: "Service Areas in Greater Tulsa, Oklahoma",
  description: "Painting and remodeling professionals serving Tulsa, Broken Arrow, Bixby, Jenks, Owasso, Sapulpa, Sand Springs, Glenpool, Coweta, Wagoner, Catoosa and Claremore.",
};

export default function LocationsPage() {
  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Service Areas" }]}
        eyebrow="Greater Tulsa communities we serve"
        title="Find a qualified painter in your area."
        intro="Service availability depends on the project and professional availability. Choose your community to see the ZIP codes and neighbourhoods we serve."
      />
      <section data-tone="ink" className="section-light relative py-16 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-6 px-5 md:grid-cols-2 md:px-10 lg:grid-cols-3">
          {cities.map((c) => (
            <Link key={c.slug} href={`/areas/${c.slug}`} data-reveal className="group rounded-2xl bg-white p-7 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)] transition-transform duration-500 hover:-translate-y-1">
              <span className="font-display block text-3xl font-semibold text-ink">{c.name}</span>
              {c.zips && <span className="mt-2 block text-sm font-semibold text-purple">{c.zips.join(" · ")}</span>}
              {c.areas && <span className="mt-3 block text-sm text-ink/65">{c.areas.join(", ")}</span>}
              <span className="mt-5 block text-sm font-bold text-purple transition-colors group-hover:text-magenta">View {c.name} &rarr;</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
