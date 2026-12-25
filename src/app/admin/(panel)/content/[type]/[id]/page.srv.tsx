import Link from "next/link";
import { notFound } from "next/navigation";
import Editor from "@/components/admin/Editor";
import Flash from "@/components/admin/Flash";
import { card, input, quiet, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { loadContent } from "@/lib/cms/content";
import { rows } from "@/lib/cms/db";
import { editorOptions } from "@/lib/cms/options";
import { current, getItem } from "@/lib/cms/store";
import { kindOf } from "@/lib/cms/types";
import { itemCommand, saveItem } from "../../../../actions.srv";

type Props = { params: Promise<{ type: string; id: string }>; searchParams: Promise<{ ok?: string; err?: string }> };

export default async function EditPage({ params, searchParams }: Props) {
  const { csrf } = await requireAdmin();
  await loadContent();
  const { type, id } = await params;
  const { ok, err } = await searchParams;
  const kind = kindOf(type);
  const row = await getItem(Number(id) || 0);
  if (!kind || !row || row.type !== type || row.deleted_at) notFound();
  const data = current(row);
  const revisions = await rows<{ id: number; at: number }>("SELECT id, at FROM revisions WHERE item_id = ? ORDER BY id DESC LIMIT 20", [row.id]);
  const url = type === "page" ? undefined : kind.url?.(row.slug);
  const hidden = (
    <>
      <input type="hidden" name="csrf" value={csrf} />
      <input type="hidden" name="id" value={row.id} />
    </>
  );
  return (
    <>
      <p className="text-sm"><Link href={`/admin/content/${type}`} className="underline">{kind.label}</Link></p>
      <h1 className="text-2xl font-bold">{String(data[kind.title] || row.slug)}</h1>
      <p className="mb-4 text-sm text-neutral-600">
        {row.publish_at ? `Scheduled for ${when(row.publish_at)}` : row.status === "published" ? (row.draft ? "Published, with unpublished changes" : "Published") : "Draft, not on the site"}
        {kind.url && row.status === "published" && <> · <a href={kind.url(row.slug)} target="_blank" rel="noopener" className="underline">View page</a></>}
      </p>
      <Flash ok={ok} err={err} />
      <Editor
        key={row.id}
        action={saveItem}
        csrf={csrf}
        id={row.id}
        version={row.version}
        fields={kind.fields}
        initial={data}
        options={await editorOptions()}
        slug={row.slug}
        url={url}
        pageLike={["page", "info", "service", "area", "guide"].includes(type)}
        published={row.status === "published" && type !== "page"}
      />

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <h2 className="font-bold">Older versions</h2>
          {revisions.length === 0 && <p className="text-sm text-neutral-500">Kept each time you publish a change.</p>}
          {revisions.map((r) => (
            <form key={r.id} action={itemCommand} className="mt-2 flex items-center justify-between gap-2 text-sm">
              {hidden}
              <input type="hidden" name="revision" value={r.id} />
              <span>{when(r.at)}</span>
              <button name="what" value="revision" className={quiet}>Restore as draft</button>
            </form>
          ))}
        </section>
        {kind.create && (
          <section className={card}>
            <h2 className="font-bold">Copy or delete</h2>
            <form action={itemCommand} className="mt-2">{hidden}<button name="what" value="duplicate" className={quiet}>Duplicate</button></form>
            <form action={itemCommand} className="mt-4 grid gap-2">
              {hidden}
              {kind.url && row.status === "published" && (
                <label className="text-sm">Send visitors of this page to (leave empty to mark it gone)
                  <input name="redirect" placeholder="/services" className={input} />
                </label>
              )}
              <button name="what" value="trash" className={`${quiet} justify-self-start text-red-700`}>Move to trash</button>
            </form>
          </section>
        )}
      </div>
    </>
  );
}
