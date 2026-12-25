import type { Metadata } from "next";
import InnerHero from "@/components/inner/InnerHero";
import CtaBand from "@/components/inner/CtaBand";
import TrustMarquee from "@/components/home/TrustMarquee";
import GalleryGrid from "@/components/inner/GalleryGrid";
import { Cards, Head } from "@/components/inner/Parts";
import Extra from "@/components/cms/Extra";
import { loadContent } from "@/lib/cms/content";
import { pageHero, withSeo } from "@/lib/cms/seo";
import { galleryPhotos } from "@/content/gallery";
import ContentSync from "@/components/cms/ContentSync";

export async function generateMetadata(): Promise<Metadata> {
  await loadContent();
  return withSeo("page", "gallery", {
  title: "Painting & Remodeling Project Gallery",
  description: "Photos of exterior and interior painting, cabinets, drywall and ceiling work, carpentry and deck and fence staining.",
  alternates: { canonical: "/gallery" },
});
}

const ideas = [
  { title: "Note what you like", body: "Color, sheen, trim contrast or stain tone: point to a photo when you describe your project." },
  { title: "Think about light", body: "The same color reads differently indoors, outdoors and at different times of day. Ask for a sample area." },
  { title: "Plan the preparation", body: "The finish you see depends on repairs and priming underneath. Make sure they are in the scope." },
];

export default async function GalleryPage() {
  const hero = await pageHero("gallery");
  return (
    <>
      <InnerHero
        override={hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="Project gallery"
        title="See what a fresh finish can do."
        intro="Painting, ceiling, trim, deck and fence work. Choose a category and tap any photo to enlarge it."
        image="/services/exterior-painting-banner.jpg"
        alt="Two painters priming a red wooden building"
        level="main"
      />
      <TrustMarquee />
      <section data-tone="ink" className="section-light relative py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <Head eyebrow="Projects" title="Browse by category." />
          <ContentSync data={(await loadContent()) && { galleryPhotos }} />
          <GalleryGrid />
        </div>
      </section>
      <Cards eyebrow="Using the gallery" title="Turn ideas into a clear request." items={ideas} />
      <Extra type="page" slug="gallery" />
      <CtaBand />
    </>
  );
}
