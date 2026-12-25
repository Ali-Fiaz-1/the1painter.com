"use client";
import { useState } from "react";
import type { Data, Field } from "@/lib/cms/types";
import { Fields, ImageList, type Options } from "./Fields";
import { button, card } from "./ui";

export default function SettingsForm({ action, csrf, group, fields, initial, options }: {
  action: (form: FormData) => Promise<void>; csrf: string; group: string; fields: Field[]; initial: Data; options: Options;
}) {
  const [data, setData] = useState(initial);
  return (
    <form action={action} className={`${card} grid gap-4`}>
      <input type="hidden" name="csrf" value={csrf} />
      <input type="hidden" name="group" value={group} />
      <input type="hidden" name="data" value={JSON.stringify(data)} />
      <ImageList images={options.images} />
      <Fields fields={fields} data={data} onChange={setData} options={options} />
      <button className={`${button} justify-self-start`}>Save and publish</button>
    </form>
  );
}
