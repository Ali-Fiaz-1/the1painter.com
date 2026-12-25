import Link from "next/link";
import { button, card, quiet, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import type { Report } from "@/lib/cms/checks";
import { getSetting } from "@/lib/cms/db";
import { checkCommand } from "../../actions.srv";

export default async function Suggestions() {
  const { csrf } = await requireAdmin();
  const report = await getSetting<Report | null>("report", null);
  const dismissed = new Set(await getSetting<string[]>("dismissed", []));
  const open = report?.findings.filter((f) => !dismissed.has(f.key)) ?? [];
  return (
    <>
      <h1 className="text-2xl font-bold">Suggestions</h1>
      <form action={checkCommand} className="mt-3 flex flex-wrap items-center gap-3">
        <input type="hidden" name="csrf" value={csrf} />
        <button className={button}>Check the site now</button>
        {report && <span className="text-sm text-neutral-600">{report.pages} pages checked {when(report.at)}. {open.length} suggestions.</span>}
      </form>
      {(["High", "Medium", "Low"] as const).map((level) => (
        <section key={level} className="mt-6">
          <h2 className="font-bold">{level} priority ({open.filter((f) => f.priority === level).length})</h2>
          <ul className={`${card} mt-2 divide-y divide-neutral-200 text-sm`}>
            {open.filter((f) => f.priority === level).map((f) => (
              <li key={f.key} className="flex flex-wrap items-center gap-3 py-2">
                <span className="min-w-0 flex-1"><strong>{f.what}</strong><span className="block break-all text-neutral-500">{f.page} · {f.why}</span></span>
                {f.fix && <Link href={f.fix} prefetch={false} className={`${quiet} content-center`}>Fix</Link>}
                <form action={checkCommand}>
                  <input type="hidden" name="csrf" value={csrf} />
                  <input type="hidden" name="key" value={f.key} />
                  <button name="what" value="dismiss" className={quiet}>Dismiss</button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
