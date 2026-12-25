import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain files into ./out for hosting without Node (staging).
const staticExport = process.env.STATIC_EXPORT === "1";
// The dashboard needs a server and a database. Its files end in .srv.ts(x), which
// the plain build does not see.
const cms = !staticExport && Boolean(process.env.DATABASE_URL);

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const } : {}),
  trailingSlash: true,
  pageExtensions: cms ? ["srv.tsx", "srv.ts", "tsx", "ts"] : ["tsx", "ts"],
  env: { NEXT_PUBLIC_CMS: cms ? "1" : "" },
  images: staticExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  experimental: { serverActions: { bodySizeLimit: "12mb" } },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
