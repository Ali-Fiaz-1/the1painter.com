import Link from "next/link";
import Image from "next/image";
import { site, nav } from "@/content/site";
import { topLevel } from "@/content/catalog";
import { cities } from "@/content/cities";

export default function Footer() {
  return (
    <footer data-tone="ink" className="relative overflow-hidden bg-ink/95 text-cream">
      <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-24 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-6 inline-grid h-24 w-40 place-items-center rounded-xl bg-white p-2">
              <Image
                src="/img/header-logo.webp"
                alt={site.fullName}
                width={240}
                height={144}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="font-display max-w-md text-2xl leading-snug text-cream">{site.tagline}</p>
            <a href={site.phoneHref} className="mt-6 inline-block text-3xl font-bold text-teal">
              {site.phone}
            </a>
            <p className="mt-2 text-sm text-cream/60">{site.region}</p>
          </div>

          <FooterCol title="Services">
            {topLevel.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
          </FooterCol>

          <FooterCol title="Service areas">
            {cities.map((c) => (
              <Link key={c.slug} href={`/areas/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </FooterCol>

          <FooterCol title="Company">
            {nav
              .filter((n) => n.label !== "Services")
              .map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            <Link href="/how-it-works">How it works</Link>
            <Link href="/learn">Learning Center</Link>
            <Link href="/cost-calculator">Cost calculator</Link>
            <Link href="/warranty">Warranty</Link>
            <Link href="/maid-joyful">Maid Joyful cleaning</Link>
            <a href={site.gmbUrl} target="_blank" rel="noopener noreferrer">Google reviews &amp; map</a>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-cream/55">{site.disclaimer}</p>
          <div className="shrink-0 text-xs text-cream/55 md:text-right">
            <p className="font-bold uppercase tracking-[0.18em] text-cream/80">{site.footerStatement}</p>
            <p className="mt-2">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          </div>
        </div>
      </div>

    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow mb-6">{title}</h2>
      <div className="flex flex-col gap-3 text-sm text-cream/75 [&>a]:w-fit [&>a]:transition-colors [&>a:hover]:text-magenta">
        {children}
      </div>
    </div>
  );
}
