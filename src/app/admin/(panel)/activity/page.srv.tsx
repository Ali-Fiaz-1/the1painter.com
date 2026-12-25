import { card, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/cms/auth";
import { rows } from "@/lib/cms/db";

export default async function Activity() {
  await requireAdmin();
  const all = await rows<{ id: number; at: number; action: string; detail: string }>("SELECT * FROM activity ORDER BY id DESC LIMIT 200");
  return (
    <>
      <h1 className="text-2xl font-bold">Activity</h1>
      <ul className={`${card} mt-4 divide-y divide-neutral-200 text-sm`}>
        {all.map((a) => <li key={a.id} className="py-2"><span className="text-neutral-500">{when(a.at)}</span> · <strong>{a.action}</strong> <span className="break-all">{a.detail}</span></li>)}
      </ul>
    </>
  );
}
