import { readUpload } from "@/lib/cms/media";

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const data = await readUpload((await params).file);
  if (!data) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(data), { headers: { "content-type": "image/webp", "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } });
}
