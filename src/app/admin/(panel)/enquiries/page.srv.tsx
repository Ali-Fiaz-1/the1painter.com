import Flash from "@/components/admin/Flash";
import { button, card, input, quiet, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { rows } from "@/lib/cms/db";
import { leadCommand } from "../../actions.srv";

const STATUS = ["new", "contacted", "quoted", "won", "lost"];
type Lead = { id: number; name: string; phone: string; email: string; message: string; source: string; status: string; notes: string; at: number };

export default async function Enquiries({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { csrf } = await requireAdmin();
  const { ok, err } = await searchParams;
  const all = await rows<Lead>("SELECT * FROM leads ORDER BY id DESC LIMIT 500");
  const token = <input type="hidden" name="csrf" value={csrf} />;
  return (
    <>
      <h1 className="text-2xl font-bold">Enquiries</h1>
      <p className="mt-2 text-sm text-neutral-600">{STATUS.map((s) => `${all.filter((l) => l.status === s).length} ${s}`).join(" · ")} · <a href="/admin/export/enquiries" className="underline">Export CSV</a></p>
      <div className="mt-4"><Flash ok={ok} err={err} /></div>
      <details className={card}>
        <summary className="font-bold">Add one by hand (phone call or WhatsApp)</summary>
        <form action={leadCommand} className="mt-3 grid gap-2">
          {token}
          <input name="name" required placeholder="Name" aria-label="Name" className={input} />
          <input name="phone" placeholder="Phone" aria-label="Phone" className={input} />
          <input name="email" placeholder="Email" aria-label="Email" className={input} />
          <textarea name="message" placeholder="What they need" aria-label="What they need" className={input} />
          <select name="source" aria-label="Source" className={input}><option>call</option><option>whatsapp</option><option>other</option></select>
          <button name="what" value="add" className={`${button} justify-self-start`}>Add</button>
        </form>
      </details>
      <details className={`${card} mt-3`}>
        <summary className="font-bold">Import from the plain website&rsquo;s form</summary>
        <form action={leadCommand} className="mt-3 grid gap-2">
          {token}
          <label className="text-sm">The leads.csv file from the folder above the public web folder<input type="file" name="file" accept=".csv" required className={input} /></label>
          <button name="what" value="import" className={`${button} justify-self-start`}>Import</button>
        </form>
      </details>
      {all.map((l) => (
        <article key={l.id} className={`${card} mt-3`}>
          <p className="font-bold">{l.name} <span className="font-normal text-neutral-500">· {l.source} · {when(l.at)}</span></p>
          <p className="text-sm">{l.phone} {l.email}</p>
          <p className="mt-2 whitespace-pre-wrap text-sm">{l.message}</p>
          <form action={leadCommand} className="mt-3 flex flex-wrap gap-2">
            {token}<input type="hidden" name="id" value={l.id} />
            <select name="status" defaultValue={l.status} aria-label="Status" className={`${input} !mt-0 sm:w-40`}>{STATUS.map((s) => <option key={s}>{s}</option>)}</select>
            <input name="notes" defaultValue={l.notes} placeholder="Notes" aria-label="Notes" className={`${input} !mt-0 flex-1`} />
            <button className={quiet}>Save</button>
            <button name="what" value="delete" className={`${quiet} text-red-700`}>Delete</button>
          </form>
        </article>
      ))}
    </>
  );
}
