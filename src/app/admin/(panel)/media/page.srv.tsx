import Flash from "@/components/admin/Flash";
import { button, card, input, label, quiet } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { rows } from "@/lib/cms/db";
import { mediaUrl, usage, type Media } from "@/lib/cms/media";
import { mediaCommand } from "../../actions.srv";

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { csrf } = await requireAdmin();
  const { ok, err } = await searchParams;
  const all = await rows<Media>("SELECT * FROM media ORDER BY id DESC");
  const used = await Promise.all(all.map(usage));
  const token = <input type="hidden" name="csrf" value={csrf} />;
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Media</h1>
      <Flash ok={ok} err={err} />
      <form action={mediaCommand} className={`${card} grid gap-3`}>
        {token}
        <input type="hidden" name="what" value="upload" />
        <label className={label}>Picture (up to 10 MB)<input type="file" name="file" accept="image/*" required className={input} /></label>
        <label className={label}>Description (alt text)<input name="alt" className={input} /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="decorative" className="h-5 w-5" /> Decorative only</label>
        <button className={`${button} justify-self-start`}>Upload</button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">{all.length} uploaded. {all.filter((m) => !m.alt && !m.decorative).length} missing a description.</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {all.map((m, i) => (
          <article key={m.id} className={card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl(m).replace(".webp", "-480.webp")} alt={m.alt} className="aspect-video w-full rounded-lg object-cover" />
            <p className="mt-2 break-all text-xs text-neutral-500">{mediaUrl(m)} · {m.width}×{m.height} · {Math.round(m.bytes / 1024)} KB</p>
            <p className="text-xs text-neutral-500">{used[i].length ? `Used on: ${used[i].join(", ")}` : "Not used"}</p>
            <form action={mediaCommand} className="mt-2 grid gap-2">
              {token}<input type="hidden" name="id" value={m.id} /><input type="hidden" name="what" value="alt" />
              <input name="alt" defaultValue={m.alt} aria-label="Description" className={input} />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="decorative" defaultChecked={Boolean(m.decorative)} /> Decorative</label>
              <button className={quiet}>Save description</button>
            </form>
            <form action={mediaCommand} className="mt-2 grid gap-2">
              {token}<input type="hidden" name="id" value={m.id} /><input type="hidden" name="what" value="replace" />
              <input type="file" name="file" accept="image/*" required aria-label="Replacement picture" className="text-sm" />
              <button className={quiet}>Replace picture</button>
            </form>
            {!used[i].length && (
              <form action={mediaCommand} className="mt-2">
                {token}<input type="hidden" name="id" value={m.id} /><input type="hidden" name="what" value="delete" />
                <button className={`${quiet} text-red-700`}>Delete</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
