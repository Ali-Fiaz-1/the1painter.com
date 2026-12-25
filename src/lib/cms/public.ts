// Small reads used by public pages. Each returns the built-in answer without a database.
import type { Snapshot } from "@/content/apply";
import { cmsOn, getSetting, rows } from "./db";

export type SeoSettings = { google?: string; bing?: string; ga?: string; discourage?: boolean; robots?: string; quoteForm?: boolean };

export async function seoSettings(): Promise<SeoSettings> {
  if (!cmsOn()) return {};
  const s = await getSetting<SeoSettings>("seo", {});
  // These two are written into the page's script, so only the expected shape passes.
  return { ...s, ga: /^G-[A-Z0-9]{4,20}$/.test(s.ga ?? "") ? s.ga : undefined };
}

/** What the browser needs; long page copy stays on the server. */
export function publicPart(data?: Snapshot): Snapshot | undefined {
  if (!data) return undefined;
  const { site, nav, catalog, cities, services, trustChips, trustStrip, steps, learningVideos, homeProjects } = data;
  return { site, nav, catalog, cities, services, trustChips, trustStrip, steps, learningVideos, homeProjects };
}

export async function hiddenPaths() {
  if (!cmsOn()) return new Set<string>();
  const items = await rows<{ type: string; slug: string; data: string }>("SELECT type, slug, data FROM items WHERE deleted_at IS NULL AND status = 'published' AND type IN ('page','info','service','area','guide')");
  const prefix: Record<string, string> = { service: "/services/", area: "/areas/", guide: "/learn/", page: "/" };
  const out = new Set<string>();
  for (const r of items) {
    const seo = JSON.parse(r.data).seo;
    if (seo?.hideFromSitemap || seo?.noindex) out.add(r.type === "page" && r.slug === "home" ? "/" : (prefix[r.type] ?? "/") + r.slug);
  }
  // Built-in pages that were unpublished drop out too.
  const off = await rows<{ slug: string }>("SELECT slug FROM items WHERE type = 'page' AND status <> 'published'");
  for (const r of off) out.add(`/${r.slug}`);
  return out;
}

/** Extra lines typed in the dashboard. The private addresses are always blocked. */
export async function robotsRules(): Promise<{ disallow?: string[] }> {
  if (!cmsOn()) return {};
  const { robots = "" } = await seoSettings();
  const extra = robots.split("\n").map((l) => l.replace(/^\s*disallow:\s*/i, "").trim()).filter((l) => l.startsWith("/") && l !== "/");
  return { disallow: ["/admin", "/api/", ...extra] };
}

export async function quoteFormOn() {
  // On unless the owner switches it off.
  return (await seoSettings()).quoteForm !== false;
}
