import type { MetadataRoute } from "next";
import { catalog } from "@/content/catalog";
import { cities } from "@/content/cities";
import { guides } from "@/content/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";
  const paths = ["/", "/services", "/locations", "/contact", "/warranty", "/maid-joyful", "/learn", "/cost-calculator", "/diy-savings", ...guides.map((g) => `/learn/${g.slug}`), "/professional-standards", "/how-it-works", "/about-us", "/reviews", "/gallery", ...catalog.map((i) => `/services/${i.slug}`), ...cities.map((c) => `/areas/${c.slug}`)];
  return paths.map((p) => ({ url: `${base}${p === "/" ? "" : p}/` }));
}
