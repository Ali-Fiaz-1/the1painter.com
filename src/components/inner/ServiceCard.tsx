import Link from "next/link";
import Image from "next/image";
import type { Item } from "@/content/catalog";

export default function ServiceCard({ item, reveal = true }: { item: Item; reveal?: boolean }) {
  return (
    <Link
      href={`/services/${item.slug}`}
      data-reveal={reveal || undefined}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-30px_rgba(27,11,58,0.45)] transition-transform duration-500 hover:-translate-y-1"
    >
      <span className="relative block aspect-[16/10] overflow-hidden">
        <Image src={item.image} alt={item.alt} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="font-display text-2xl font-semibold text-ink">{item.title}</span>
        <span className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{item.short}</span>
        <span className="mt-4 text-sm font-bold text-purple transition-colors group-hover:text-magenta">Explore service &rarr;</span>
      </span>
    </Link>
  );
}
