export function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || !process.env.DATABASE_URL) return;
  const holder = globalThis as { __cmsCron?: string };
  holder.__cmsCron = crypto.randomUUID();
  const origin = process.env.CMS_ORIGIN || `http://127.0.0.1:${process.env.PORT || 3000}`;
  setInterval(() => {
    fetch(`${origin}/api/cron/`, { method: "POST", headers: { "x-cron": holder.__cmsCron! } }).catch(() => {});
  }, 30_000).unref();
}
