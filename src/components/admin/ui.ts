export const input = "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900";
export const label = "block text-sm font-semibold text-neutral-700";
export const button = "min-h-11 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50";
export const quiet = "min-h-11 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-800";
export const card = "rounded-xl border border-neutral-200 bg-white p-4 md:p-6";
export const when = (ms: number) => new Date(Number(ms)).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
