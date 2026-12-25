"use client";
import { useActionState, useEffect, useState } from "react";
import { ADVANCED_FIELDS, SECTION_FIELDS, SEO_FIELDS, SOCIAL_FIELDS, type Data, type Field } from "@/lib/cms/types";
import { Fields, ImageList, type Options } from "./Fields";
import { button, card, input, label, quiet } from "./ui";

export type Result = { error?: string; ok?: string; version?: number };
type Action = (prev: Result, form: FormData) => Promise<Result>;

export default function Editor({ action, csrf, id, version, fields, initial, options, slug, url, pageLike, published }: {
  action: Action; csrf: string; id: number; version: number; fields: Field[]; initial: Data; options: Options;
  slug: string; url?: string; pageLike: boolean; published: boolean;
}) {
  const [data, setData] = useState(initial);
  const [tab, setTab] = useState("Content");
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [result, submit, busy] = useActionState(action, { version } as Result);
  const json = JSON.stringify(data);
  const dirty = json !== saved;

  const [seen, setSeen] = useState(result);
  const [sent, setSent] = useState(saved);
  if (seen !== result) {
    setSeen(result);
    if (result.ok) setSaved(sent);
  }
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const tabs = pageLike ? ["Content", "Address", "SEO", "Social", "Advanced"] : ["Content"];
  const title = data.seo?.title || data.content?.seoTitle || data.title || data.name || "";
  const description = data.seo?.description || data.content?.description || data.summary || data.blurb || "";
  return (
    <form action={submit} onSubmit={() => setSent(json)} className="grid gap-4">
      <input type="hidden" name="csrf" value={csrf} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="version" value={result.version ?? version} />
      <input type="hidden" name="data" value={json} />
      <ImageList images={options.images} />

      {pageLike && (
        <div role="tablist" className="flex flex-wrap gap-2">
          {tabs.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={tab === t ? button : quiet}>{t}</button>)}
        </div>
      )}
      <div className={card}>
        {tab === "Content" && <Fields fields={pageLike ? [...fields, ...SECTION_FIELDS] : fields} data={data} onChange={setData} options={options} />}
        {/* Kept mounted so its value is always sent. */}
        <div hidden={tab !== "Address"}>
          {url && (
            <label className={label}>
              Address (last part of the URL)
              <input name="slug" defaultValue={slug} className={input} />
              <span className="mt-1 block text-xs font-normal text-neutral-500">Now {url}. Changing it redirects the old address automatically.</span>
            </label>
          )}
        </div>
        {tab === "SEO" && (
          <div className="grid gap-5">
            <Fields fields={SEO_FIELDS} data={data} onChange={setData} options={options} />
            <div className="rounded-lg border border-neutral-200 p-4">
              <p className="text-xs font-semibold text-neutral-500">Google preview</p>
              <p className="mt-1 truncate text-lg text-blue-800">{title || "(built-in title)"}</p>
              <p className="text-xs text-green-800">www.the1painter.com{url}</p>
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{description || "(built-in description)"}</p>
              {data.seo?.keyword && (
                <ul className="mt-3 text-xs">
                  {([["Title", title], ["Description", description], ["Address", slug.replace(/-/g, " ")]] as const).map(([k, v]) => (
                    <li key={k}>{k}: {v.toLowerCase().includes(String(data.seo!.keyword).toLowerCase()) ? "has the keyword" : "missing the keyword"}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
        {tab === "Social" && <Fields fields={SOCIAL_FIELDS} data={data} onChange={setData} options={options} />}
        {tab === "Advanced" && <Fields fields={ADVANCED_FIELDS} data={data} onChange={setData} options={options} />}
      </div>

      <div className="sticky bottom-0 flex flex-wrap items-center gap-2 border-t border-neutral-200 bg-neutral-100 py-3">
        <button name="intent" value="publish" disabled={busy} className={button}>Publish</button>
        <button name="intent" value="draft" disabled={busy} className={quiet}>Save draft</button>
        <label className="flex items-center gap-2 text-sm">
          or publish at <input type="datetime-local" name="when" className="rounded-lg border border-neutral-300 p-2" />
          <button name="intent" value="schedule" disabled={busy} className={quiet}>Schedule</button>
        </label>
        <input type="hidden" name="offset" value={typeof window === "undefined" ? 0 : new Date().getTimezoneOffset()} suppressHydrationWarning />
        {published && <button name="intent" value="unpublish" disabled={busy} className={quiet}>Unpublish</button>}
        <p role="status" className={`text-sm font-semibold ${result.error ? "text-red-700" : "text-green-700"}`}>{result.error ?? (dirty ? "Unsaved changes" : result.ok)}</p>
      </div>
    </form>
  );
}
