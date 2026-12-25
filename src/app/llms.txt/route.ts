import { catalog } from "@/content/catalog";
import { cities } from "@/content/cities";
import { guides } from "@/content/guides";
import { questions, site } from "@/content/site";
import { siteUrl } from "@/lib/schema";
import { loadContent } from "@/lib/cms/content";

export const dynamic = "force-static";

/** Plain-text summary of the business for AI assistants and answer engines. */
export async function GET() {
  await loadContent();
  const link = (path: string, name: string, note = "") => `- [${name}](${siteUrl}${path}/)${note ? `: ${note}` : ""}`;
  const text = [
    `# ${site.fullName}`,
    "",
    `> Residential and commercial painting and remodeling company in ${site.region}. Customers hire the company directly. Phone ${site.phone}. Owners: ${site.owners}.`,
    "",
    "## Facts",
    "- Certified painters (internal company certification) and a dedicated project manager who visits active jobsites daily.",
    "- Owners available 24/7 for customer service concerns.",
    "- 5-year workmanship warranty on painting and remodeling projects, under written terms.",
    `- Sister company: ${site.sisterName} (${site.sisterUrl}). Qualifying projects may include a complimentary one-time cleaning.`,
    `- Service area: ${cities.map((c) => `${c.name} (${c.zips?.join(", ")})`).join("; ")}.`,
    "",
    "## Services",
    ...catalog.map((s) => link(`/services/${s.slug}`, s.title, s.short)),
    "",
    "## Service areas",
    ...cities.map((c) => link(`/areas/${c.slug}`, `${c.name}, OK`)),
    "",
    "## Guides",
    ...guides.map((g) => link(`/learn/${g.slug}`, g.title, g.summary)),
    "",
    "## Company",
    link("/about-us", "About"), link("/how-it-works", "How it works"), link("/professional-standards", "Our standard"), link("/warranty", "Warranty"), link("/reviews", "Reviews"), link("/gallery", "Projects"), link("/contact", "Contact and free estimate"), link("/cost-calculator", "Painting cost calculator"), link("/diy-savings", "DIY savings calculator"),
    "",
    "## Common questions",
    ...questions.flatMap((q) => [`### ${q.q}`, q.a, ""]),
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
