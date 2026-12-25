import Link from "next/link";
import { card } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import type { Report } from "@/lib/cms/checks";
import { getSetting, rows } from "@/lib/cms/db";

export default async function Overview() {
  await requireAdmin();
  const one = async (sql: string) => Number((await rows<{ n: number }>(sql))[0].n);
  const report = await getSetting<Report | null>("report", null);
  const dismissed = new Set(await getSetting<string[]>("dismissed", []));
  const open = report?.findings.filter((f) => !dismissed.has(f.key)) ?? [];
  const tiles: [string, number, string][] = [
    ["New enquiries", await one("SELECT COUNT(*) AS n FROM leads WHERE status = 'new'"), "/admin/enquiries"],
    ["Drafts waiting", await one("SELECT COUNT(*) AS n FROM items WHERE deleted_at IS NULL AND (status = 'draft' OR draft IS NOT NULL)"), "/admin/content/page"],
    ["Scheduled", await one("SELECT COUNT(*) AS n FROM items WHERE publish_at IS NOT NULL"), "/admin/content/page"],
    ["Missing pages visited", await one("SELECT COUNT(*) AS n FROM not_found_log"), "/admin/redirects"],
    ["High priority suggestions", open.filter((f) => f.priority === "High").length, "/admin/suggestions"],
    ["All suggestions", open.length, "/admin/suggestions"],
  ];
  return (
    <>
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(([name, n, href]) => (
          <Link key={name} href={href} prefetch={false} className={card}>
            <span className="block text-3xl font-bold">{n}</span>
            <span className="text-sm text-neutral-600">{name}</span>
          </Link>
        ))}
      </div>
      {!report && <p className="mt-4 text-sm">Open Suggestions and run a check to see the site&rsquo;s SEO health.</p>}
      <h2 className="mt-8 text-lg font-bold">Local SEO checklist</h2>
      <ul className={`${card} mt-2 list-disc space-y-1 pl-8 text-sm`}>
        {["Google Business Profile has the right categories, hours and photos", "Name, address and phone are the same everywhere", "Ask finished customers for a Google review", "List the business in the main local directories", "Add the site to Google Search Console and submit the sitemap"].map((t) => <li key={t}>{t}</li>)}
      </ul>
    </>
  );
}
