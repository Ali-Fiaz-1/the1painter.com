import { dailyBackup } from "@/lib/cms/backup";
import { publishDue, refreshSite } from "@/lib/cms/store";

/** Called once a minute by the server itself to publish scheduled changes. */
export async function POST(request: Request) {
  const token = (globalThis as { __cmsCron?: string }).__cmsCron;
  if (!token || request.headers.get("x-cron") !== token) return new Response(null, { status: 404 });
  const n = await publishDue();
  if (n) refreshSite();
  await dailyBackup();
  return new Response(String(n));
}
