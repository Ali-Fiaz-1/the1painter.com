// Creates or replaces the single dashboard account. Also the way to reset a password.
//   node scripts/set-admin.mjs          writes to the database in .env.local
//   node scripts/set-admin.mjs --sql    prints SQL to paste into phpMyAdmin instead
import { randomBytes, scryptSync } from "node:crypto";
import { existsSync } from "node:fs";
import readline from "node:readline";

const sqlOnly = process.argv.includes("--sql");
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

let hidden = false;
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
rl._writeToOutput = (s) => { if (!hidden) process.stdout.write(s); };
const lines = rl[Symbol.asyncIterator]();
async function ask(question, secret = false) {
  process.stdout.write(question);
  hidden = secret;
  const { value = "" } = await lines.next();
  hidden = false;
  if (secret) process.stdout.write("\n");
  return value;
}

const username = (await ask("Username: ")).trim();
const password = await ask("Password (12 characters or more): ", true);
const again = await ask("Password again: ", true);
rl.close();
if (!username || username.length > 100) throw new Error("Enter a username.");
if (password.length < 12) throw new Error("Use at least 12 characters.");
if (password !== again) throw new Error("The passwords do not match.");

const salt = randomBytes(16);
const key = scryptSync(password, salt, 64, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
const hash = `scrypt$${salt.toString("base64")}$${key.toString("base64")}`;
const sql = "INSERT INTO admins (id, username, password_hash) VALUES (1, ?, ?) ON DUPLICATE KEY UPDATE username = VALUES(username), password_hash = VALUES(password_hash)";

if (sqlOnly) {
  const quote = (v) => `'${v.replace(/\\/g, "\\\\").replace(/'/g, "''")}'`;
  const values = [username, hash];
  console.log(`\n${sql.replace(/\?/g, () => quote(values.shift()))};\nDELETE FROM sessions;`);
} else {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set (put it in .env.local).");
  const { createConnection } = await import("mysql2/promise");
  const db = await createConnection(process.env.DATABASE_URL);
  await db.query("CREATE TABLE IF NOT EXISTS admins (id INT PRIMARY KEY, username VARCHAR(100) NOT NULL, password_hash VARCHAR(255) NOT NULL)");
  await db.execute(sql, [username, hash]);
  await db.query("DELETE FROM sessions").catch(() => {});
  await db.query("DELETE FROM login_attempts").catch(() => {});
  await db.end();
  console.log("Saved. Sign in at /admin.");
}
