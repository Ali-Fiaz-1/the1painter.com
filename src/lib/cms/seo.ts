import type { Metadata } from "next";
import { cmsOn, getSetting } from "./db";
import { itemData, loadContent } from "./content";

/** Lays the dashboard's SEO fields over a page's built-in metadata. */
export async function withSeo(type: string, slug: string, base: Metadata): Promise<Metadata> {
  if (!cmsOn()) return base;
  const { seo = {}, banner } = await itemData(type, slug);
  const out: Metadata = { ...base };
  if (seo.title) out.title = { absolute: seo.title };
  if (seo.description) out.description = seo.description;
  if (seo.canonical) out.alternates = { ...out.alternates, canonical: seo.canonical };
  const { discourage } = await getSetting<{ discourage?: boolean }>("seo", {});
  if (seo.noindex || seo.nofollow || discourage) out.robots = { index: !(seo.noindex || discourage), follow: !(seo.nofollow || discourage) };
  const og = { title: seo.ogTitle || seo.title, description: seo.ogDescription || seo.description, images: seo.ogImage ? [seo.ogImage] : undefined };
  if (!og.images && banner) og.images = [banner];
  if (og.title || og.description || og.images) {
    const merged = { ...(base.openGraph ?? {}) } as Record<string, unknown>;
    for (const [k, v] of Object.entries(og)) if (v) merged[k] = v;
    out.openGraph = { type: "website", siteName: "The Number 1 Painter", images: ["/img/approved-home-hero.jpg"], ...merged };
  }
  return out;
}

export async function pageHero(slug: string) {
  await loadContent();
  return itemData("page", slug);
}
