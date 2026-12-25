"use client";
import { usePathname } from "next/navigation";

/** Hides the public site furniture (header, footer, effects) inside the dashboard. */
export default function SiteOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : <>{children}</>;
}
