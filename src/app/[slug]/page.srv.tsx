// Pages the owner creates in the dashboard (for example a privacy policy).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Extra from "@/components/cms/Extra";
import CtaBand from "@/components/inner/CtaBand";
import InnerHero from "@/components/inner/InnerHero";
import { itemData, loadContent, published } from "@/lib/cms/content";
import { withSeo } from "@/lib/cms/seo";
import { pageTitle } from "@/lib/title";

type Props = { params: Promise<{ slug: string }> };

async function find(slug: string) {
  await loadContent();
  if (!(await published("info")).some((i) => i.slug === slug)) notFound();
  return itemData("info", slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await find(slug);
  return withSeo("info", slug, { title: pageTitle(page.title), description: page.intro, alternates: { canonical: `/${slug}` } });
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  const page = await find(slug);
  return (
    <>
      <InnerHero crumbs={[{ label: "Home", href: "/" }, { label: page.title }]} eyebrow={page.eyebrow ?? ""} title={page.title} intro={page.intro ?? ""} image={page.banner || undefined} showCtas={false} />
      <Extra type="info" slug={slug} />
      <CtaBand />
    </>
  );
}
