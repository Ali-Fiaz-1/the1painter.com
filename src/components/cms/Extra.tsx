import Image from "next/image";
import { itemData } from "@/lib/cms/content";
import { cmsOn, rows } from "@/lib/cms/db";
import { markdown } from "@/lib/cms/markdown";
import { kindOf } from "@/lib/cms/types";

/** "type:id" from the page picker to the page's current address. */
async function pageLinks() {
  const found = await rows<{ id: number; type: string; slug: string }>("SELECT id, type, slug FROM items WHERE deleted_at IS NULL AND type IN ('page','info','service','area','guide')");
  return Object.fromEntries(found.map((r) => [String(r.id), kindOf(r.type)!.url!(r.slug)]));
}

/** Sections and structured data added in the dashboard. Renders nothing until then. */
export default async function Extra({ type, slug }: { type: string; slug: string }) {
  if (!cmsOn()) return null;
  const { sections = [], seo } = await itemData(type, slug);
  const shown = sections.filter((s) => !s.hidden && (s.heading || s.body));
  const links = shown.length ? await pageLinks() : {};
  let jsonLd = "";
  try {
    if (seo?.jsonLd) jsonLd = JSON.stringify(JSON.parse(seo.jsonLd)).replace(/</g, "\\u003c");
  } catch {}
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
      {shown.map((s, i) => (
        <section key={i} data-tone="ink" className="section-light relative py-16 md:py-24">
          <div className={`mx-auto grid max-w-[1300px] items-center gap-10 px-5 md:px-10 ${s.image ? "lg:grid-cols-2" : ""}`}>
            <div className="min-w-0">
              {s.heading && <h2 className="font-display text-3xl font-semibold text-ink md:text-5xl">{s.heading}</h2>}
              <div className="cms-prose mt-6 text-lg leading-relaxed text-ink/75" dangerouslySetInnerHTML={{ __html: markdown(s.body ?? "", links) }} />
            </div>
            {s.image && (
              <div className="relative aspect-[6/5] overflow-hidden rounded-3xl">
                <Image src={s.image} alt={s.alt ?? ""} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
