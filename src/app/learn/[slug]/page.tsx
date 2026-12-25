import { pageTitle } from "@/lib/title";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import ServiceCard from "@/components/inner/ServiceCard";
import { Head } from "@/components/inner/Parts";
import { guides, guideBySlug } from "@/content/guides";
import { itemBySlug } from "@/content/catalog";
import Extra from "@/components/cms/Extra";
import { itemData, loadContent } from "@/lib/cms/content";
import { withSeo } from "@/lib/cms/seo";

export async function generateStaticParams() {
  await loadContent();
  return guides.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await loadContent();
  const g = guideBySlug(slug);
  if (!g) return {};
  return withSeo("guide", slug, { title: pageTitle(g.seoTitle), description: `${g.summary} ${g.items.length} short answers from The Number 1 Painter.`, alternates: { canonical: `/learn/${slug}` } });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  await loadContent();
  const g = guideBySlug(slug);
  if (!g) notFound();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";
  const schema = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a.join(" ") } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], ["Learning Center", "/learn"], [g.title, `/learn/${g.slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })) },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <span aria-hidden className="scroll-progress" />
      <InnerHero
        override={await itemData("guide", g.slug)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Learning Center", href: "/learn" }, { label: g.title }]}
        eyebrow="Painting guide"
        title={g.title}
        intro={g.summary}
        image={`/media/learn-${g.slug}.jpg`}
        alt={g.title}
        level="detail"
      />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-12 px-5 md:px-10 lg:grid-cols-[18rem_1fr]">
          <nav aria-label="Questions on this page" className="min-w-0 lg:sticky lg:top-28 lg:max-h-[75svh] lg:self-start lg:overflow-y-auto">
            <p className="eyebrow !text-purple">On this page</p>
            <ul className="mt-4 space-y-2 text-sm">
              {g.items.map((i) => <li key={i.id}><a href={`#${i.id}`} className="text-ink/70 hover:text-magenta">{i.q}</a></li>)}
            </ul>
          </nav>
          <div className="min-w-0 space-y-6">
            {g.items.map((i) => (
              <article key={i.id} id={i.id} data-reveal className="scroll-mt-28 rounded-3xl bg-white p-7 shadow-[0_24px_50px_-32px_rgba(27,11,58,0.55)] md:p-9">
                <h2 className="font-display text-2xl font-semibold leading-snug text-ink md:text-3xl">{i.q}</h2>
                {i.a.map((t) => <p key={t} className="mt-4 leading-relaxed text-ink/75">{t}</p>)}
              </article>
            ))}
            {g.slug === "house-painting-cost" && <Link href="/cost-calculator" className="btn btn-primary">Open the cost calculator</Link>}
            <p data-reveal className="text-ink/70">These are general answers. For your property, <Link href="/contact" className="font-bold text-purple hover:text-magenta">ask us for an estimate</Link>.</p>
          </div>
        </div>
      </section>
      <section data-tone="purple" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Related services" title="Ready to hand it over?" dark />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.services.map(itemBySlug).filter((s) => s !== undefined).slice(0, 3).map((s) => <ServiceCard key={s.slug} item={s} />)}
          </div>
        </div>
      </section>
      <Extra type="guide" slug={g.slug} />
      <CtaBand />
    </>
  );
}
