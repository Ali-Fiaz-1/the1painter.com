import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { applyContent, builtIn, type Snapshot } from "@/content/apply";
import { featured } from "@/content/reviews";
import { cmsOn, getSetting, rows, run, setSetting } from "./db";
import { PAGES, type Data } from "./types";

type Row = { type: string; slug: string; data: string };

/** The content as it ships in the code, taken before anything is replaced. */
const holder = globalThis as unknown as { __cmsSeed?: Snapshot };
const original = () => (holder.__cmsSeed ??= builtIn());
original();

/** The static host's redirect file becomes rows the dashboard can edit. */
async function importOldRedirects() {
  const file = await readFile(path.join(process.cwd(), "public", ".htaccess"), "utf8").catch(() => "");
  for (const [, pattern, to] of file.matchAll(/^RewriteRule \^(\S+?)\$ (\S+) \[R=301/gm)) {
    const from = `/${pattern.replace(/\/\?$/, "").replace(/\\\./g, ".")}`;
    if (/[()[\]*+?|\\]/.test(from)) continue;
    const target = to.replace(/(.)\/(?=$|#)/, "$1");
    await run("INSERT IGNORE INTO redirects (from_path, to_path, code) VALUES (?, ?, 301)", [from, target]);
  }
}

async function seed() {
  if (await getSetting("seeded", false)) return;
  const d = original();
  let sort = 0;
  const add = (type: string, slug: string, data: unknown) =>
    run("INSERT IGNORE INTO items (type, slug, sort, status, data, updated_at) VALUES (?, ?, ?, 'published', ?, ?)", [type, slug, ++sort, JSON.stringify(data), Date.now()]);
  for (const [slug, name] of PAGES) await add("page", slug, { name });
  for (const item of d.catalog!) {
    const { slug, ...rest } = item;
    await add("service", slug, { ...rest, content: d.serviceContent![slug], detail: d.serviceDetails![slug] });
  }
  for (const { slug, ...rest } of d.cities!) await add("area", slug, rest);
  for (const { slug, ...rest } of d.guides!) await add("guide", slug, rest);
  for (const [i, p] of d.galleryPhotos!.entries()) await add("project", `p${i + 1}`, p);
  for (const [i, r] of d.reviews!.entries()) await add("review", `r${i + 1}`, { ...r, featured: featured.includes(r.name), permission: true });
  for (const [i, q] of d.questions!.entries()) await add("faq", `q${i + 1}`, q);
  for (const [i, v] of d.learningVideos!.entries()) await add("video", `v${i + 1}`, v);
  await setSetting("business", { site: d.site, trustChips: d.trustChips, trustStrip: d.trustStrip, standardChecklist: d.standardChecklist, steps: d.steps });
  await setSetting("menu", { nav: d.nav });
  await setSetting("home", { services: d.services, homeProjects: d.homeProjects });
  await importOldRedirects();
  await setSetting("seeded", true);
}

export const published = async (type: string) =>
  (await rows<Row>("SELECT type, slug, data FROM items WHERE type = ? AND status = 'published' AND deleted_at IS NULL ORDER BY sort, id", [type])).map((r) => ({
    slug: r.slug,
    data: JSON.parse(r.data) as Data,
  }));

async function read(): Promise<Snapshot> {
  await seed();
  const [services, areas, guides, projects, reviews, faqs, videos] = await Promise.all(["service", "area", "guide", "project", "review", "faq", "video"].map(published));
  const business = await getSetting<Data>("business", {});
  const menu = await getSetting<Data>("menu", {});
  const home = await getSetting<Data>("home", {});
  const approved = reviews.map((r) => r.data).filter((r) => r.permission);
  const plain = (r: Data) => ({ name: r.name, topic: r.topic, text: r.text });
  return {
    ...(business as Snapshot),
    nav: menu.nav,
    ...(home as Snapshot),
    catalog: services.map(({ slug, data }) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { content, detail, seo, sections, parent, ...item } = data;
      return { include: [], short: "", intro: "", image: "", alt: "", ...item, ...(parent ? { parent } : {}), slug };
    }) as unknown as Snapshot["catalog"],
    serviceContent: Object.fromEntries(services.map((s) => [s.slug, { seoTitle: s.data.title, description: s.data.short, overview: [], signs: [], process: [], factors: [], faqs: [], ...s.data.content }])),
    serviceDetails: Object.fromEntries(services.map((s) => [s.slug, { why: [], options: [], faqs: [], ...s.data.detail }])),
    cities: areas.map(({ slug, data }) => ({ name: "", blurb: "", ...data, slug })) as Snapshot["cities"],
    guides: guides.map(({ slug, data }) => ({ title: "", summary: "", services: [], ...data, items: (data.items ?? []).map((i: Data, n: number) => ({ ...i, id: i.id || `q${n + 1}`, a: i.a ?? [] })), seoTitle: data.seoTitle || data.title, slug })) as Snapshot["guides"],
    galleryPhotos: projects.map((p) => p.data) as Snapshot["galleryPhotos"],
    reviews: approved.map(plain) as Snapshot["reviews"],
    featuredReviews: approved.filter((r) => r.featured).map(plain) as Snapshot["featuredReviews"],
    questions: faqs.map((q) => q.data) as Snapshot["questions"],
    learningVideos: videos.map((v) => v.data) as Snapshot["learningVideos"],
  };
}

/**
 * Call at the top of every page and layout. Loads the published content once per
 * request; does nothing when there is no database (the static build).
 */
export const loadContent = cache(async (): Promise<Snapshot | undefined> => {
  if (!cmsOn()) return undefined;
  const data = await read();
  applyContent(data);
  return data;
});

/** Saved fields of one page or item (SEO, banner, extra sections). */
export const itemData = cache(async (type: string, slug: string): Promise<Data> => {
  if (!cmsOn()) return {};
  await loadContent();
  const [row] = await rows<Row>("SELECT data FROM items WHERE type = ? AND slug = ? AND status = 'published' AND deleted_at IS NULL", [type, slug]);
  return row ? (JSON.parse(row.data) as Data) : {};
});
