// Rule-based SEO checks, run on the pages the server actually sends.
import { headers } from "next/headers";
import { published } from "./content";
import { rows, setSetting, getSetting } from "./db";
import { current, type ItemRow } from "./store";
import { kindOf } from "./types";

export type Finding = { key: string; priority: "High" | "Medium" | "Low"; page: string; what: string; why: string; fix?: string };
export type Report = { at: number; pages: number; findings: Finding[] };

const clean = (p: string) => p.split(/[?#]/)[0].replace(/(.)\/+$/, "$1");
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const words = (s: string) => s.split(/\s+/).filter(Boolean);
const CLAIMS = /\b(guaranteed results?|100% guarantee|best in (town|tulsa|oklahoma)|cheapest (price|in town|in tulsa)|lifetime warranty|never (peel|fade)s?)\b/i;

export async function runChecks() {
  const origin = process.env.CMS_ORIGIN || `http://127.0.0.1:${process.env.PORT || (await headers()).get("host")?.split(":")[1] || 3000}`;
  const items = await rows<ItemRow>("SELECT * FROM items WHERE deleted_at IS NULL AND status = 'published' AND type IN ('page','info','service','area','guide') ORDER BY type, sort");
  const redirects = new Set((await rows<{ from_path: string }>("SELECT from_path FROM redirects")).map((r) => r.from_path));
  const findings: Finding[] = [];
  const add = (priority: Finding["priority"], page: string, what: string, why: string, fix?: string) => findings.push({ key: `${page}|${what}`.slice(0, 300), priority, page, what, why, fix });

  const pages = await Promise.all(
    items.map(async (r) => {
      const url = clean(kindOf(r.type)!.url!(r.slug));
      const res = await fetch(`${origin}${url === "/" ? "/" : `${url}/`}`, { cache: "no-store" });
      const html = await res.text();
      const pick = (rx: RegExp) => decode(html.match(rx)?.[1] ?? "");
      const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "";
      const body = main.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ");
      return {
        r, url, status: res.status, html, body, data: current(r),
        fix: `/admin/content/${r.type}/${r.id}`,
        title: pick(/<title>([\s\S]*?)<\/title>/),
        desc: pick(/<meta name="description" content="([^"]*)"/),
        h1: (html.match(/<h1[^>]*aria-label="([^"]*)"/)?.[1] ?? html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, " ") ?? "").trim(),
        links: [...html.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)].map((m) => clean(m[1])),
        mainLinks: [...main.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)].map((m) => clean(m[1])),
      };
    }),
  );
  const known = new Set(pages.map((p) => p.url));
  const seen = (values: string[]) => new Set(values.filter((v, i) => v && values.indexOf(v) !== i));
  const dup = { title: seen(pages.map((p) => p.title)), desc: seen(pages.map((p) => p.desc)), h1: seen(pages.map((p) => p.h1)), keyword: seen(pages.map((p) => (p.data.seo?.keyword ?? "").toLowerCase())) };
  const inbound = new Set(pages.flatMap((p) => p.links.filter((l) => l !== p.url)));
  const linkCache = new Map<string, number>();
  const status = async (l: string) => {
    if (!linkCache.has(l)) linkCache.set(l, (await fetch(`${origin}${l === "/" ? "/" : `${l}/`}`, { cache: "no-store", redirect: "manual" })).status);
    return linkCache.get(l)!;
  };

  for (const p of pages) {
    if (p.status !== 200) add("High", p.url, `Page answers ${p.status}`, "A published page must load.", p.fix);
    if (!p.title) add("High", p.url, "No SEO title", "Search results need a title.", p.fix);
    if (!p.desc) add("High", p.url, "No meta description", "Search results would show random text.", p.fix);
    if (!p.h1) add("High", p.url, "No main heading", "Visitors and Google expect one H1.", p.fix);
    if (dup.title.has(p.title)) add("High", p.url, "Same title as another page", "Pages compete with each other.", p.fix);
    if (dup.desc.has(p.desc)) add("High", p.url, "Same description as another page", "Each page needs its own.", p.fix);
    if (dup.h1.has(p.h1)) add("High", p.url, "Same heading as another page", "Each page needs its own.", p.fix);
    if (p.title.length > 60) add("Medium", p.url, `Title is ${p.title.length} characters`, "Google cuts long titles.", p.fix);
    if (p.desc.length > 160 || (p.desc && p.desc.length < 110)) add("Medium", p.url, `Description is ${p.desc.length} characters`, "Aim for 110 to 160.", p.fix);
    for (const l of new Set(p.mainLinks)) {
      if (l.startsWith("/admin")) continue;
      if (redirects.has(l)) add("High", p.url, `Links to a redirected address ${l}`, "Link straight to the new page.", p.fix);
      else if (!known.has(l) && (await status(l)) >= 400) add("High", p.url, `Broken link ${l}`, "Visitors reach an error page.", p.fix);
    }
    const imgs = p.html.match(/<img\b[^>]*>/g) ?? [];
    const noAlt = imgs.filter((i) => !/\salt="/.test(i)).length;
    if (noAlt) add("Medium", p.url, `${noAlt} images without alt text`, "Screen readers and image search need it.", p.fix);
    if (p.url !== "/" && !inbound.has(p.url)) add("High", p.url, "No other page links here", "Hard to find for people and search engines.", p.fix);
    const keyword = (p.data.seo?.keyword ?? "").toLowerCase().trim();
    if (keyword) {
      const missing = [["title", p.title], ["heading", p.h1], ["opening text", words(p.body).slice(0, 120).join(" ")], ["address", p.url.replace(/-/g, " ")]].filter(([, v]) => !v.toLowerCase().includes(keyword)).map(([k]) => k);
      if (missing.length) add("Medium", p.url, `Focus keyword missing from the ${missing.join(", ")}`, "Use the words people search for.", p.fix);
      if (dup.keyword.has(keyword)) add("Medium", p.url, "Another page has the same focus keyword", "Give each page its own.", p.fix);
    }
    const count = words(p.body).length;
    if (p.r.type === "guide" && count < 600) add("Medium", p.url, `Guide has only ${count} words`, "Thin guides rarely rank.", p.fix);
    if (p.r.type !== "guide" && count < 250) add("Medium", p.url, `Page has only ${count} words`, "Add useful detail.", p.fix);
    if (!/application\/ld\+json/.test(p.html)) add("Medium", p.url, "No structured data", "Helps search engines understand the page.", p.fix);
    if (!/property="og:image"/.test(p.html)) add("Medium", p.url, "No share image", "Links look bare when shared.", p.fix);
    if (CLAIMS.test(p.body)) add("Medium", p.url, `Claim to check: "${p.body.match(CLAIMS)![0]}"`, "Only say what can be proved.", p.fix);
    if (Date.now() - Number(p.r.updated_at) > 182 * 864e5) add("Low", p.url, "Not updated for six months", "Check it is still right.", p.fix);
  }

  // Town pages that are mostly the same written text look like doorway pages.
  const areas = await published("area");
  const sentences = (s: string) => new Set(s.toLowerCase().split(/(?<=[.!?])\s+/).filter((x) => x.length > 25));
  for (const a of areas) {
    const mine = sentences(a.data.blurb ?? "");
    const twin = areas.find((b) => b.slug !== a.slug && mine.size && [...mine].filter((s) => sentences(b.data.blurb ?? "").has(s)).length / mine.size > 0.6);
    if (twin) add("Medium", `/areas/${a.slug}`, `Town text is mostly copied from ${twin.data.name}`, "Write something true about this town.");
  }

  const seo = await getSetting<{ google?: string; ga?: string; discourage?: boolean }>("seo", {});
  if (seo.discourage) add("High", "Whole site", "Search engines are asked not to index", "Switch it off before launch.", "/admin/seo");
  if (process.env.NEXT_PUBLIC_INDEXABLE !== "true") add("High", "Whole site", "This build is noindex", "The live build needs NEXT_PUBLIC_INDEXABLE=true.");
  if (!seo.google) add("High", "Whole site", "No Search Console code", "You cannot see how Google treats the site.", "/admin/seo");
  if (!seo.ga) add("High", "Whole site", "No analytics", "No way to see which pages bring customers.", "/admin/seo");
  if (!known.has("/privacy-policy")) add("High", "Whole site", "No privacy policy", "Needed once you collect details or use analytics.");
  const [{ n }] = await rows<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE status = 'new' AND at < ?", [Date.now() - 864e5]);
  if (n) add("High", "Enquiries", `${n} enquiries waiting more than a day`, "Fast replies win the work.", "/admin/enquiries");

  await setSetting("report", { at: Date.now(), pages: pages.length, findings } satisfies Report);
}
