"use server";
import { redirect } from "next/navigation";
import type { Result } from "@/components/admin/Editor";
import { requireForm, signIn, signOut } from "@/lib/cms/auth";
import { runChecks } from "@/lib/cms/checks";
import { parseCsv } from "@/lib/cms/csv";
import { getSetting, log, rows, run, setSetting } from "@/lib/cms/db";
import { addMedia, deleteMedia, replaceMedia } from "@/lib/cms/media";
import * as store from "@/lib/cms/store";
import { BUSINESS, HOME, MENU, kindOf, type Data } from "@/lib/cms/types";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const back = (to: string, ok?: string, err?: string): never => redirect(`${to}${to.includes("?") ? "&" : "?"}${err ? `err=${encodeURIComponent(err)}` : `ok=${encodeURIComponent(ok ?? "Done")}`}`);

export async function login(_: string, form: FormData): Promise<string> {
  const error = await signIn(str(form, "username"), String(form.get("password") ?? ""));
  if (!error) redirect("/admin");
  return error!;
}

export async function logout(form: FormData) {
  await requireForm(form);
  await signOut();
  redirect("/admin/login");
}

/** Trims list fields that were typed one per line. */
function tidy(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(tidy).filter((v) => v !== "");
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, tidy(v)]));
  return typeof value === "string" ? value.trim() : value;
}

/** What stops an item from going live. */
function blockers(type: string, slug: string, data: Data) {
  const out: string[] = [];
  const need = (value: unknown, what: string) => (Array.isArray(value) ? value.length : value) || out.push(what);
  if (type === "service") {
    need(data.title, "a name");
    need(data.short, "a short description");
    need(data.intro, "a banner intro");
    need(data.image, "a card image");
    need(data.banner || store.builtInBanner(type, slug), "a banner photo");
    need(data.seo?.title || data.content?.seoTitle, "an SEO title");
    need(data.seo?.description || data.content?.description, "a meta description");
    need(!data.image || data.alt, "an image description");
  }
  if (type === "area") {
    need(data.name, "a town name");
    need(data.blurb, "a paragraph about the town");
    need(data.banner || store.builtInBanner(type, slug), "a banner photo");
  }
  if (type === "guide") {
    need(data.title, "a title");
    need(data.summary, "a summary");
    need(data.items, "at least one question");
    need(data.banner || store.builtInBanner(type, slug), "a banner photo");
  }
  if (type === "info") {
    need(data.title, "a title");
    need(data.intro, "an intro");
  }
  if (type === "project") {
    need(data.src, "a photo");
    need(data.label, "a caption");
  }
  if (type === "review") {
    need(data.name, "the customer's name");
    need(data.text, "the review text");
    need(data.permission, "the permission tick");
  }
  if (type === "faq") {
    need(data.q, "a question");
    need(data.a, "an answer");
  }
  for (const s of data.sections ?? []) if (s.image && !s.alt && !s.hidden) out.push("a description for every section image");
  if (data.seo?.jsonLd) {
    try {
      JSON.parse(data.seo.jsonLd);
    } catch {
      out.push("valid JSON in the structured data box");
    }
  }
  return out;
}

export async function saveItem(prev: Result, form: FormData): Promise<Result> {
  await requireForm(form);
  const id = Number(form.get("id"));
  const version = Number(form.get("version"));
  const intent = str(form, "intent");
  const row = await store.getItem(id);
  if (!row || row.deleted_at) return { ...prev, error: "This item no longer exists." };
  if (row.version !== version) return { ...prev, error: "Someone else saved this since you opened it. Copy your changes and reload." };
  const data = tidy(JSON.parse(str(form, "data"))) as Data;
  const problems = blockers(row.type, row.slug, data);
  if (data.seo?.jsonLd && problems.includes("valid JSON in the structured data box")) return { version, error: "The structured data box is not valid JSON." };
  if ((intent === "publish" || intent === "schedule") && problems.length) return { version, error: `Before publishing, add ${problems.join(", ")}.` };

  if (intent === "unpublish") {
    await store.saveDraft(id, data);
    await store.unpublish(id);
  } else {
    let at: number | null = null;
    if (intent === "schedule") {
      at = Date.parse(`${str(form, "when")}Z`) + Number(form.get("offset") ?? 0) * 60_000;
      if (!(at > Date.now())) return { version, error: "Choose a time in the future." };
    }
    await store.saveDraft(id, data, at);
  }
  const slug = str(form, "slug");
  if (slug && slug !== row.slug) {
    const problem = await store.changeSlug(id, slug);
    if (problem) return { version: (await store.getItem(id)).version, error: problem };
  }
  if (intent === "publish") await store.publish(id);
  store.refreshSite();
  const fresh = await store.getItem(id);
  if (fresh.slug !== row.slug) redirect(`/admin/content/${row.type}/${id}?ok=${encodeURIComponent("Saved under the new address")}`);
  const ok = { publish: "Published.", draft: "Draft saved. The public site has not changed.", schedule: "Scheduled.", unpublish: "Unpublished." }[intent] ?? "Saved.";
  return { version: fresh.version, ok };
}

export async function createItem(form: FormData) {
  await requireForm(form);
  const type = str(form, "type");
  const name = str(form, "name");
  if (!kindOf(type)?.create || !name) back(`/admin/content/${type}`, undefined, "Type a name first.");
  const id = await store.createItem(type, name);
  redirect(`/admin/content/${type}/${id}`);
}

export async function itemCommand(form: FormData) {
  await requireForm(form);
  const id = Number(form.get("id"));
  const what = str(form, "what");
  const row = await store.getItem(id);
  if (!row) redirect("/admin");
  const list = `/admin/content/${row.type}`;
  const creatable = kindOf(row.type)!.create;
  if (what === "duplicate" && creatable) {
    const data = store.current(row);
    const copy = await store.createItem(row.type, `${data[kindOf(row.type)!.title]} copy`);
    await store.saveDraft(copy, { ...data, [kindOf(row.type)!.title]: `${data[kindOf(row.type)!.title]} copy` });
    redirect(`${list}/${copy}`);
  }
  if (what === "trash" && creatable) {
    const problem = await store.trash(id, str(form, "redirect"));
    if (problem) back(`${list}/${id}`, undefined, problem);
    store.refreshSite();
    back(list, "Moved to the trash");
  }
  if (what === "restore") await store.restore(id);
  if (what === "purge" && row.deleted_at) {
    await run("DELETE FROM revisions WHERE item_id = ?", [id]);
    await run("DELETE FROM items WHERE id = ?", [id]);
    await log("removed for good", `${row.type}/${row.slug}`);
  }
  if (what === "up" || what === "down") {
    const all = await store.listItems(row.type);
    const i = all.findIndex((r) => r.id === id);
    const other = all[i + (what === "up" ? -1 : 1)];
    if (other) {
      await run("UPDATE items SET sort = ? WHERE id = ?", [other.sort, id]);
      await run("UPDATE items SET sort = ? WHERE id = ?", [row.sort, other.id]);
      store.refreshSite();
    }
    redirect(list);
  }
  if (what === "revision") {
    const [rev] = await rows<{ data: string }>("SELECT data FROM revisions WHERE id = ? AND item_id = ?", [Number(form.get("revision")), id]);
    if (rev) await store.saveDraft(id, JSON.parse(rev.data));
    back(`${list}/${id}`, "Older version loaded as a draft. Publish to use it.");
  }
  store.refreshSite();
  back(list, "Done");
}

export async function saveSettings(form: FormData) {
  await requireForm(form);
  const group = str(form, "group");
  const fields = { business: BUSINESS, menu: MENU, home: HOME }[group];
  if (!fields) redirect("/admin");
  const data = tidy(JSON.parse(str(form, "data"))) as Data;
  await run("INSERT INTO settings (k, v) VALUES (?, ?)  ON DUPLICATE KEY UPDATE v = VALUES(v)", [`${group}_previous`, JSON.stringify(await getSetting(group, {}))]);
  await setSetting(group, data);
  await log("settings saved", group);
  store.refreshSite();
  back(`/admin/settings/${group}`, "Saved and published.");
}

export async function saveSeo(form: FormData) {
  await requireForm(form);
  const ga = str(form, "ga").toUpperCase();
  if (ga && !/^G-[A-Z0-9]{4,20}$/.test(ga)) back("/admin/seo", undefined, "The Analytics ID looks like G-XXXXXXXXXX.");
  await setSetting("seo", { ga, google: str(form, "google"), bing: str(form, "bing"), robots: str(form, "robots"), discourage: form.get("discourage") === "on", quoteForm: form.get("quoteForm") === "on" });
  await log("settings saved", "SEO");
  store.refreshSite();
  back("/admin/seo", "Saved.");
}

export async function redirectCommand(form: FormData) {
  await requireForm(form);
  const what = str(form, "what");
  if (what === "delete") await run("DELETE FROM redirects WHERE id = ?", [Number(form.get("id"))]);
  else if (what === "dismiss") await run("DELETE FROM not_found_log WHERE path = ?", [str(form, "path")]);
  else if (what === "import") {
    let added = 0;
    const refused: string[] = [];
    for (const line of str(form, "csv").split(/\r?\n/).filter(Boolean).slice(0, 2000)) {
      const [from = "", to = "", code = "301"] = line.split(",").map((s) => s.trim());
      if ((await store.addRedirect(from, to, Number(code))) === undefined) added++;
      else refused.push(from);
    }
    back("/admin/redirects", `${added} added${refused.length ? `, refused: ${refused.slice(0, 5).join(" ")}` : ""}`);
  } else {
    const problem = await store.addRedirect(str(form, "from"), str(form, "to"), Number(form.get("code") ?? 301));
    if (problem) back("/admin/redirects", undefined, problem);
    await run("DELETE FROM not_found_log WHERE path = ?", [str(form, "from")]);
  }
  back("/admin/redirects", "Saved.");
}

export async function mediaCommand(form: FormData) {
  await requireForm(form);
  const what = str(form, "what");
  let error = "";
  try {
    const file = form.get("file") as File;
    if (what === "upload") await addMedia(file, str(form, "alt"), form.get("decorative") === "on");
    if (what === "replace") await replaceMedia(Number(form.get("id")), file);
    if (what === "delete") await deleteMedia(Number(form.get("id")));
    if (what === "alt") {
      const decorative = form.get("decorative") === "on";
      if (!str(form, "alt") && !decorative) throw new Error("Describe the picture, or mark it decorative.");
      await run("UPDATE media SET alt = ?, decorative = ? WHERE id = ?", [str(form, "alt").slice(0, 300), decorative ? 1 : 0, Number(form.get("id"))]);
    }
  } catch (e) {
    error = (e as Error).message;
  }
  if (what === "replace" && !error) store.refreshSite();
  back("/admin/media", "Saved.", error || undefined);
}

export async function leadCommand(form: FormData) {
  await requireForm(form);
  const what = str(form, "what");
  const id = Number(form.get("id"));
  if (what === "add") {
    if (!str(form, "name")) back("/admin/enquiries", undefined, "Add at least a name.");
    await run("INSERT INTO leads (name, phone, email, message, source, notes, at) VALUES (?, ?, ?, ?, ?, '', ?)", [str(form, "name").slice(0, 120), str(form, "phone").slice(0, 40), str(form, "email").slice(0, 160), str(form, "message").slice(0, 3000), str(form, "source").slice(0, 20) || "call", Date.now()]);
  } else if (what === "import") {
    // leads.csv written by lead.php: date, name, phone, email, town, service, message.
    const file = form.get("file") as File | null;
    if (!file?.size || file.size > 2 * 1024 * 1024) back("/admin/enquiries", undefined, "Choose the leads.csv file (up to 2 MB).");
    let added = 0;
    for (const row of parseCsv(await file!.text()).slice(0, 5000)) {
      const [date = "", name = "", phone = "", email = "", town = "", service = "", message = ""] = row.map((v) => v.replace(/^'(?=[=+\-@])/, ""));
      const at = Date.parse(date);
      if (!at || !name) continue;
      const [{ n }] = await rows<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE at = ? AND phone = ?", [at, phone.slice(0, 40)]);
      if (n) continue;
      const details = [["Service", service], ["Town", town]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}\n`).join("") + message;
      await run("INSERT INTO leads (name, phone, email, message, source, notes, at) VALUES (?, ?, ?, ?, 'form', '', ?)", [name.slice(0, 120), phone.slice(0, 40), email.slice(0, 160), details.slice(0, 3200), at]);
      added++;
    }
    await log("enquiries imported", String(added));
    back("/admin/enquiries", `${added} imported.`);
  } else if (what === "delete") await run("DELETE FROM leads WHERE id = ?", [id]);
  else await run("UPDATE leads SET status = ?, notes = ? WHERE id = ?", [str(form, "status").slice(0, 12), str(form, "notes").slice(0, 3000), id]);
  back("/admin/enquiries", "Saved.");
}

export async function checkCommand(form: FormData) {
  await requireForm(form);
  if (str(form, "what") === "dismiss") {
    const dismissed = await getSetting<string[]>("dismissed", []);
    await setSetting("dismissed", [...dismissed, str(form, "key")]);
  } else await runChecks();
  redirect("/admin/suggestions");
}
