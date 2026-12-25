import type { Pool, ResultSetHeader } from "mysql2/promise";

/** The dashboard is on only when a database is configured; the static build has none. */
export const cmsOn = () => Boolean(process.env.DATABASE_URL) && process.env.STATIC_EXPORT !== "1";

const TABLES = [
  `CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY, type VARCHAR(20) NOT NULL, slug VARCHAR(190) NOT NULL, sort INT NOT NULL DEFAULT 0,
    status VARCHAR(10) NOT NULL DEFAULT 'draft', data LONGTEXT NOT NULL, draft LONGTEXT NULL, publish_at BIGINT NULL,
    deleted_at BIGINT NULL, version INT NOT NULL DEFAULT 1, updated_at BIGINT NOT NULL, UNIQUE KEY type_slug (type, slug))`,
  `CREATE TABLE IF NOT EXISTS revisions (id INT AUTO_INCREMENT PRIMARY KEY, item_id INT NOT NULL, data LONGTEXT NOT NULL, at BIGINT NOT NULL, KEY (item_id))`,
  `CREATE TABLE IF NOT EXISTS admins (id INT PRIMARY KEY, username VARCHAR(100) NOT NULL, password_hash VARCHAR(255) NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (token_hash CHAR(64) PRIMARY KEY, csrf CHAR(43) NOT NULL, last_seen BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS login_attempts (id INT AUTO_INCREMENT PRIMARY KEY, ip VARCHAR(64) NOT NULL, username VARCHAR(100) NOT NULL, ok TINYINT NOT NULL, at BIGINT NOT NULL, KEY (at))`,
  `CREATE TABLE IF NOT EXISTS settings (k VARCHAR(60) PRIMARY KEY, v LONGTEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS redirects (id INT AUTO_INCREMENT PRIMARY KEY, from_path VARCHAR(300) NOT NULL UNIQUE, to_path VARCHAR(500) NOT NULL, code INT NOT NULL DEFAULT 301)`,
  `CREATE TABLE IF NOT EXISTS not_found_log (path VARCHAR(300) PRIMARY KEY, hits INT NOT NULL, last_at BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS leads (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, phone VARCHAR(40) NOT NULL DEFAULT '', email VARCHAR(160) NOT NULL DEFAULT '',
    message TEXT NOT NULL, source VARCHAR(20) NOT NULL DEFAULT 'form', status VARCHAR(12) NOT NULL DEFAULT 'new', notes TEXT NOT NULL, at BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS media (id INT AUTO_INCREMENT PRIMARY KEY, file VARCHAR(190) NOT NULL, alt VARCHAR(300) NOT NULL DEFAULT '', decorative TINYINT NOT NULL DEFAULT 0,
    width INT NOT NULL, height INT NOT NULL, bytes INT NOT NULL, version INT NOT NULL DEFAULT 1, at BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS activity (id INT AUTO_INCREMENT PRIMARY KEY, at BIGINT NOT NULL, action VARCHAR(60) NOT NULL, detail VARCHAR(500) NOT NULL DEFAULT '')`,
];

// One pool per server process, kept on globalThis so every bundle shares it.
const holder = globalThis as unknown as { __cmsPool?: Promise<Pool> };

async function connect(): Promise<Pool> {
  const mysql = await import("mysql2/promise");
  const url = new URL(process.env.DATABASE_URL!);
  const database = url.pathname.slice(1);
  if (!/^\w+$/.test(database)) throw new Error("DATABASE_URL needs a plain database name");
  const base = { host: url.hostname, port: Number(url.port || 3306), user: decodeURIComponent(url.username), password: decodeURIComponent(url.password), charset: "utf8mb4" };
  const first = await mysql.createConnection(base);
  // Shared hosts create the database for you and refuse this; that is fine.
  await first.query(`CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4`).catch(() => {});
  await first.end();
  const pool = mysql.createPool({ ...base, database, connectionLimit: 5 });
  for (const sql of TABLES) await pool.query(sql);
  return pool;
}

export function db() {
  holder.__cmsPool ??= connect().catch((e) => {
    holder.__cmsPool = undefined;
    throw e;
  });
  return holder.__cmsPool;
}

type Param = string | number | null;

export async function rows<T>(sql: string, params: Param[] = []): Promise<T[]> {
  const [out] = await (await db()).execute(sql, params);
  return out as T[];
}

export async function run(sql: string, params: Param[] = []) {
  const [out] = await (await db()).execute(sql, params);
  return out as ResultSetHeader;
}

export const log = (action: string, detail = "") => run("INSERT INTO activity (at, action, detail) VALUES (?, ?, ?)", [Date.now(), action, detail.slice(0, 500)]);

export async function getSetting<T>(k: string, fallback: T): Promise<T> {
  const [row] = await rows<{ v: string }>("SELECT v FROM settings WHERE k = ?", [k]);
  return row ? (JSON.parse(row.v) as T) : fallback;
}

export const setSetting = (k: string, v: unknown) => run("INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)", [k, JSON.stringify(v)]);
