import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/schema";

export const dynamic = "force-static";

// Staging stays out of search through the noindex tag, so crawling is not blocked here.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
