import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cmsOn, log, rows, run } from "./db";

const COOKIE = "t1p_admin";
const IDLE = 60 * 60_000;
const WINDOW = 15 * 60_000;
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((ok, fail) => scrypt(password, salt, 64, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, key) => (e ? fail(e) : ok(key))));

async function verify(password: string, stored: string) {
  const [, salt, key] = stored.split("$");
  if (!salt || !key) return false;
  return timingSafeEqual(await derive(password, Buffer.from(salt, "base64")), Buffer.from(key, "base64"));
}
// Checked when no account matches, so a wrong name takes as long as a wrong password.
const DUMMY = `scrypt$${Buffer.alloc(16).toString("base64")}$${Buffer.alloc(64).toString("base64")}`;

const clientIp = async () => ((await headers()).get("x-forwarded-for")?.split(",").pop()?.trim() || "local").slice(0, 64);

/** Returns an error message, or starts a session and returns nothing. */
export async function signIn(username: string, password: string): Promise<string | undefined> {
  const ip = await clientIp();
  const name = username.trim().toLowerCase().slice(0, 100);
  const since = Date.now() - WINDOW;
  // The attempt is recorded before checking, so parallel guesses cannot slip past the limit.
  const attempt = await run("INSERT INTO login_attempts (ip, username, ok, at) VALUES (?, ?, 0, ?)", [ip, name, Date.now()]);
  const [{ n }] = await rows<{ n: number }>("SELECT COUNT(*) AS n FROM login_attempts WHERE ok = 0 AND at > ? AND (ip = ? OR username = ?)", [since, ip, name]);
  if (n > 5) {
    await log("sign-in blocked", ip);
    return "Too many tries. Wait 15 minutes and try again.";
  }
  const [admin] = await rows<{ username: string; password_hash: string }>("SELECT username, password_hash FROM admins WHERE id = 1");
  const good = (await verify(password.slice(0, 200), admin?.password_hash ?? DUMMY)) && admin?.username.toLowerCase() === name;
  if (!good) {
    await log("sign-in failed", ip);
    return "Wrong username or password.";
  }
  await run("UPDATE login_attempts SET ok = 1 WHERE id = ?", [attempt.insertId]);
  await run("DELETE FROM login_attempts WHERE at < ? OR (ok = 0 AND (ip = ? OR username = ?))", [since, ip, name]);
  await run("DELETE FROM sessions WHERE last_seen < ?", [Date.now() - IDLE]);
  const token = randomBytes(32).toString("base64url");
  await run("INSERT INTO sessions (token_hash, csrf, last_seen) VALUES (?, ?, ?)", [hashToken(token), randomBytes(32).toString("base64url"), Date.now()]);
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: true, sameSite: "strict", path: "/" });
  await log("signed in", ip);
}

export type Session = { token_hash: string; csrf: string };

export async function session(): Promise<Session | null> {
  if (!cmsOn()) return null;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [row] = await rows<Session & { last_seen: number }>("SELECT token_hash, csrf, last_seen FROM sessions WHERE token_hash = ?", [hashToken(token)]);
  if (!row || Date.now() - Number(row.last_seen) > IDLE) return null;
  await run("UPDATE sessions SET last_seen = ? WHERE token_hash = ?", [Date.now(), row.token_hash]);
  return row;
}

/** For pages: sends visitors without a session to the sign-in screen. */
export async function requireAdmin() {
  const s = await session();
  if (!s) redirect("/admin/login");
  return s;
}

/** For every form action: signed in, and the form carries this session's token. */
export async function requireForm(form: FormData) {
  const s = await requireAdmin();
  const sent = Buffer.from(String(form.get("csrf") ?? ""));
  const want = Buffer.from(s.csrf);
  if (sent.length !== want.length || !timingSafeEqual(sent, want)) throw new Error("This form is out of date. Reload the page and try again.");
  return s;
}

export async function signOut() {
  const s = await session();
  if (s) await run("DELETE FROM sessions WHERE token_hash = ?", [s.token_hash]);
  (await cookies()).delete(COOKIE);
}
