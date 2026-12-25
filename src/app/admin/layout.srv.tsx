import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Dashboard | The Number 1 Painter" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-neutral-100 text-base text-neutral-900">{children}</div>;
}
