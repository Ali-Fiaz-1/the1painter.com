export default function Flash({ ok, err }: { ok?: string; err?: string }) {
  if (!ok && !err) return null;
  return <p role="status" className={`mb-4 rounded-lg p-3 text-sm font-semibold ${err ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>{err || ok}</p>;
}
