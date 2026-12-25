import Link from "next/link";
import { notFound } from "next/navigation";
import Flash from "@/components/admin/Flash";
import { button, card, input, quiet } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { loadContent } from "@/lib/cms/content";
import { current, listItems } from "@/lib/cms/store";
import { kindOf } from "@/lib/cms/types";
import { createItem, itemCommand } from "../../../actions.srv";

type Props = { params: Promise<{ type: string }>; searchParams: Promise<{ q?: string; trash?: string; ok?: string; err?: string }> };

export default async function List({ params, searchParams }: Props) {
  const { csrf } = await requireAdmin();
  await loadContent();
  const { type } = await params;
  const { q = "", trash, ok, err } = await searchParams;
  const kind = kindOf(type);
  if (!kind) notFound();
  const all = await listItems(type, Boolean(trash));
  const name = (r: (typeof all)[number]) => String(current(r)[kind.title] || r.slug);
  const shown = all.filter((r) => `${name(r)} ${r.slug}`.toLowerCase().includes(q.toLowerCase()));
  const command = (id: number, what: string, text: string) => (
    <form action={itemCommand}>
      <input type="hidden" name="csrf" value={csrf} />
      <input type="hidden" name="id" value={id} />
      <button name="what" value={what} className={quiet}>{text}</button>
    </form>
  );
  return (
    <>
      <h1 className="text-2xl font-bold">{kind.label}{trash ? " in the trash" : ""}</h1>
      <div className="mt-4"><Flash ok={ok} err={err} /></div>
      <div className="flex flex-wrap gap-3">
        <form className="flex gap-2">
          <input name="q" defaultValue={q} placeholder="Search" aria-label="Search" className={`${input} !mt-0`} />
          <button className={quiet}>Search</button>
        </form>
        {kind.create && !trash && (
          <form action={createItem} className="flex gap-2">
            <input type="hidden" name="csrf" value={csrf} />
            <input type="hidden" name="type" value={type} />
            <input name="name" required placeholder={`New ${kind.one} name`} aria-label={`New ${kind.one} name`} className={`${input} !mt-0`} />
            <button className={button}>Add</button>
          </form>
        )}
        {kind.create && <Link href={trash ? `/admin/content/${type}` : `/admin/content/${type}?trash=1`} className={`${quiet} content-center`}>{trash ? "Back to the list" : "Trash"}</Link>}
      </div>
      <ul className={`${card} mt-4 divide-y divide-neutral-200`}>
        {shown.length === 0 && <li className="py-3 text-sm text-neutral-500">Nothing here yet.</li>}
        {shown.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              {trash ? <span className="font-semibold">{name(r)}</span> : <Link href={`/admin/content/${type}/${r.id}`} prefetch={false} className="font-semibold underline">{name(r)}</Link>}
              <span className="block truncate text-xs text-neutral-500">{kind.url?.(r.slug)}{r.type === "service" && current(r).parent ? ` · in ${current(r).parent}` : ""}</span>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${r.status === "published" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
              {r.publish_at ? "scheduled" : r.status}{r.draft && r.status === "published" ? " · has a draft" : ""}
            </span>
            {trash ? (
              <>{command(r.id, "restore", "Restore")}{command(r.id, "purge", "Delete for good")}</>
            ) : (
              kind.create && !q && <>{command(r.id, "up", "↑")}{command(r.id, "down", "↓")}</>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
