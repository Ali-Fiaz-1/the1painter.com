import { notFound } from "next/navigation";
import Flash from "@/components/admin/Flash";
import SettingsForm from "@/components/admin/SettingsForm";
import { requireAdmin } from "@/lib/cms/auth";
import { loadContent } from "@/lib/cms/content";
import { getSetting } from "@/lib/cms/db";
import { editorOptions } from "@/lib/cms/options";
import { BUSINESS, HOME, MENU, type Data } from "@/lib/cms/types";
import { saveSettings } from "../../../actions.srv";

const groups = { business: ["Business details", BUSINESS], menu: ["Menus", MENU], home: ["Home page", HOME] } as const;

export default async function Settings({ params, searchParams }: { params: Promise<{ group: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { csrf } = await requireAdmin();
  await loadContent();
  const { group } = await params;
  if (!(group in groups)) notFound();
  const [title, fields] = groups[group as keyof typeof groups];
  const { ok, err } = await searchParams;
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">{title}</h1>
      <Flash ok={ok} err={err} />
      <SettingsForm key={ok} action={saveSettings} csrf={csrf} group={group} fields={[...fields]} initial={await getSetting<Data>(group, {})} options={await editorOptions()} />
    </>
  );
}
