import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import { cities, cityBySlug } from "@/content/cities";
import { topLevel, childrenOf } from "@/content/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => cities.map((c) => ({ city: c.slug }));

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const c = cityBySlug(city);
  return c
    ? {
        title: `Painting & Remodeling in ${c.name}, OK`,
        description: `Get matched with a qualified independent painting and remodeling professional in ${c.name}, Oklahoma. Request a free estimate or call 918-800-2714.`,
      }
    : {};
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const c = cityBySlug(city);
  if (!c) notFound();
  const others = cities.filter((x) => x.slug !== c.slug);

  return (
    <>
      <InnerHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Service Areas", href: "/locations" }, { label: c.name }]}
        eyebrow={`${c.name}, Oklahoma`}
        title={`Painting & remodeling in ${c.name}.`}
        intro={`Request a free estimate and we connect ${c.name} homeowners with a qualified independent professional. Service availability is confirmed for your street address.`}
      />

      <section data-tone="ink" className="section-light relative py-16 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-8 px-5 md:px-10 lg:grid-cols-2">
          {c.zips && (
            <div data-reveal data-from="left" className="rounded-2xl bg-white p-8 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)]">
              <p className="eyebrow !text-purple">Property ZIP codes in our {c.name} service area</p>
              <p className="font-display mt-4 text-3xl font-semibold text-ink">{c.zips.join(" · ")}</p>
            </div>
          )}
          {c.areas && (
            <div data-reveal data-from="right" className="rounded-2xl bg-white p-8 shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)]">
              <p className="eyebrow !text-purple">Neighbourhoods</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {c.areas.map((a) => <li key={a} className="rounded-full bg-purple/10 px-4 py-2 text-sm font-semibold text-purple">{a}</li>)}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section data-tone="purple" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Services in {c.name}</p>
          <h2 data-reveal className="font-display mt-5 text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.05]">What you can request.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {topLevel.map((p) => (
              <div key={p.slug} data-reveal>
                <Link href={`/services/${p.slug}`} className="font-display text-2xl font-semibold transition-colors hover:text-magenta">{p.title}</Link>
                <ul className="mt-3 space-y-1.5">
                  {childrenOf(p.slug).map((s) => (
                    <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-cream/75 transition-colors hover:text-teal">{s.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="ink" className="relative py-16 md:py-20">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <p data-reveal className="eyebrow">Other communities we serve</p>
          <div data-reveal className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/areas/${o.slug}`} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition-colors hover:bg-cream hover:text-ink">{o.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Ready to start your ${c.name} project?`} />
    </>
  );
}
