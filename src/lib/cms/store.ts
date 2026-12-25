import { existsSync } from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { log, rows, run } from "./db";
import { kindOf, type Data, RESERVED } from "./types";

export type ItemRow = {
  id: number; type: string; slug: string; sort: number; status: string; data: string; draft: string | null;
  publish_at: number | null; deleted_at: number | null; version: number; updated_at: number;
};

export const listItems = (type: string, trash = false) =>
  rows<ItemRow>(`SELECT * FROM items WHERE type = ? AND deleted_at IS ${trash ? "NOT NULL" : "NULL"} ORDER BY sort, id`, [type]);

export const getItem = async (id: number) => (await rows<ItemRow>("SELECT * FROM items WHERE id = ?", [id]))[0];

export const current = (row: ItemRow) => JSON.parse(row.draft ?? row.data) as Data;

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

/** Makes every public page rebuild on its next visit. */
export const refreshSite = () => revalidatePath("/", "layout");

export async function createItem(type: string, name: string) {
  const kind = kindOf(type)!;
  const base = slugify(name) || type;
  const taken = new Set(type === "info" ? RESERVED : []);
  for (const r of (await rows<{ slug: string }>("SELECT slug FROM items WHERE type = ?", [type]))) taken.add(r.slug);
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  const data: Data = { [kind.title]: name };
  // New area pages stay out of Google until the owner has written real text.
  if (type === "area") data.seo = { noindex: true, hideFromSitemap: true };
  const [{ top }] = await rows<{ top: number }>("SELECT COALESCE(MAX(sort), 0) AS top FROM items WHERE type = ?", [type]);
  const out = await run("INSERT INTO items (type, slug, sort, status, data, updated_at) VALUES (?, ?, ?, 'draft', ?, ?)", [type, slug, Number(top) + 1, JSON.stringify(data), Date.now()]);
  await log("created", `${type}/${slug}`);
  return out.insertId;
}

export async function saveDraft(id: number, data: Data, publishAt: number | null = null) {
  await run("UPDATE items SET draft = ?, publish_at = ?, version = version + 1, updated_at = ? WHERE id = ?", [JSON.stringify(data), publishAt, Date.now(), id]);
}

export async function publish(id: number) {
  const row = await getItem(id);
  if (!row || row.deleted_at) return;
  if (row.status === "published" && row.draft) await run("INSERT INTO revisions (item_id, data, at) VALUES (?, ?, ?)", [id, row.data, Date.now()]);
  await run("UPDATE items SET data = ?, draft = NULL, publish_at = NULL, status = 'published', version = version + 1, updated_at = ? WHERE id = ?", [row.draft ?? row.data, Date.now(), id]);
  await log("published", `${row.type}/${row.slug}`);
}

export async function unpublish(id: number) {
  const row = await getItem(id);
  await run("UPDATE items SET status = 'draft', publish_at = NULL, version = version + 1 WHERE id = ?", [id]);
  await log("unpublished", `${row.type}/${row.slug}`);
}

/** Adds a redirect, keeping every redirect a single hop. Returns an error message when refused. */
export async function addRedirect(from: string, to: string, code = 301): Promise<string | undefined> {
  const clean = (p: string) => (p.startsWith("/") ? p.replace(/(.)\/+$/, "$1") : p);
  const source = clean(from.trim());
  let target = clean(to.trim());
  if (!source.startsWith("/") || source === "/" || source.startsWith("/admin") || source.startsWith("//")) return "The old address must be a page path such as /old-page.";
  if (code !== 410 && !/^(\/(?!\/)|https?:\/\/)/.test(target)) return "The new address must start with / or https://.";
  if (![301, 302, 410].includes(code)) return "Unknown redirect type.";
  if (code === 410) target = "";
  const [next] = await rows<{ to_path: string; code: number }>("SELECT to_path, code FROM redirects WHERE from_path = ?", [target]);
  if (next && next.code !== 410) target = next.to_path;
  if (target === source) return "That would loop back to itself.";
  // The new address must work, so any redirect away from it goes.
  if (target) await run("DELETE FROM redirects WHERE from_path = ?", [target]);
  if (target) await run("UPDATE redirects SET to_path = ? WHERE to_path = ? AND from_path <> ?", [target, source, target]);
  await run("INSERT INTO redirects (from_path, to_path, code) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE to_path = VALUES(to_path), code = VALUES(code)", [source, target, code]);
  await log("redirect", `${source} -> ${target || "gone"} (${code})`);
}

/** The picture shipped in the code for this address, if there is one. */
export function builtInBanner(type: string, slug: string) {
  const file = { service: `/services/${slug}-banner.jpg`, area: `/areas/${slug}.jpg`, guide: `/media/learn-${slug}.jpg` }[type];
  return file && existsSync(path.join(process.cwd(), "public", file)) ? file : undefined;
}

/** Changes an address and redirects the old one. */
export async function changeSlug(id: number, wanted: string): Promise<string | undefined> {
  const row = await getItem(id);
  const kind = kindOf(row.type)!;
  const slug = slugify(wanted);
  if (!slug || slug === row.slug || !kind.url || row.type === "page") return;
  if (row.type === "info" && RESERVED.includes(slug)) return "That address is already used by the site.";
  const [clash] = await rows<{ id: number }>("SELECT id FROM items WHERE type = ? AND slug = ?", [row.type, slug]);
  if (clash) return "Another item already uses that address.";
  // Built-in banners are named after the address, so the item keeps a note of its own.
  const banner = builtInBanner(row.type, row.slug);
  const keep = (json: string | null) => {
    if (!json || !banner) return json;
    const d = JSON.parse(json) as Data;
    return JSON.stringify({ ...d, banner: d.banner || banner });
  };
  await run("UPDATE items SET slug = ?, data = ?, draft = ? WHERE id = ?", [slug, keep(row.data)!, keep(row.draft), id]);
  // The new address is a real page from now on, so nothing may redirect away from it.
  await run("DELETE FROM redirects WHERE from_path = ?", [kind.url(slug)]);
  if (row.status === "published") {
    const problem = await addRedirect(kind.url(row.slug), kind.url(slug));
    if (problem) return problem;
  }
  if (row.type === "service") {
    // Child services and guides point at this one by its address.
    for (const other of await rows<ItemRow>("SELECT * FROM items WHERE type IN ('service','guide')")) {
      const swap = (json: string | null) => {
        if (!json) return json;
        const d = JSON.parse(json) as Data;
        if (d.parent === row.slug) d.parent = slug;
        if (Array.isArray(d.services)) d.services = d.services.map((s: string) => (s === row.slug ? slug : s));
        return JSON.stringify(d);
      };
      await run("UPDATE items SET data = ?, draft = ? WHERE id = ?", [swap(other.data)!, swap(other.draft), other.id]);
    }
  }
  await log("address changed", `${row.type}/${row.slug} -> ${slug}`);
}

export async function trash(id: number, redirectTo: string): Promise<string | undefined> {
  const row = await getItem(id);
  const url = kindOf(row.type)!.url?.(row.slug);
  if (row.type === "service") {
    const kids = (await listItems("service")).filter((r) => current(r).parent === row.slug);
    if (kids.length) return `Move or delete its ${kids.length} child services first.`;
  }
  if (url && row.status === "published") {
    const problem = await addRedirect(url, redirectTo, redirectTo ? 301 : 410);
    if (problem) return problem;
  }
  await run("UPDATE items SET deleted_at = ?, status = 'draft', publish_at = NULL WHERE id = ?", [Date.now(), id]);
  await log("deleted", `${row.type}/${row.slug}`);
}

export async function restore(id: number) {
  const row = await getItem(id);
  const url = kindOf(row.type)!.url?.(row.slug);
  await run("UPDATE items SET deleted_at = NULL WHERE id = ?", [id]);
  if (url) await run("DELETE FROM redirects WHERE from_path = ?", [url]);
  await log("restored", `${row.type}/${row.slug}`);
}

/** Publishes anything whose time has come. Returns how many. */
export async function publishDue() {
  const due = await rows<{ id: number }>("SELECT id FROM items WHERE publish_at IS NOT NULL AND publish_at <= ? AND deleted_at IS NULL", [Date.now()]);
  for (const { id } of due) await publish(id);
  return due.length;
}
