import { existsSync } from "node:fs";
import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { log, rows } from "./db";

const DIR = path.join(process.cwd(), ".data", "backups");

/** Everything except the password and sign-in records. Uploaded pictures are in .data/uploads. */
export async function backupJson() {
  const out: Record<string, unknown> = {};
  for (const t of ["items", "revisions", "settings", "redirects", "leads", "media"]) out[t] = await rows(`SELECT * FROM ${t}`);
  return JSON.stringify(out);
}

/** One file a day, the last 14 kept. */
export async function dailyBackup() {
  const file = path.join(DIR, `${new Date().toISOString().slice(0, 10)}.json`);
  if (existsSync(file)) return;
  await mkdir(DIR, { recursive: true });
  await writeFile(file, await backupJson());
  const old = (await readdir(DIR)).filter((f) => f.endsWith(".json")).sort().slice(0, -14);
  await Promise.all(old.map((f) => unlink(path.join(DIR, f))));
  await log("daily backup saved");
}
