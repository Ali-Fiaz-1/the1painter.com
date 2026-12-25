import { log, rows, run } from "@/lib/cms/db";
import { quoteFormOn } from "@/lib/cms/public";

export async function POST(request: Request) {
  if (!(await quoteFormOn())) return new Response("Not available.", { status: 404 });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return new Response("Not allowed.", { status: 403 });
  const form = await request.formData();
  const get = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  if (get("website", 10)) return new Response("ok"); // hidden field only bots fill
  const name = get("name", 120), phone = get("phone", 40), message = get("message", 3000);
  if (!name || !phone || !message) return new Response("Please fill in your name, phone and what you need.", { status: 400 });
  // A ceiling for the whole site, so a script cannot fill the database.
  const [{ n }] = await rows<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE source = 'form' AND at > ?", [Date.now() - 3600_000]);
  if (n >= 30) return new Response("We are receiving many requests. Please call us instead.", { status: 429 });
  await run("INSERT INTO leads (name, phone, email, message, source, notes, at) VALUES (?, ?, ?, ?, 'form', '', ?)", [name, phone, get("email", 160), message, Date.now()]);
  await log("enquiry received", "from the website form");
  return new Response("ok");
}
