"use client";
import { useRef, useState } from "react";
import type { Data, Field } from "@/lib/cms/types";
import { input, label, quiet } from "./ui";

export type Options = { images: { url: string; alt: string }[]; pages: { id: number; title: string }[]; parents: { value: string; label: string }[] };

export const get = (data: Data, path: string): unknown => path.split(".").reduce<unknown>((o, k) => (o as Data | undefined)?.[k], data);

export function set(data: Data, path: string, value: unknown): Data {
  const [head, ...rest] = path.split(".");
  return { ...data, [head]: rest.length ? set((data[head] as Data) ?? {}, rest.join("."), value) : value };
}

function Markdown({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: Options }) {
  const box = useRef<HTMLTextAreaElement>(null);
  const wrap = (before: string, after: string, sample: string) => {
    const el = box.current!;
    const { selectionStart: a, selectionEnd: b } = el;
    onChange(value.slice(0, a) + before + (value.slice(a, b) || sample) + after + value.slice(b));
    el.focus();
  };
  // name, text before, text after, placeholder
  const tools = [
    ["Bold", "**", "**", "bold text"],
    ["Italic", "*", "*", "italic text"],
    ["Heading", "\n\n### ", "\n\n", "Heading"],
    ["List", "\n\n- ", "\n- second point\n\n", "first point"],
    ["Table", "\n\n| Item | Detail |\n|---|---|\n| ", " | value |\n\n", "name"],
    ["Quote", "\n\n> ", "\n\n", "quote"],
    ["Web link", "[", '](https://example.com "new nofollow")', "link text"],
  ];
  return (
    <div>
      <div className="mt-1 flex flex-wrap gap-2">
        {tools.map(([name, before, after, sample]) => <button key={name} type="button" onClick={() => wrap(before, after, sample)} className={`${quiet} !min-h-9 !px-3 !py-1`}>{name}</button>)}
        <select aria-label="Link to a page on this site" value="" className="rounded-lg border border-neutral-300 px-2 text-sm" onChange={(e) => wrap("[", `](page:${e.target.value})`, "link text")}>
          <option value="">Link to a page…</option>
          {options.pages.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
        </select>
      </div>
      <textarea ref={box} rows={8} value={value} onChange={(e) => onChange(e.target.value)} className={input} />
    </div>
  );
}

function One({ field, value, onChange, options }: { field: Field; value: unknown; onChange: (v: unknown) => void; options: Options }) {
  const text = typeof value === "string" || typeof value === "number" ? String(value) : "";
  const count = field.key === "seo.title" ? 60 : field.key === "seo.description" ? 160 : 0;
  const head = (
    <>
      {field.label}
      {count > 0 && <span className={`ml-2 font-normal ${text.length > count ? "text-red-600" : "text-neutral-500"}`}>{text.length}/{count}</span>}
    </>
  );
  const help = field.help && <span className="mt-1 block text-xs font-normal text-neutral-500">{field.help}</span>;

  if (field.kind === "check")
    return (
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-neutral-700">
        <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5" /> {field.label}
      </label>
    );
  if (field.kind === "list") {
    const rows = Array.isArray(value) ? (value as Data[]) : [];
    const move = (i: number, d: number) => {
      const next = [...rows];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      onChange(next);
    };
    return (
      <fieldset>
        <legend className={label}>{field.label}{help}</legend>
        {rows.map((row, i) => (
          <div key={i} className="mt-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3">
            <div className="grid gap-3">
              {field.of!.map((f) => <One key={f.key} field={f} value={row[f.key]} options={options} onChange={(v) => onChange(rows.map((r, n) => (n === i ? { ...r, [f.key]: v } : r)))} />)}
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className={`${quiet} disabled:opacity-40`}>Up</button>
              <button type="button" disabled={i === rows.length - 1} onClick={() => move(i, 1)} className={`${quiet} disabled:opacity-40`}>Down</button>
              <button type="button" onClick={() => onChange(rows.filter((_, n) => n !== i))} className={`${quiet} text-red-700`}>Remove</button>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => onChange([...rows, {}])} className={`${quiet} mt-3`}>Add</button>
      </fieldset>
    );
  }
  if (field.kind === "markdown")
    return <div><span className={label}>{field.label}</span><Markdown value={text} onChange={onChange} options={options} /></div>;

  return (
    <label className={label}>
      {head}
      {field.kind === "textarea" ? (
        <textarea rows={4} value={text} onChange={(e) => onChange(e.target.value)} className={input} />
      ) : field.kind === "lines" ? (
        <textarea rows={5} value={Array.isArray(value) ? value.join("\n") : ""} onChange={(e) => onChange(e.target.value.split("\n"))} className={input} />
      ) : field.kind === "select" ? (
        <select value={text} onChange={(e) => onChange(e.target.value)} className={input}>
          <option value="">None</option>
          {(field.options?.map((o) => ({ value: o, label: o })) ?? options.parents).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : (
        <input value={text} onChange={(e) => onChange(e.target.value)} list={field.kind === "image" ? "cms-images" : undefined} className={input} />
      )}
      {field.kind === "image" && (
        <>
          <span className="mt-1 block text-xs font-normal text-neutral-500">Pick an uploaded picture from the list, or keep the current address.</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {text && <img src={text} alt="" className="mt-2 h-24 rounded-lg object-cover" />}
        </>
      )}
      {help}
    </label>
  );
}

export function Fields({ fields, data, onChange, options }: { fields: Field[]; data: Data; onChange: (d: Data) => void; options: Options }) {
  return (
    <div className="grid gap-4">
      {fields.map((f) => <One key={f.key} field={f} value={get(data, f.key)} options={options} onChange={(v) => onChange(set(data, f.key, v))} />)}
    </div>
  );
}

export function useData(initial: Data) {
  const [data, setData] = useState(initial);
  return [data, setData] as const;
}

export const ImageList = ({ images }: { images: Options["images"] }) => (
  <datalist id="cms-images">{images.map((i) => <option key={i.url} value={i.url}>{i.alt}</option>)}</datalist>
);
