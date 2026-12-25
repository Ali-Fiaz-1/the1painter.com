// End-to-end test of the dashboard against a running server and a LOCAL test database.
//   CMS_USER=... CMS_PASS=... node scripts/test-cms.mjs [http://localhost:3100]
// It changes content and puts it back, but run it only on a throwaway database.
import sharp from "sharp";

const B = process.argv[2] || "http://localhost:3100";
if (!/\/\/(localhost|127\.0\.0\.1)/.test(B)) throw new Error("Local servers only.");
const jar = new Map();
const results = [];
const check = (name, ok, note = "") => results.push([ok ? "PASS" : "FAIL", name, ok ? "" : note]);
function report() {
  for (const r of results) console.log(r.join("  "));
  console.log(`\n${results.filter((r) => r[0] === "PASS").length} passed, ${results.filter((r) => r[0] === "FAIL").length} failed`);
}
process.on("uncaughtException", (e) => {
  report();
  console.log("STOPPED:", e.message, e.stack.split("\n")[2]);
  process.exit(1);
});
const un = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

async function req(path, opts = {}) {
  const res = await fetch(path.startsWith("http") ? path : B + path, { redirect: "manual", ...opts, headers: { cookie: [...jar].map((c) => c.join("=")).join("; "), ...opts.headers } });
  for (const c of res.headers.getSetCookie()) {
    const [pair] = c.split(";");
    const [k, ...v] = pair.split("=");
    if (v.join("=")) jar.set(k, v.join("="));
    else jar.delete(k);
  }
  return res;
}
async function page(path) {
  let res = await req(path);
  for (let i = 0; i < 4 && res.status >= 300 && res.status < 400; i++) res = await req(res.headers.get("location"));
  return { status: res.status, html: await res.text() };
}
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w$:-]+)(?:="([^"]*)")?/g)].slice(1).map((m) => [m[1], un(m[2] ?? "")]));
function forms(html) {
  return [...html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/g)].map(([, , inner]) => {
    const fields = [];
    for (const [tag] of inner.matchAll(/<input\b[^>]*>/g)) {
      const a = attrs(tag);
      if (!a.name || a.type === "file" || a.type === "submit" || (a.type === "checkbox" && !("checked" in a))) continue;
      fields.push([a.name, a.type === "checkbox" ? "on" : (a.value ?? "")]);
    }
    for (const [, head, body] of inner.matchAll(/<textarea\b([^>]*)>([\s\S]*?)<\/textarea>/g)) fields.push([attrs(`<t ${head}>`).name, un(body)]);
    for (const [, head, body] of inner.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/g)) {
      const name = attrs(`<s ${head}>`).name;
      const chosen = body.match(/<option[^>]*selected[^>]*>/) ?? body.match(/<option[^>]*>/);
      if (name) fields.push([name, attrs(chosen?.[0] ?? "<o>").value ?? ""]);
    }
    return { inner, fields: Object.fromEntries(fields) };
  });
}
/** Submits the form on `path` picked by `find`, like a browser without scripts. */
async function submit(path, find, changes = {}) {
  const { html } = await page(path);
  const form = forms(html).find(find);
  if (!form) throw new Error(`No matching form on ${path}`);
  const body = new FormData();
  for (const [k, v] of Object.entries({ ...form.fields, ...changes })) if (v !== null) body.append(k, v);
  let res = await req(path, { method: "POST", body, headers: { origin: B } });
  const location = res.headers.get("location") ?? "";
  let text = await res.text();
  if (location) text = (await page(location)).html;
  return { status: res.status, location, html: text };
}

const has = (k, v) => (f) => f.fields[k] !== undefined && (v === undefined || f.fields[k] === String(v));
async function idOf(type, text) {
  const { html } = await page(`/admin/content/${type}/`);
  const m = [...html.matchAll(/href="\/admin\/content\/\w+\/(\d+)\/?"[^>]*>([^<]*)</g)].find((x) => un(x[2]) === text);
  if (!m) throw new Error(`${type} "${text}" not listed`);
  return Number(m[1]);
}
const editor = (type, id) => `/admin/content/${type}/${id}/`;
async function item(type, id) {
  const { html } = await page(editor(type, id));
  return JSON.parse(forms(html).find(has("data")).fields.data);
}
async function save(type, id, change, intent = "publish", extra = {}) {
  const data = await item(type, id);
  change(data);
  const out = await submit(editor(type, id), has("data"), { data: JSON.stringify(data), intent, ...extra });
  return un(out.html.match(/role="status"[^>]*>([^<]*)</)?.[1] ?? "") || out.location;
}
async function settings(group, change) {
  const { html } = await page(`/admin/settings/${group}/`);
  const data = JSON.parse(forms(html).find(has("data")).fields.data);
  change(data);
  await submit(`/admin/settings/${group}/`, has("data"), { data: JSON.stringify(data) });
}
const pub = async (path) => (await page(path)).html;

const ADMIN = ["/admin/", "/admin/content/service/", "/admin/settings/business/", "/admin/media/", "/admin/seo/", "/admin/redirects/", "/admin/suggestions/", "/admin/enquiries/", "/admin/activity/"];
for (const p of ADMIN) {
  const res = await req(p);
  check(`signed out: ${p} goes to sign-in`, res.status >= 300 && res.status < 400 ? res.headers.get("location").includes("/admin/login") : (await res.text()).includes("/admin/login"), `status ${res.status}`);
}
for (const p of ["/admin/export/backup/", "/admin/export/enquiries/"]) check(`signed out: ${p} refused`, (await req(p)).status === 401);
for (const p of ["/.env.local", "/.data/uploads/x.webp", "/uploads/..%2F..%2F.env.local"]) check(`no direct access ${p}`, (await req(p)).status >= 400);

const login = (username, password) => submit("/admin/login/", has("$ACTION_KEY"), { username, password });
let out = await login("nobody", "wrong-password-here");
check("wrong name: same message", out.html.includes("Wrong username or password."));
out = await login(process.env.CMS_USER, "wrong-password-here");
check("wrong password: same message", out.html.includes("Wrong username or password."));
out = await login(process.env.CMS_USER, process.env.CMS_PASS);
check("sign in", jar.has("t1p_admin"), out.html.slice(0, 200));
const robotsTag = (html) => html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
check("dashboard is noindex", robotsTag(await pub("/admin/")).includes("noindex"));

const before = await pub("/services/interior-painting/");
const svc = await idOf("service", "Interior Painting");

// 1, 2, 4, 8, 18: page content, formatting, links, sections, JSON-LD
const aboutId = await idOf("page", "About");
let msg = await save("page", aboutId, (d) => {
  d.h1 = "Test heading for about";
  d.intro = "Test paragraph for the banner.";
  d.sections = [
    { heading: "First block", body: "**bold** and *italic*\n\n### Sub heading\n\n- one\n- two\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n[out](https://example.com \"new nofollow\") [in](page:" + svc + ")\n\n<script>alert(1)</script> [bad](javascript:alert(1))" },
    { heading: "Second block", body: "Later text" },
  ];
  d.seo = { jsonLd: '{"@context":"https://schema.org","@type":"Thing","name":"Test thing"}' };
});
let html = await pub("/about-us/");
check("1 heading and paragraph change", html.includes('aria-label="Test heading for about"') && html.includes("Test paragraph for the banner.") && !html.includes('aria-label="Meet The Number 1 Painter."'), msg);
check("2 formatting tags", ["<strong>bold</strong>", "<em>italic</em>", "<h3>Sub heading</h3>", "<ul><li>one</li>", "<table>"].every((t) => html.includes(t)));
check("4 external link rel and target", /href="https:\/\/example.com" target="_blank" rel="nofollow noopener noreferrer"/.test(html));
check("XSS is escaped", !html.includes("<script>alert(1)</script>") && !html.includes('href="javascript:'));
check("18 custom JSON-LD output", html.includes('"name":"Test thing"'));
msg = await save("page", aboutId, (d) => (d.seo.jsonLd = "{not json"), "draft");
check("18 invalid JSON refused", msg.includes("not valid JSON"), msg);
await save("page", aboutId, (d) => d.sections.reverse());
html = await pub("/about-us/");
check("8 reorder sections", html.indexOf("Second block") > 0 && html.indexOf("Second block") < html.indexOf("First block"));
await save("page", aboutId, (d) => (d.sections[0].hidden = true));
check("8 hide section", !(await pub("/about-us/")).includes("Second block"));

// 3, 6 (slug) internal link survives an address change
msg = await submit(editor("service", svc), has("data"), { slug: "interior-painting-test", intent: "publish" });
html = await pub("/about-us/");
let res = await req("/services/interior-painting/");
check("3 internal link follows new address", html.includes('href="/services/interior-painting-test"') || html.includes('href="/services/interior-painting-test/"'));
check("3 old address redirects", res.status === 301 && res.headers.get("location").includes("interior-painting-test"), `status ${res.status}`);
await submit(editor("service", svc), has("data"), { slug: "interior-painting", intent: "publish" });
res = await req("/services/interior-painting-test/");
check("3 changing back leaves no loop", (await req("/services/interior-painting/")).status === 200 && res.status === 301);
await save("page", aboutId, (d) => { delete d.h1; delete d.intro; delete d.sections; delete d.seo; });

// 5, 6 SEO
await save("service", svc, (d) => (d.seo = { title: "Test SEO title", description: "Test meta description for the service.", canonical: "https://www.the1painter.com/services/", noindex: true }));
html = await pub("/services/interior-painting/");
check("5 title, description and social tags", html.includes("<title>Test SEO title</title>") && html.includes('name="description" content="Test meta description for the service."') && html.includes('property="og:title" content="Test SEO title"'));
check("6 canonical and noindex", html.includes('rel="canonical" href="https://www.the1painter.com/services/"') && robotsTag(html).includes("noindex"));
check("6 removed from sitemap", !(await pub("/sitemap.xml")).includes("/services/interior-painting/"));
msg = await save("service", svc, (d) => (d.title = "Draft only title"), "draft");
check("draft does not change the site", !(await pub("/services/interior-painting/")).includes("Draft only title"), msg);
await save("service", svc, (d) => { d.title = "Interior Painting"; delete d.seo; });
const after = await pub("/services/interior-painting/");
const title = (h) => h.match(/<title>(.*?)<\/title>/)[1];
check("restoring the fields restores the page", title(after) === title(before) && after.includes("/services/interior-painting/"));

// 15 revisions
await save("service", svc, (d) => (d.intro = "Revision test intro."));
const rev = await submit(editor("service", svc), (f) => f.fields.revision !== undefined, { what: "revision" });
await submit(editor("service", svc), has("data"), { intent: "publish" });
check("15 restore older version", !(await pub("/services/interior-painting/")).includes("Revision test intro."), rev.location);

// 9, 10, 11
await settings("menu", (d) => (d.nav[0].label = "Our Test Menu"));
check("9 menu and footer change", (await pub("/warranty/")).split("Our Test Menu").length > 2);
await settings("menu", (d) => (d.nav[0].label = "Services"));
await settings("business", (d) => { d.site.phone = "555-010-2000"; d.site.phoneHref = "tel:+15550102000"; });
const contact = await pub("/contact/");
check("10 phone changes in page, header and schema", contact.includes("555-010-2000") && contact.includes("tel:+15550102000") && contact.includes('"telephone":"+1-555-010-2000"'));
check("10 old phone gone from contact", !contact.includes("918-800-2714"), `${contact.split("918-800-2714").length - 1} left`);
await settings("business", (d) => { d.site.phone = "918-800-2714"; d.site.phoneHref = "tel:+19188002714"; });
const faq = Number((await page("/admin/content/faq/")).html.match(/\/admin\/content\/faq\/(\d+)/)[1]);
const oldFaq = await item("faq", faq);
await save("faq", faq, (d) => (d.a = "Test FAQ answer."));
html = await pub("/contact/");
check("11 FAQ on page and in schema", html.split("Test FAQ answer.").length > 2);
await save("faq", faq, (d) => (d.a = oldFaq.a));

// 14, 13 new service under a group, then remove it
const created = await submit("/admin/content/service/", (f) => f.fields.type === "service" && f.inner.includes('name="name"'), { name: "Test Coating" });
const made = Number(created.location.match(/service\/(\d+)/)[1]);
msg = await save("service", made, () => {});
check("publishing is blocked when fields are missing", msg.includes("Before publishing"), msg);
check("draft is not public", (await req("/services/test-coating/")).status === 404);
await save("service", made, (d) => Object.assign(d, { parent: "residential-painting", short: "Short test.", intro: "Intro test.", image: "/services/interior-painting.jpg", alt: "Test", banner: "/services/interior-painting-banner.jpg", seo: { title: "Test Coating in Tulsa", description: "A test service page." } }));
res = await page("/services/test-coating/");
check("14 new page is live with breadcrumb", res.status === 200 && res.html.includes("BreadcrumbList") && res.html.includes("Painting"), `status ${res.status}`);
check("14 in sitemap and menu", (await pub("/sitemap.xml")).includes("/services/test-coating/") && (await pub("/warranty/")).includes("Test Coating"));
await submit(editor("service", made), (f) => f.inner.includes('name="redirect"'), { redirect: "", what: "trash" });
res = await req("/services/test-coating/");
check("13 removed page answers 410", res.status === 410, `status ${res.status}`);
await submit("/admin/content/service/?trash=1", has("id", made), { what: "restore" });
await submit(editor("service", made), has("data"), { intent: "publish" });
check("13 restore returns the page", (await req("/services/test-coating/")).status === 200);
await submit(editor("service", made), (f) => f.inner.includes('name="redirect"'), { redirect: "/services", what: "trash" });
res = await req("/services/test-coating/");
check("13 removed page redirects", res.status === 301, `status ${res.status}`);
await submit("/admin/content/service/?trash=1", has("id", made), { what: "purge" });

// Projects and areas
const area = await submit("/admin/content/area/", (f) => f.fields.type === "area" && f.inner.includes('name="name"'), { name: "Test Town" });
const town = Number(area.location.match(/area\/(\d+)/)[1]);
check("new area is hidden while a draft", (await req("/areas/test-town/")).status === 404);
await save("area", town, (d) => Object.assign(d, { blurb: "A town made for testing.", banner: "/areas/tulsa.jpg" }));
html = await pub("/areas/test-town/");
check("published new area stays noindex", html.includes("A town made for testing.") && robotsTag(html).includes("noindex"));
await submit(editor("area", town), (f) => f.inner.includes('name="redirect"'), { redirect: "/locations", what: "trash" });
await submit("/admin/content/area/?trash=1", has("id", town), { what: "purge" });
const proj = await submit("/admin/content/project/", (f) => f.fields.type === "project" && f.inner.includes('name="name"'), { name: "Test project caption" });
const pid = Number(proj.location.match(/project\/(\d+)/)[1]);
await save("project", pid, (d) => Object.assign(d, { src: "/projects/p01.jpg", cat: "Exterior" }));
check("new project shows in the gallery", (await pub("/gallery/")).includes("Test project caption"));
await submit(editor("project", pid), (f) => f.inner.includes('value="trash"'), { what: "trash" });
await submit("/admin/content/project/?trash=1", has("id", pid), { what: "purge" });

// 12 schedule (the server checks every 30 seconds)
const at = new Date(Date.now() + 70_000).toISOString().slice(0, 19);
msg = await save("page", aboutId, (d) => (d.h1 = "Scheduled heading"), "schedule", { when: at, offset: "0" });
check("12 not visible before its time", !(await pub("/about-us/")).includes("Scheduled heading"), msg);
await new Promise((r) => setTimeout(r, 110_000));
await pub("/about-us/");
check("12 visible by itself", (await pub("/about-us/")).includes("Scheduled heading"));
await save("page", aboutId, (d) => delete d.h1);

// 7 media
const png = (color) => sharp({ create: { width: 1200, height: 800, channels: 3, background: color } }).png().toBuffer();
const upload = (path, find, file, name, extra) => submit(path, find, { file: new File([file], name), ...extra });
const isUpload = (f) => f.fields.what === "upload";
out = await upload("/admin/media/", isUpload, await png("#c00"), "test-red.png", { alt: "" });
check("7 upload without alt refused", out.html.includes("Describe the picture"));
out = await upload("/admin/media/", isUpload, Buffer.from("<?php echo 1;"), "evil.png", { alt: "x" });
check("non-image upload refused", out.html.includes("Only JPG") || out.location.includes("err="));
out = await upload("/admin/media/", isUpload, await png("#c00"), "test-red.png", { alt: "A red test picture" });
const url = out.html.match(/\/uploads\/\d+-1-test-red\.webp/)?.[0];
check("7 upload converts to WebP", Boolean(url));
if (url) {
  check("7 small sizes made", (await req(url.replace(".webp", "-480.webp"))).status === 200 && (await req(url.replace(".webp", "-960.webp"))).status === 200);
  await save("page", aboutId, (d) => (d.sections = [{ heading: "Picture", body: "x", image: url, alt: "A red test picture" }]));
  html = await pub("/about-us/");
  check("7 image and alt on the page", html.includes('alt="A red test picture"') && html.includes(encodeURIComponent(url)));
  const optimised = html.match(/\/_next\/image[^" ]*test-red[^" ]*/)?.[0];
  check("7 optimised image loads", optimised && (await req(un(optimised))).status === 200);
  const mid = url.match(/uploads\/(\d+)/)[1];
  await upload("/admin/media/", (f) => f.fields.what === "replace" && f.fields.id === mid, await png("#00c"), "test-blue.png");
  check("7 replace updates the page", (await pub("/about-us/")).includes(encodeURIComponent(`/uploads/${mid}-2-test-blue.webp`)));
  await save("page", aboutId, (d) => delete d.sections);
}

// Extra pages: a new page the site did not have
const info = await submit("/admin/content/info/", (f) => f.fields.type === "info" && f.inner.includes('name="name"'), { name: "Privacy policy" });
const iid = Number(info.location.match(/info\/(\d+)/)[1]);
check("new extra page is not public as a draft", (await req("/privacy-policy/")).status === 404);
await save("info", iid, (d) => Object.assign(d, { intro: "Test intro.", sections: [{ heading: "Test part", body: "Test text." }] }));
res = await page("/privacy-policy/");
check("14 new page published with its sections and sitemap entry", res.status === 200 && res.html.includes("Test part") && (await pub("/sitemap.xml")).includes("/privacy-policy/"), `status ${res.status}`);
const taken = await submit("/admin/content/info/", (f) => f.fields.type === "info" && f.inner.includes('name="name"'), { name: "Contact" });
const tid = Number(taken.location.match(/info\/(\d+)/)[1]);
check("new page cannot take an existing address", (await pub("/admin/content/info/")).includes("/contact-2"));
for (const n of [iid, tid]) {
  await submit(editor("info", n), (f) => f.inner.includes('value="trash"') || f.inner.includes('name="redirect"'), { what: "trash", ...(n === iid ? { redirect: "" } : {}) });
  await submit("/admin/content/info/?trash=1", has("id", n), { what: "purge" });
}
check("removed extra page is gone", (await req("/privacy-policy/")).status === 410);

// 16 redirects and 404 log
const add = (from, to, code = "301") => submit("/admin/redirects/", (f) => f.inner.includes('name="from"') && f.inner.includes('name="code"'), { from, to, code });
await add("/test-a", "/test-b");
await add("/test-b", "/warranty");
res = await req("/test-a/");
await new Promise((r) => setTimeout(r, 5500));
res = await req("/test-a/");
check("16 chain is flattened", res.status === 301 && new URL(res.headers.get("location"), B).pathname === "/warranty/", `${res.status} ${res.headers.get("location")}`);
out = await add("/warranty", "/test-a");
check("16 loop refused", out.location.includes("err="), out.location);
await submit("/admin/redirects/", (f) => f.inner.includes('name="csv"'), { csv: "/test-c,/contact,302\n/test-d,,410", what: "import" });
await new Promise((r) => setTimeout(r, 5500));
check("16 CSV import", (await req("/test-c/")).status === 302 && (await req("/test-d/")).status === 410);
await req("/api/not-found/", { method: "POST", body: "/no-such-test-page" });
check("16 404 appears in the log", (await pub("/admin/redirects/")).includes("/no-such-test-page"));
check("old site addresses redirect", (await req("/about.html")).status === 301);

// 17 robots and discourage
const seo = (changes) => submit("/admin/seo/", (f) => f.inner.includes('name="ga"'), changes);
await seo({ robots: "/private-test\n/", discourage: "on" });
const robots = await pub("/robots.txt");
check("17 robots rule added, site not blocked", robots.includes("Disallow: /private-test") && robots.includes("Disallow: /admin") && !/Disallow: \/\n/.test(robots));
check("17 warning bar and noindex", (await pub("/admin/")).includes("not to index") && robotsTag(await pub("/warranty/")).includes("noindex"));
await seo({ robots: "", discourage: null, quoteForm: "on" });

// Enquiries
check("quote form appears when switched on", (await pub("/contact/")).includes('id="quote"'));
const lead = new FormData();
for (const [k, v] of [["name", "=Test Person"], ["phone", "555"], ["message", "<img src=x onerror=alert(1)>"], ["town", "Jenks"], ["service", "Painting"]]) lead.append(k, v);
check("form creates an enquiry", (await req("/api/lead/", { method: "POST", body: lead })).status === 200);
html = await pub("/admin/enquiries/");
check("enquiry listed and escaped", html.includes("Test Person") && !html.includes("<img src=x"));
check("enquiry keeps the service and town", html.includes("Service: Painting") && html.includes("Town: Jenks"));
await submit("/admin/enquiries/", (f) => f.fields.status !== undefined && f.fields.notes !== undefined, { status: "contacted", notes: "called" });
check("enquiry status changes", (await pub("/admin/enquiries/")).includes("1 contacted"));
const csv = await (await req("/admin/export/enquiries/")).text();
check("CSV export is formula safe", csv.includes("\"'=Test Person\""));
const sheet = '2026-12-01T10:00:00+00:00,"Sheet Person",555-0111,,Bixby,Painting,"Line one\nLine two, with a comma"\n';
const importIt = () => submit("/admin/enquiries/", (f) => f.inner.includes('value="import"'), { file: new File([sheet], "leads.csv"), what: "import" });
await importIt();
const again = await importIt();
html = await pub("/admin/enquiries/");
check("old form file imports once, with line breaks", html.replace(/<script[\s\S]*?<\/script>/g, "").split("Sheet Person").length === 2 && html.includes("Line two, with a comma") && again.location.includes("0%20imported"), again.location);
await seo({ quoteForm: null });
check("quote form hidden again", !(await pub("/contact/")).includes('id="quote"'));
const backup = await (await req("/admin/export/backup/")).text();
check("backup has content and no password", backup.includes('"items"') && !backup.includes("scrypt$"));

// Suggestions
await submit("/admin/suggestions/", (f) => f.inner.includes("Check the site now"));
html = await pub("/admin/suggestions/");
check("suggestions run", /pages checked/.test(html));

// CSRF
out = await submit("/admin/redirects/", (f) => f.inner.includes('name="from"') && f.inner.includes('name="code"'), { from: "/csrf-test", to: "/contact", csrf: "wrong" });
check("wrong CSRF token refused", !(await pub("/admin/redirects/")).includes("/csrf-test"));

// Sign out, then lock-out
await submit("/admin/", (f) => f.inner.includes("Sign out"));
check("sign out ends the session", (await req("/admin/export/backup/")).status === 401);
for (let i = 0; i < 6; i++) out = await login(process.env.CMS_USER, "wrong-password-here");
check("lock after five wrong tries", out.html.includes("Too many tries"));
out = await login(process.env.CMS_USER, process.env.CMS_PASS);
check("locked even with the right password", !jar.has("t1p_admin") && out.html.includes("Too many tries"));

report();
