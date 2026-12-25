import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/schema";
import { robotsRules } from "@/lib/cms/public";

export const dynamic = "force-static";

// Staging stays out of search through the noindex tag, so crawling is not blocked here.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const extra = await robotsRules();
  return { rules: { userAgent: "*", allow: "/", ...extra }, sitemap: `${siteUrl}/sitemap.xml` };
}
