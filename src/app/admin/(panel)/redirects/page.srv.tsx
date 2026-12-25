import Flash from "@/components/admin/Flash";
import { button, card, input, quiet, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { loadContent } from "@/lib/cms/content";
import { rows } from "@/lib/cms/db";
import { redirectCommand } from "../../actions.srv";

export default async function Redirects({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string; q?: string }> }) {
  const { csrf } = await requireAdmin();
  await loadContent();
  const { ok, err, q = "" } = await searchParams;
  const all = await rows<{ id: number; from_path: string; to_path: string; code: number }>("SELECT * FROM redirects ORDER BY id DESC");
  const shown = all.filter((r) => `${r.from_path} ${r.to_path}`.includes(q)).slice(0, 100);
  const missing = await rows<{ path: string; hits: number; last_at: number }>("SELECT * FROM not_found_log ORDER BY hits DESC LIMIT 100");
  const token = <input type="hidden" name="csrf" value={csrf} />;
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Redirects and 404s</h1>
      <Flash ok={ok} err={err} />
      <section className={card}>
        <h2 className="font-bold">Missing pages people asked for</h2>
        {missing.length === 0 && <p className="text-sm text-neutral-500">None recorded.</p>}
        {missing.map((m) => (
          <div key={m.path} className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="min-w-0 flex-1 break-all">{m.path} · {m.hits} visits · {when(m.last_at)}</span>
            <form action={redirectCommand} className="flex gap-2">
              {token}<input type="hidden" name="from" value={m.path} />
              <input name="to" required placeholder="/services" aria-label="Send to" className={`${input} !mt-0 w-48`} />
              <button className={quiet}>Redirect</button>
            </form>
            <form action={redirectCommand}>{token}<input type="hidden" name="path" value={m.path} /><button name="what" value="dismiss" className={quiet}>Dismiss</button></form>
          </div>
        ))}
      </section>
      <form action={redirectCommand} className={`${card} mt-4 flex flex-wrap gap-2`}>
        {token}
        <input name="from" required placeholder="Old address, /old-page" aria-label="Old address" className={`${input} !mt-0 sm:w-64`} />
        <input name="to" placeholder="New address" aria-label="New address" className={`${input} !mt-0 sm:w-64`} />
        <select name="code" aria-label="Type" className={`${input} !mt-0 sm:w-40`}><option value="301">301 moved</option><option value="302">302 temporary</option><option value="410">410 gone</option></select>
        <button className={button}>Add</button>
      </form>
      <details className={`${card} mt-4`}>
        <summary className="font-bold">Import from CSV</summary>
        <form action={redirectCommand} className="mt-2 grid gap-2">
          {token}
          <textarea name="csv" rows={6} placeholder="/old-page,/new-page,301" aria-label="CSV lines" className={input} />
          <button name="what" value="import" className={`${button} justify-self-start`}>Import</button>
        </form>
      </details>
      <form className="mt-4 flex gap-2">
        <input name="q" defaultValue={q} placeholder="Search redirects" aria-label="Search redirects" className={`${input} !mt-0`} />
        <button className={quiet}>Search</button>
      </form>
      <p className="mt-3 text-sm text-neutral-600">{all.length} redirects{shown.length < all.length ? `, showing ${shown.length}` : ""}.</p>
      <ul className={`${card} mt-2 divide-y divide-neutral-200 text-sm`}>
        {shown.map((r) => (
          <li key={r.id} className="flex items-center gap-3 py-2">
            <span className="min-w-0 flex-1 break-all">{r.from_path} → {r.to_path || "gone"} ({r.code})</span>
            <form action={redirectCommand}>{token}<input type="hidden" name="id" value={r.id} /><button name="what" value="delete" className={quiet}>Delete</button></form>
          </li>
        ))}
      </ul>
    </>
  );
}
