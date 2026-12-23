// Full service catalogue. Structure follows the client's own list; wording comes from
// the old site (the1painter.com). Do not add claims that are not on the old site.

export type Item = {
  slug: string;
  title: string;
  /** Slug of the parent group, if this is a child service. */
  parent?: string;
  /** True when this page is mainly a list of its child services. */
  group?: boolean;
  short: string;
  intro: string;
  include: string[];
  /** Optional "designed around the finished result" paragraph. */
  design?: string;
  image: string;
  alt: string;
};

export const catalog: Item[] = [
  // ---- Residential painting ----
  {
    slug: "residential-painting",
    title: "Residential Painting",
    group: true,
    short: "Interior, exterior, commercial, cabinet and brick painting with surface-specific preparation.",
    intro: "Professional painting for Greater Tulsa homes, with surface-specific preparation and a careful final walkthrough.",
    include: [],
    image: "/services/residential-painting.jpg",
    alt: "Painter on a ladder painting house siding",
  },
  {
    slug: "interior-painting",
    parent: "residential-painting",
    title: "Interior Painting",
    short: "Walls, ceilings, trim, doors and full-home repaints with surface-specific preparation.",
    intro: "Professional interior painting in Greater Tulsa for walls, ceilings, trim, doors and detailed finish work.",
    include: [
      "Walls and ceilings",
      "Trim, doors and millwork",
      "Drywall repair and patch preparation",
      "Primer and finish-coat systems",
      "Occupied-home protection and cleanup",
    ],
    design:
      "Interior painting is more than choosing a color. Surface condition, previous coatings, sheen, repairs, lighting and how the room is used all influence the right preparation and finish system.",
    image: "/services/interior-painting.jpg",
    alt: "Painting an interior wall with a roller",
  },
  {
    slug: "exterior-painting",
    parent: "residential-painting",
    title: "Exterior Painting",
    short: "Siding, brick, trim and exterior surfaces protected from Oklahoma sun, storms and temperature changes.",
    intro: "Professional exterior house painting in Greater Tulsa with surface-specific preparation and weather-aware coating systems.",
    include: [
      "Siding and exterior walls",
      "Trim, doors and architectural details",
      "Scraping, sanding and repair preparation",
      "Priming and exterior finish systems",
      "Weather-aware scheduling and protection",
    ],
    design:
      "Oklahoma exteriors deal with sun, wind, moisture and temperature swings. Exterior painting should begin with the condition of the substrate and the exposure, not simply a color selection.",
    image: "/services/exterior-painting.jpg",
    alt: "Painter on a ladder painting a white house",
  },
  {
    slug: "commercial-painting",
    parent: "residential-painting",
    title: "Commercial Painting",
    short: "Painting for offices, retail spaces and other business properties, planned around your operations.",
    intro: "Professional painting for businesses that want clear scheduling and daily oversight.",
    include: [
      "Interior walls, ceilings, trim and doors",
      "Exterior siding, masonry and trim, where suitable",
      "Drywall patching and surface preparation",
      "Property protection and coordination with your business operations",
    ],
    design:
      "We serve offices, retail spaces and other commercial properties in the Greater Tulsa area. Existing surfaces and finishes, accessibility, occupancy, repair requirements and coating performance are evaluated before a written estimate is prepared.",
    image: "/services/commercial-painting.jpg",
    alt: "Painter rolling a large commercial wall",
  },
  {
    slug: "cabinet-painting",
    parent: "residential-painting",
    title: "Cabinet Painting & Refinishing",
    short: "Cabinet cleaning, sanding, adhesion primers and durable, smooth finishes for kitchens and bathrooms.",
    intro: "Professional cabinet painting and refinishing in Greater Tulsa with detailed cleaning, preparation and durable finish systems.",
    include: [
      "Kitchen cabinet painting",
      "Bathroom vanity refinishing",
      "Cleaning and deglossing",
      "Adhesion-focused preparation",
      "Durable cabinet finish systems",
    ],
    design:
      "Cabinet finishes are touched and cleaned constantly. A professional cabinet system needs to consider contamination, existing finish, adhesion, cure and the durability expected from a high-contact surface.",
    image: "/services/cabinet-painting.jpg",
    alt: "Kitchen with painted green cabinets",
  },
  {
    slug: "brick-painting",
    parent: "residential-painting",
    title: "Brick Painting",
    short: "Evaluate brick condition and moisture before selecting a compatible masonry coating.",
    intro: "Brick painting in Greater Tulsa that starts with the condition of the brick and its moisture, before a compatible masonry coating is chosen.",
    include: [
      "Brick condition and moisture evaluation",
      "Compatible masonry coating selection",
      "Cleaning and surface preparation",
      "Limewash option: a mineral-style masonry finish selected for the existing brick and desired appearance",
    ],
    image: "/services/brick-painting.jpg",
    alt: "White painted brick entry with a blue door",
  },

  // ---- Home remodeling ----
  {
    slug: "home-remodeling",
    title: "Home Remodeling",
    group: true,
    short: "Room updates, home improvements, repairs and coordinated multi-trade renovation.",
    intro: "Room updates, home improvements, repairs and coordinated multi-trade renovation for Greater Tulsa homes.",
    include: [],
    image: "/services/home-remodeling.jpg",
    alt: "Tradespeople working inside a home renovation",
  },
  {
    slug: "bathroom-remodeling",
    parent: "home-remodeling",
    title: "Bathroom Remodeling",
    short: "Shower conversions, vanities, wall finishes, trim and coordinated bathroom updates.",
    intro: "Bathroom remodeling in Greater Tulsa with shower conversions, vanity updates, carpentry, wall finishes and coordinated project scopes.",
    include: [
      "Shower conversions and surround updates",
      "Vanity, trim and finish carpentry",
      "Drywall and wall-surface repair",
      "Painting and moisture-appropriate coatings",
      "Coordinated multi-trade improvements",
    ],
    design:
      "A bathroom is a small room with a lot of systems competing for space. Good remodeling starts by understanding how the room is used, where moisture travels, what must remain accessible, and which finishes need to tolerate repeated cleaning and humidity.",
    image: "/photos/bathroom-remodeling.jpg",
    alt: "Bathroom remodeling",
  },
  {
    slug: "kitchen-remodeling",
    parent: "home-remodeling",
    title: "Kitchen Remodeling",
    short: "Cabinet updates, finish carpentry, drywall, painting and coordinated kitchen improvements.",
    intro: "Kitchen remodeling in Greater Tulsa including cabinets, painting, carpentry, wall changes and coordinated finish work.",
    include: [
      "Cabinet painting and refinishing",
      "Trim and finish carpentry",
      "Wall changes and drywall repair",
      "Painting and finish coordination",
      "General kitchen updates",
    ],
    design:
      "A kitchen remodel should be planned around movement, storage, cleanability, lighting and the relationship between cabinets, walls, trim and adjoining rooms, not just a collection of new finishes.",
    image: "/photos/kitchen-remodeling.jpg",
    alt: "Kitchen remodeling and cabinet updates",
  },

  // ---- Carpentry ----
  {
    slug: "carpentry",
    title: "Carpentry",
    group: true,
    short: "Trim, damaged wood, built-ins, finish carpentry, decks and wood staining.",
    intro: "Residential carpentry in Greater Tulsa for trim, wood repair, built-ins, decks, remodeling support and finish work.",
    include: [],
    design:
      "Carpentry and painting often meet at the same finish line. Coordinating wood repair, trim and coatings helps the completed project look intentional instead of patched together.",
    image: "/services/carpentry.jpg",
    alt: "Carpenter framing with a hammer",
  },
  {
    slug: "deck-building",
    parent: "carpentry",
    title: "Deck Building & Repair",
    short: "New decks, deck repairs, railings, stairs and protective wood finishes.",
    intro: "Deck building, deck repair, carpentry, staining and protective finishing in Greater Tulsa.",
    include: [
      "New deck construction",
      "Deck repair and board replacement",
      "Railings and finish carpentry",
      "Deck staining and sealing",
      "Surface assessment and maintenance planning",
    ],
    design:
      "A deck lives outside every day. Design, wood condition, drainage, fasteners, sun exposure and finish choice all affect how it performs. The structure and the protective finish are treated as parts of the same outdoor system.",
    image: "/photos/deck-building.jpg",
    alt: "Deck building and finishing",
  },
  {
    slug: "wood-repair",
    parent: "carpentry",
    title: "Wood Repair",
    short: "Trim, damaged wood, built-ins, finish carpentry and project repairs.",
    intro: "Wood repair and finish carpentry in Greater Tulsa for trim, damaged wood, built-ins and project repairs.",
    include: [
      "Wood repair and replacement",
      "Trim and finish carpentry",
      "Built-ins and detail work",
      "Paint-ready finish preparation",
    ],
    image: "/photos/wood-repair.jpg",
    alt: "Carpenter working on a wood trim piece",
  },
  {
    slug: "deck-fence-staining",
    parent: "carpentry",
    title: "Deck & Fence Staining",
    short: "Wood cleaning, preparation and protective stain for decks and fences.",
    intro: "Deck and fence staining in Greater Tulsa: wood cleaning, preparation and a protective stain selected for exposure and the existing finish.",
    include: [
      "Deck staining and sealing",
      "Wood fence preparation and stain to help protect against weather exposure",
      "Wood cleaning and preparation",
      "Protective stain selected for exposure and existing finish",
    ],
    image: "/services/deck-fence-staining.jpg",
    alt: "Brushing a protective coating onto a fence",
  },

  // ---- General contracting (drywall and ceiling work sit under it) ----
  {
    slug: "general-contracting",
    title: "General Contracting",
    short: "A defined scope and a single point of coordination for qualifying construction and remodeling projects.",
    intro: "Residential general contracting in Greater Tulsa for qualifying painting, remodeling, carpentry and multi-trade improvement projects.",
    include: [
      "Project scope development",
      "Trade coordination",
      "Carpentry and repairs",
      "Painting and finish systems",
      "Final quality walkthrough",
    ],
    design:
      "Home improvement gets frustrating when responsibility disappears between trades. For qualifying projects, a general contracting service creates a clearer point of coordination from scope through finish.",
    image: "/services/general-contracting.jpg",
    alt: "Team reviewing building plans on site",
  },
  {
    slug: "drywall-repair",
    parent: "general-contracting",
    title: "Drywall Repair",
    short: "Patch holes, repair seams and cracks, blend texture and prepare walls for painting.",
    intro: "Drywall repair in Greater Tulsa: patching holes, repairing seams and cracks, blending texture and preparing walls for painting.",
    include: [
      "Hole patching",
      "Seam and crack repair",
      "Texture blending",
      "Wall preparation for painting",
    ],
    image: "/photos/drywall-repair.jpg",
    alt: "Drywall knives with joint compound",
  },

  {
    slug: "popcorn-ceiling-removal",
    parent: "general-contracting",
    title: "Popcorn Ceiling Removal",
    short: "Remove outdated popcorn ceilings, smooth the surface and prepare it for repainting.",
    intro: "Popcorn ceiling removal in Greater Tulsa for a cleaner, more modern interior finish, ready for repainting.",
    include: [
      "Containment and protection",
      "Ceiling scraping and smoothing",
      "Preparation for repainting",
      "Cleaner, updated ceiling finish",
    ],
    image: "/gallery/drywall_repair_image_2.webp",
    alt: "Popcorn ceiling texture being scraped off",
  },

  // ---- Mold & moisture assessment ----
  {
    slug: "mold-moisture-assessment",
    title: "Mold & Moisture Assessment",
    group: true,
    short: "Assess affected finishes and moisture conditions; specialized remediation may need a separate qualified provider.",
    intro: "Assessment of affected finishes and moisture conditions. Specialized remediation needs may require a separate qualified provider.",
    include: [],
    image: "/services/mold-moisture-assessment.jpg",
    alt: "Damp, peeling wall surface",
  },
  {
    slug: "odor-removal",
    parent: "mold-moisture-assessment",
    title: "Odor Removal",
    short: "Evaluate the odor source and the appropriate cleaning, sealing or coating approach.",
    intro: "Odor removal in Greater Tulsa that starts by evaluating the odor source, then choosing an appropriate cleaning, sealing or coating approach.",
    include: [
      "Odor source evaluation",
      "Appropriate cleaning",
      "Sealing or coating approach",
    ],
    image: "/services/odor-removal.jpg",
    alt: "Cleaning a window sill with a sponge",
  },
  {
    slug: "stucco-repair",
    parent: "mold-moisture-assessment",
    title: "Stucco Repair",
    short: "Evaluate cracks, damage and moisture conditions before planning stucco repairs and finishes.",
    intro: "Stucco repair in Greater Tulsa that evaluates cracks, damage and moisture conditions before repairs and finishes are planned.",
    include: [
      "Crack and damage evaluation",
      "Moisture condition assessment",
      "Repair planning",
      "Stucco finishes",
    ],
    image: "/services/stucco-repair.jpg",
    alt: "Cracked stucco wall",
  },
];

export const itemBySlug = (slug: string) => catalog.find((i) => i.slug === slug);
export const childrenOf = (slug: string) => catalog.filter((i) => i.parent === slug);
/** Top-level entries in the order the client listed them. */
export const topLevel = catalog.filter((i) => !i.parent);
