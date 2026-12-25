import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";

export type Crumb = { label: string; href?: string };

// Banner height by level: main page, category page, single service.
const heights = { main: "min-h-[90svh]", category: "min-h-[85svh]", detail: "min-h-[80svh]" };

/**
 * Hero used at the top of every inner page. With a photo it is a single full-width
 * banner: slow push-in on the image and headline words rising one by one.
 */
export default function InnerHero({
  override, level = "detail", showCtas = true, ...props
}: {
  override?: Record<string, unknown> & { h1?: string; intro?: string; eyebrow?: string; banner?: string };
  crumbs: Crumb[]; eyebrow: string; title: string; intro: string; image?: string; alt?: string; level?: keyof typeof heights; showCtas?: boolean;
}) {
  const { crumbs, alt } = props;
  const title = override?.h1 || props.title;
  const intro = override?.intro || props.intro;
  const eyebrow = override?.eyebrow || props.eyebrow;
  const image = override?.banner || props.image;
  const media = Boolean(image);
  return (
    <section data-tone="ink" className={`relative flex overflow-hidden ${media ? `${heights[level]} items-end pb-10 pt-28 md:pb-14` : "pb-16 pt-40 md:pb-24 md:pt-48"}`}>
      {image && (
        <div className="absolute inset-0">
          <div className="hero-zoom absolute inset-0">
            <Image src={image} alt={alt ?? ""} fill priority sizes="100vw" quality={85} className="object-cover" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/5" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/50" />
        </div>
      )}

      <div className="relative mx-auto w-full max-w-[1500px] px-5 md:px-10">
        <nav aria-label="Breadcrumb" className="hero-up mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cream/70">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {c.href ? <Link href={c.href} className="transition-colors hover:text-magenta">{c.label}</Link> : <span className="text-cream">{c.label}</span>}
              {i < crumbs.length - 1 && <span aria-hidden>/</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow hero-up" style={{ animationDelay: "0.1s" }}>{eyebrow}</p>
        <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.5rem,min(6vw,10svh),5.6rem)] font-semibold leading-[1.0]" aria-label={title}>
          {title.split(" ").map((w, i) => (
            <span key={i} aria-hidden className="mr-[0.24em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span className="hero-word inline-block" style={{ animationDelay: `${0.18 + i * 0.09}s` }}>{w}</span>
            </span>
          ))}
        </h1>
        <span aria-hidden className="hero-stroke mt-4 block h-2 w-48 rounded-full bg-gradient-to-r from-magenta via-violet to-teal" />
        <p className="hero-up mt-5 max-w-xl text-base md:text-lg leading-relaxed text-cream/85" style={{ animationDelay: "0.55s" }}>{intro}</p>
        {showCtas && (
          <div className="hero-up mt-7 flex flex-wrap gap-4" style={{ animationDelay: "0.7s" }}>
            <Link href="/contact" className="btn btn-primary">Request a Free Estimate</Link>
            <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
          </div>
        )}
      </div>
    </section>
  );
}
