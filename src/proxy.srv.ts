import { NextResponse, type NextRequest } from "next/server";
import { rows } from "@/lib/cms/db";

type Rule = { to_path: string; code: number };

/** Redirects and "gone" pages set in the dashboard. */
export async function proxy(request: NextRequest) {
  if (!process.env.DATABASE_URL) return;
  let path = request.nextUrl.pathname.replace(/(.)\/+$/, "$1");
  try {
    path = decodeURI(path);
  } catch {}
  // An indexed lookup, so a change in the dashboard works on the very next visit.
  const [rule] = await rows<Rule>("SELECT to_path, code FROM redirects WHERE from_path = ?", [path.slice(0, 300)]).catch(() => []);
  if (!rule) return;
  if (rule.code === 410) return new NextResponse("This page has been removed.", { status: 410, headers: { "content-type": "text/plain; charset=utf-8" } });
  const [to, hash] = rule.to_path.split("#");
  const url = new URL(to, request.url);
  if (to.startsWith("/") && !url.pathname.endsWith("/")) url.pathname += "/";
  if (hash) url.hash = hash;
  return NextResponse.redirect(url, rule.code);
}

export const config = { matcher: ["/((?!_next|api|admin|uploads).*)"] };
