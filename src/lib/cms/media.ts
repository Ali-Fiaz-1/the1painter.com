import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { log, rows, run } from "./db";

export const UPLOADS = path.join(process.cwd(), ".data", "uploads");
const MAX = 10 * 1024 * 1024;

export type Media = { id: number; file: string; alt: string; decorative: number; width: number; height: number; bytes: number; version: number; at: number };

/** Decodes and re-encodes the picture, so only real images are ever stored. */
async function toWebp(upload: File) {
  if (!upload.size) throw new Error("Choose a picture first.");
  if (upload.size > MAX) throw new Error("Pictures must be 10 MB or smaller.");
  const input = Buffer.from(await upload.arrayBuffer());
  const meta = await sharp(input).metadata().catch(() => ({ format: undefined }));
  if (!["jpeg", "png", "webp", "gif", "avif"].includes(meta.format ?? "")) throw new Error("Only JPG, PNG, WebP, GIF or AVIF pictures.");
  const image = sharp(input).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true });
  return image.webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
}

async function write(id: number, version: number, name: string, upload: File) {
  const { data, info } = await toWebp(upload);
  await mkdir(UPLOADS, { recursive: true });
  const file = `${id}-${version}-${name}.webp`;
  await writeFile(path.join(UPLOADS, file), data);
  for (const w of [480, 960]) await writeFile(path.join(UPLOADS, file.replace(".webp", `-${w}.webp`)), await sharp(data).resize({ width: w, withoutEnlargement: true }).toBuffer());
  return { file, width: info.width, height: info.height, bytes: data.length };
}

const cleanName = (name: string) => path.parse(name).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "picture";

export async function addMedia(upload: File, alt: string, decorative: boolean) {
  if (!alt.trim() && !decorative) throw new Error("Describe the picture, or mark it decorative.");
  await toWebp(upload);
  const row = await run("INSERT INTO media (file, alt, decorative, width, height, bytes, at) VALUES ('', ?, ?, 0, 0, 0, ?)", [alt.trim().slice(0, 300), decorative ? 1 : 0, Date.now()]);
  const f = await write(row.insertId, 1, cleanName(upload.name), upload);
  await run("UPDATE media SET file = ?, width = ?, height = ?, bytes = ? WHERE id = ?", [f.file, f.width, f.height, f.bytes, row.insertId]);
  await log("uploaded", f.file);
}

export const mediaUrl = (m: Pick<Media, "file">) => `/uploads/${m.file}`;

/** New file under the same record; every place that used the old one is updated. */
export async function replaceMedia(id: number, upload: File) {
  const [m] = await rows<Media>("SELECT * FROM media WHERE id = ?", [id]);
  if (!m) return;
  const f = await write(id, m.version + 1, cleanName(upload.name), upload);
  await run("UPDATE media SET file = ?, width = ?, height = ?, bytes = ?, version = version + 1 WHERE id = ?", [f.file, f.width, f.height, f.bytes, id]);
  const from = mediaUrl(m);
  const to = mediaUrl(f);
  await run("UPDATE items SET data = REPLACE(data, ?, ?), draft = REPLACE(draft, ?, ?)", [from, to, from, to]);
  await run("UPDATE settings SET v = REPLACE(v, ?, ?)", [from, to]);
  await log("replaced picture", `${m.file} -> ${f.file}`);
}

export async function usage(m: Media) {
  const found = await rows<{ type: string; slug: string }>("SELECT type, slug FROM items WHERE deleted_at IS NULL AND (INSTR(data, ?) > 0 OR INSTR(COALESCE(draft, ''), ?) > 0)", [mediaUrl(m), mediaUrl(m)]);
  return found.map((r) => `${r.type}/${r.slug}`);
}

export async function deleteMedia(id: number) {
  const [m] = await rows<Media>("SELECT * FROM media WHERE id = ?", [id]);
  if (!m) return;
  if ((await usage(m)).length) throw new Error("That picture is still in use.");
  await run("DELETE FROM media WHERE id = ?", [id]);
  for (const s of [".webp", "-480.webp", "-960.webp"]) await rm(path.join(UPLOADS, m.file.replace(".webp", s)), { force: true });
  await log("deleted picture", m.file);
}

export const readUpload = (name: string) => (/^[a-z0-9-]+\.webp$/.test(name) ? readFile(path.join(UPLOADS, name)).catch(() => null) : Promise.resolve(null));
