import { rows, run } from "@/lib/cms/db";

export async function POST(request: Request) {
  const path = (await request.text()).slice(0, 300);
  if (!/^\/[^\s?#]*$/.test(path)) return new Response(null, { status: 400 });
  const [{ n }] = await rows<{ n: number }>("SELECT COUNT(*) AS n FROM not_found_log");
  if (n < 2000) await run("INSERT INTO not_found_log (path, hits, last_at) VALUES (?, 1, ?) ON DUPLICATE KEY UPDATE hits = hits + 1, last_at = VALUES(last_at)", [path, Date.now()]);
  return new Response(null, { status: 204 });
}
