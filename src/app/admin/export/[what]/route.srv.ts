import { session } from "@/lib/cms/auth";
import { backupJson } from "@/lib/cms/backup";
import { log, rows } from "@/lib/cms/db";

const file = (body: string, name: string, type: string) =>
  new Response(body, { headers: { "content-type": `${type}; charset=utf-8`, "content-disposition": `attachment; filename="${name}"`, "cache-control": "no-store" } });

// A leading = + - @ would be run as a formula by a spreadsheet.
const cell = (v: unknown) => `"${String(v ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;

export async function GET(_: Request, { params }: { params: Promise<{ what: string }> }) {
  if (!(await session())) return new Response("Sign in first.", { status: 401 });
  const { what } = await params;
  const day = new Date().toISOString().slice(0, 10);
  if (what === "enquiries") {
    const all = await rows<Record<string, unknown>>("SELECT * FROM leads ORDER BY id");
    const keys = ["at", "name", "phone", "email", "message", "source", "status", "notes"];
    return file([keys.join(","), ...all.map((r) => keys.map((k) => cell(k === "at" ? new Date(Number(r[k])).toISOString() : r[k])).join(","))].join("\r\n"), `enquiries-${day}.csv`, "text/csv");
  }
  if (what === "backup") {
    await log("backup downloaded");
    return file(await backupJson(), `the1painter-backup-${day}.json`, "application/json");
  }
  return new Response(null, { status: 404 });
}
