// Plain types and the fields each kind of content has. Safe to import anywhere.

export type Seo = {
  title?: string; description?: string; canonical?: string; keyword?: string;
  noindex?: boolean; nofollow?: boolean; hideFromSitemap?: boolean;
  ogTitle?: string; ogDescription?: string; ogImage?: string; jsonLd?: string;
};

export type Section = { heading: string; body: string; image?: string; alt?: string; hidden?: boolean };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Data = Record<string, any> & { seo?: Seo; sections?: Section[] };

export type Field = {
  /** Dot path inside the item's data. */
  key: string;
  label: string;
  kind: "text" | "textarea" | "lines" | "list" | "check" | "select" | "image" | "markdown" | "number";
  of?: Field[];
  options?: string[];
  help?: string;
};

export type Kind = {
  type: string;
  label: string;
  one: string;
  /** Field used as the row title in lists. */
  title: string;
  fields: Field[];
  /** Public address of an item, if it has its own page. */
  url?: (slug: string) => string;
  /** New items may be created and removed. */
  create?: boolean;
};

const f = (key: string, label: string, kind: Field["kind"] = "text", extra: Partial<Field> = {}): Field => ({ key, label, kind, ...extra });
const points = (key: string, label: string) => f(key, label, "list", { of: [f("title", "Title"), f("body", "Text", "textarea")] });
const faqs = (key: string, label: string) => f(key, label, "list", { of: [f("q", "Question"), f("a", "Answer", "textarea")] });

export const KINDS: Kind[] = [
  {
    type: "page", label: "Pages", one: "page", title: "name", url: (s) => (s === "home" ? "/" : `/${s}`),
    fields: [
      f("name", "Name in the dashboard"),
      f("h1", "Main heading (H1)", "text", { help: "Leave empty to keep the built-in heading." }),
      f("intro", "Intro under the heading", "textarea", { help: "Leave empty to keep the built-in text." }),
      f("eyebrow", "Small line above the heading"),
      f("banner", "Banner photo", "image"),
    ],
  },
  {
    type: "info", label: "Extra pages", one: "page", title: "title", create: true, url: (s) => `/${s}`,
    fields: [
      f("title", "Page title (H1)"),
      f("intro", "Intro under the heading", "textarea"),
      f("eyebrow", "Small line above the heading"),
      f("banner", "Banner photo", "image"),
    ],
  },
  {
    type: "service", label: "Services", one: "service", title: "title", create: true, url: (s) => `/services/${s}`,
    fields: [
      f("title", "Service name (H1)"),
      f("banner", "Banner photo", "image", { help: "Leave empty to keep the built-in one." }),
      f("parent", "Group this belongs to", "select"),
      f("group", "This is a group page", "check"),
      f("short", "Short description (cards and menus)", "textarea"),
      f("intro", "Banner intro", "textarea"),
      f("image", "Card image", "image"),
      f("alt", "Image description (alt)"),
      f("include", "What is included (one per line)", "lines"),
      f("design", "Finished result paragraph", "textarea"),
      f("content.overview", "Overview paragraphs (one per line)", "lines"),
      f("content.signs", "Signs it is time (one per line)", "lines"),
      points("content.process", "Process steps"),
      points("content.factors", "What affects the result"),
      points("detail.why", "Why it matters"),
      points("detail.options", "Common options"),
      faqs("content.faqs", "FAQs (main)"),
      faqs("detail.faqs", "FAQs (more)"),
    ],
  },
  {
    type: "area", label: "Areas", one: "area", title: "name", create: true, url: (s) => `/areas/${s}`,
    fields: [
      f("name", "Town name"),
      f("banner", "Banner photo", "image", { help: "Leave empty to keep the built-in one." }),
      f("blurb", "About this town", "textarea"),
      f("zips", "Main ZIP codes (one per line)", "lines"),
      f("moreZips", "More ZIP codes (one per line)", "lines"),
      f("areas", "Neighborhoods (one per line)", "lines"),
    ],
  },
  {
    type: "guide", label: "Guides", one: "guide", title: "title", create: true, url: (s) => `/learn/${s}`,
    fields: [
      f("title", "Title (H1)"),
      f("banner", "Banner photo", "image", { help: "Leave empty to keep the built-in one." }),
      f("summary", "Summary", "textarea"),
      f("services", "Related service slugs (one per line)", "lines"),
      f("items", "Questions", "list", { of: [f("q", "Question"), f("a", "Answer (one paragraph per line)", "lines")] }),
    ],
  },
  {
    type: "project", label: "Projects", one: "project photo", title: "label", create: true,
    fields: [
      f("src", "Photo", "image"),
      f("label", "Caption (also the image description)"),
      f("cat", "Category", "select", { options: ["Exterior", "Interior", "Carpentry", "Deck & fence"] }),
    ],
  },
  {
    type: "review", label: "Reviews", one: "review", title: "name", create: true,
    fields: [
      f("name", "Customer name"),
      f("topic", "Topic", "select", { options: ["Exterior", "Interior", "Brick & limewash", "Kitchen & cabinets", "Repairs & carpentry", "Service"] }),
      f("text", "Review, exactly as the customer wrote it", "textarea"),
      f("featured", "Show on the home page", "check"),
      f("permission", "Real customer review, permission to show it", "check"),
    ],
  },
  { type: "faq", label: "FAQs", one: "question", title: "q", create: true, fields: [f("q", "Question"), f("a", "Answer", "textarea")] },
  {
    type: "video", label: "Videos", one: "video", title: "title", create: true,
    fields: [f("title", "Title"), f("body", "Text", "textarea"), f("src", "Video file name in /videos (without .mp4)"), f("poster", "Poster image", "image")],
  },
];

export const BUSINESS: Field[] = [
  f("site.name", "Business name"),
  f("site.fullName", "Full business name"),
  f("site.tagline", "Tagline"),
  f("site.phone", "Phone (as shown)"),
  f("site.phoneHref", "Phone link", "text", { help: "Format: tel:+19185551234" }),
  f("site.region", "Service region"),
  f("site.owners", "Owners"),
  f("site.bookingUrl", "Online booking link"),
  f("site.gmbUrl", "Google Business Profile link"),
  f("site.mapEmbedUrl", "Google map embed link"),
  f("site.sisterName", "Sister company"),
  f("site.sisterUrl", "Sister company website"),
  f("site.disclaimer", "Footer statement", "textarea"),
  f("site.footerStatement", "Footer line"),
  f("trustChips", "Home banner badges (one per line)", "lines"),
  f("trustStrip", "Scrolling strip words (one per line)", "lines"),
  f("standardChecklist", "Our standard checklist (one per line)", "lines"),
  points("steps", "How it works steps"),
];

export const HOME: Field[] = [
  f("services", "Services shown on the home page", "list", {
    of: [f("title", "Name"), f("slug", "Service address (slug)"), f("short", "Short text", "textarea"), f("description", "Longer text", "textarea"), f("image", "Photo", "image"), f("alt", "Image description (alt)")],
  }),
  f("homeProjects", "Sideways photo strip", "list", { of: [f("src", "Photo", "image"), f("label", "Caption")] }),
];

export const MENU: Field[] = [f("nav", "Main menu and footer links", "list", { of: [f("label", "Label"), f("href", "Address, e.g. /about-us")] })];

export const SEO_FIELDS: Field[] = [
  f("seo.title", "SEO title", "text", { help: "Up to 60 characters. Empty keeps the built-in title." }),
  f("seo.description", "Meta description", "textarea", { help: "110 to 160 characters. Empty keeps the built-in one." }),
  f("seo.keyword", "Focus keyword"),
  f("seo.canonical", "Canonical address (advanced)"),
  f("seo.noindex", "Hide from Google (noindex)", "check"),
  f("seo.nofollow", "Do not follow links (nofollow)", "check"),
  f("seo.hideFromSitemap", "Leave out of the sitemap", "check"),
];
export const SOCIAL_FIELDS: Field[] = [f("seo.ogTitle", "Social title"), f("seo.ogDescription", "Social description", "textarea"), f("seo.ogImage", "Social image", "image")];
export const ADVANCED_FIELDS: Field[] = [f("seo.jsonLd", "Extra structured data (JSON-LD)", "textarea", { help: "Must be valid JSON." })];
export const SECTION_FIELDS: Field[] = [
  f("sections", "Extra sections (shown above the closing call to action)", "list", {
    of: [f("heading", "Heading"), f("body", "Text", "markdown"), f("image", "Image", "image"), f("alt", "Image description (alt)"), f("hidden", "Hide this section", "check")],
  }),
];

export const PAGES: [slug: string, name: string][] = [
  ["home", "Home"], ["services", "Services"], ["locations", "Service areas"], ["about-us", "About"], ["contact", "Contact"],
  ["reviews", "Reviews"], ["gallery", "Projects"], ["learn", "Learning center"], ["professional-standards", "Our standard"],
  ["how-it-works", "How it works"], ["warranty", "Warranty"], ["maid-joyful", "Maid Joyful"], ["cost-calculator", "Cost calculator"], ["diy-savings", "DIY savings"],
];

/** Addresses already used by the site, so a new page cannot take them. */
export const RESERVED = [...PAGES.map(([slug]) => slug), "admin", "api", "uploads", "areas", "services", "learn", "projects", "media", "videos", "brand"];

export const kindOf = (type: string) => KINDS.find((k) => k.type === type);
