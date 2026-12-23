import Link from "next/link";
import ClipVideo from "@/components/inner/ClipVideo";

const tiles = [
  { clip: "colour-fan", title: "Choosing the colour", sub: "Interior painting", href: "/services/interior-painting", span: "md:col-span-2 md:row-span-2" },
  { clip: "carpenter-drill", title: "Carpentry", sub: "Trim, repair, built-ins", href: "/services/carpentry", span: "" },
  { clip: "deck-frame", title: "Deck building", sub: "New decks and repair", href: "/services/deck-building", span: "" },
  { clip: "brick", title: "Brick and masonry", sub: "Brick painting", href: "/services/brick-painting", span: "" },
  { clip: "sanding", title: "Preparation first", sub: "Sanding and staining", href: "/services/deck-fence-staining", span: "" },
  { clip: "house-framing", title: "General contracting", sub: "One point of coordination", href: "/services/general-contracting", span: "md:col-span-2" },
  { clip: "planning", title: "Planning your remodel", sub: "Kitchens and bathrooms", href: "/services/home-remodeling", span: "md:col-span-2" },
];

export default function CraftInMotion() {
  return (
    <section data-tone="ink" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <p data-reveal className="eyebrow">The work behind the finish</p>
        <h2 data-reveal className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02]">
          Painting, carpentry and remodeling, in motion.
        </h2>
        <div className="mt-12 grid auto-rows-[220px] gap-4 md:auto-rows-[200px] md:grid-cols-4">
          {tiles.map((t) => (
            <Link key={t.clip} href={t.href} data-reveal className={`group relative overflow-hidden rounded-3xl ring-1 ring-white/15 ${t.span}`}>
              <ClipVideo name={t.clip} label={t.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-display block text-2xl font-semibold">{t.title}</span>
                <span className="mt-1 block text-sm text-cream/75">{t.sub} &rarr;</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-xs text-cream/50">Stock footage shown as an example of the work. Real project footage will replace it.</p>
      </div>
    </section>
  );
}
