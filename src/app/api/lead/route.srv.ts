import { log, rows, run } from "@/lib/cms/db";
import { emailOwner } from "@/lib/cms/mail";
import { quoteFormOn } from "@/lib/cms/public";

export async function POST(request: Request) {
  if (!(await quoteFormOn())) return new Response("Not available.", { status: 404 });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return new Response("Not allowed.", { status: 403 });
  const form = await request.formData();
  const get = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  if (get("website", 10)) return new Response("ok"); // hidden field only bots fill
  const name = get("name", 120), phone = get("phone", 40), message = get("message", 3000);
  const email = get("email", 160).replace(/[\r\n]+/g, " ");
  if (email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return new Response("Please check the email address.", { status: 400 });
  if (!name || !phone || !message) return new Response("Please fill in your name, phone and what you need.", { status: 400 });
  // A ceiling for the whole site, so a script cannot fill the database.
  const [{ n }] = await rows<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE source = 'form' AND at > ?", [Date.now() - 3600_000]);
  if (n >= 30) return new Response("We are receiving many requests. Please call us instead.", { status: 429 });
  const details = [["Service", get("service", 120)], ["Town", get("town", 80)]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}\n`).join("") + message;
  await run("INSERT INTO leads (name, phone, email, message, source, notes, at) VALUES (?, ?, ?, ?, 'form', '', ?)", [name, phone, email, details, Date.now()]);
  await log("enquiry received", "from the website form");
  // The request is already saved, so a mail problem must not lose it or worry the visitor.
  await emailOwner({ name, phone, email, details }).catch((e) => log("enquiry email failed", String(e.message).slice(0, 200)));
  return new Response("ok");
}
