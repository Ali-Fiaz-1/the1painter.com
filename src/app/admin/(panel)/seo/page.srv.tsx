import Flash from "@/components/admin/Flash";
import { button, card, input, label, quiet } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { seoSettings } from "@/lib/cms/public";
import { saveSeo } from "../../actions.srv";

export default async function SeoPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { csrf } = await requireAdmin();
  const { ok, err } = await searchParams;
  const s = await seoSettings();
  const field = (name: "ga" | "google" | "bing", text: string) => (
    <label className={label}>{text}<input name={name} defaultValue={s[name] ?? ""} className={input} /></label>
  );
  const tick = (name: "discourage" | "quoteForm", text: string) => (
    <label className="flex min-h-11 items-center gap-3 text-sm font-semibold"><input type="checkbox" name={name} defaultChecked={name === "quoteForm" ? s.quoteForm !== false : s[name]} className="h-5 w-5" /> {text}</label>
  );
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">SEO tools</h1>
      <Flash ok={ok} err={err} />
      <form key={ok} action={saveSeo} className={`${card} grid gap-4`}>
        <input type="hidden" name="csrf" value={csrf} />
        {field("ga", "Google Analytics ID (counts visits, calls and bookings)")}
        {field("google", "Google Search Console verification code")}
        {field("bing", "Bing verification code")}
        <label className={label}>Extra robots.txt blocks (one address per line)<textarea name="robots" rows={3} defaultValue={s.robots ?? ""} className={input} />
          <span className="text-xs font-normal text-neutral-500">/admin and /api/ are always blocked.</span>
        </label>
        {tick("discourage", "Ask search engines not to index the site")}
        {tick("quoteForm", "Show a quote request form on the Contact page")}
        <button className={`${button} justify-self-start`}>Save</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href="/sitemap.xml" target="_blank" className={`${quiet} content-center`}>Sitemap</a>
        <a href="/robots.txt" target="_blank" className={`${quiet} content-center`}>robots.txt</a>
        <a href="/admin/export/backup" className={`${quiet} content-center`}>Download a backup</a>
      </div>
    </>
  );
}
