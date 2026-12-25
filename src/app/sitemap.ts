import type { MetadataRoute } from "next";
import { catalog } from "@/content/catalog";
import { cities } from "@/content/cities";
import { guides } from "@/content/guides";
import { loadContent, published } from "@/lib/cms/content";
import { hiddenPaths } from "@/lib/cms/public";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await loadContent();
  const hidden = await hiddenPaths();
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";
  const paths = ["/", "/services", "/locations", "/contact", "/warranty", "/maid-joyful", "/learn", "/cost-calculator", "/diy-savings", ...guides.map((g) => `/learn/${g.slug}`), "/professional-standards", "/how-it-works", "/about-us", "/reviews", "/gallery", ...catalog.map((i) => `/services/${i.slug}`), ...cities.map((c) => `/areas/${c.slug}`), ...(await published("info")).map((p) => `/${p.slug}`)];
  return paths.filter((p) => !hidden.has(p)).map((p) => ({ url: `${base}${p === "/" ? "" : p}/` }));
}
