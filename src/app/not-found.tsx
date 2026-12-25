import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import NotFoundBeacon from "@/components/cms/NotFoundBeacon";
import { loadContent } from "@/lib/cms/content";

export const metadata: Metadata = { title: "Page Not Found" };

const links = [
  { label: "All services", href: "/services" },
  { label: "Service areas", href: "/locations" },
  { label: "Cost calculator", href: "/cost-calculator" },
  { label: "Projects", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact us", href: "/contact" },
];

export default async function NotFound() {
  await loadContent();
  return (
    <section data-tone="ink" className="relative flex min-h-[80svh] items-center px-5 pb-20 pt-36 md:px-10">
      {process.env.NEXT_PUBLIC_CMS && <NotFoundBeacon />}
      <div className="mx-auto w-full max-w-[900px] text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="font-display mt-5 text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.02]">That page has been painted over.</h1>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-cream/80">The address may have changed with our new website. Try one of these, or call {site.phone}.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="block rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/15 hover:bg-cream hover:text-ink">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
