// Choices offered inside the editors.
import { rows } from "./db";
import { mediaUrl, type Media } from "./media";
import { current, type ItemRow } from "./store";
import { kindOf } from "./types";

export async function editorOptions() {
  const media = await rows<Media>("SELECT * FROM media ORDER BY id DESC");
  const items = await rows<ItemRow>("SELECT * FROM items WHERE deleted_at IS NULL AND type IN ('page','info','service','area','guide') ORDER BY type, sort");
  return {
    images: media.map((m) => ({ url: mediaUrl(m), alt: m.alt })),
    pages: items.map((r) => ({ id: r.id, title: `${r.type}: ${current(r)[kindOf(r.type)!.title] || r.slug}` })),
    parents: items.filter((r) => r.type === "service" && current(r).group).map((r) => ({ value: r.slug, label: current(r).title })),
  };
}
