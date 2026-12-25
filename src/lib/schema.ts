import { cities } from "@/content/cities";
import { topLevel } from "@/content/catalog";
import { site } from "@/content/site";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.the1painter.com";

/** Business and website entities, referenced by @id from page-level structured data. */
export const businessSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "HousePainter"],
      "@id": `${siteUrl}/#business`,
      name: site.fullName,
      alternateName: ["The #1 Painter & Remodeling", site.name],
      url: `${siteUrl}/`,
      telephone: `+1-${site.phone}`,
      slogan: site.tagline,
      description: "Locally owned residential and commercial painting and remodeling company in Greater Tulsa, with certified painters, daily quality checks and a 5-year workmanship warranty.",
      image: `${siteUrl}/img/approved-home-hero.jpg`,
      logo: `${siteUrl}/img/header-logo.webp`,
      founder: [{ "@type": "Person", name: "Joshua McGee" }, { "@type": "Person", name: "Misty McGee" }],
      areaServed: cities.map((c) => ({ "@type": "City", name: `${c.name}, OK` })),
      knowsAbout: topLevel.map((s) => s.title),
      sameAs: [site.gmbUrl],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: site.fullName, publisher: { "@id": `${siteUrl}/#business` }, inLanguage: "en-US" },
  ],
});
