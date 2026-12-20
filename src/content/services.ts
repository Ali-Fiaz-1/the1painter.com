export type Service = {
  slug: string;
  title: string;
  short: string;
  image: string;
  alt: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "interior-painting",
    title: "Interior Painting",
    short:
      "Walls, ceilings, trim, doors and detailed finish work with preparation matched to the surface.",
    image: "/photos/interior-painting.jpg",
    alt: "Professionally painted bright interior",
    description:
      "Professional interior painting in Greater Tulsa for walls, ceilings, trim, doors and detailed finish work.",
  },
  {
    slug: "exterior-painting",
    title: "Exterior Painting",
    short:
      "Exterior systems built around Oklahoma sun, moisture, movement and weather exposure.",
    image: "/photos/exterior-painting.jpg",
    alt: "Freshly painted home exterior",
    description:
      "Exterior painting systems for Greater Tulsa homes, built around Oklahoma sun, moisture and weather exposure.",
  },
  {
    slug: "cabinet-painting",
    title: "Cabinet Painting",
    short:
      "A high-impact kitchen update with cleaning, prep, adhesion strategy and durable finish systems.",
    image: "/photos/cabinet-painting.jpg",
    alt: "Painted kitchen cabinets",
    description:
      "Cabinet painting in Greater Tulsa with proper cleaning, preparation, adhesion strategy and durable finishes.",
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    short:
      "Shower conversions, vanities, trim, wall finishes and coordinated bathroom transformations.",
    image: "/photos/bathroom-remodeling.jpg",
    alt: "Bathroom remodeling",
    description:
      "Bathroom remodeling for Greater Tulsa homeowners: shower conversions, vanities, trim and wall finishes.",
  },
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    short:
      "Cabinets, walls, trim, finish work and coordinated improvements designed around everyday use.",
    image: "/photos/kitchen-remodeling.jpg",
    alt: "Kitchen remodeling and cabinet updates",
    description:
      "Kitchen remodeling in Greater Tulsa: cabinets, walls, trim and finish work designed around everyday use.",
  },
  {
    slug: "deck-building",
    title: "Deck Building",
    short:
      "New decks, repairs, carpentry, staining and protective finishes for outdoor living.",
    image: "/photos/deck-building.jpg",
    alt: "Deck building and finishing",
    description:
      "Deck building, repair, staining and protective finishes for Greater Tulsa outdoor living spaces.",
  },
  {
    slug: "carpentry",
    title: "Carpentry",
    short:
      "Trim, wood repair, built-ins and project carpentry that makes the finished work feel complete.",
    image: "/photos/carpentry.jpg",
    alt: "Residential carpentry",
    description:
      "Residential carpentry in Greater Tulsa: trim, wood repair, built-ins and project carpentry.",
  },
  {
    slug: "general-remodeling",
    title: "General Remodeling",
    short:
      "Room updates, wall changes, repairs and coordinated multi-trade improvements.",
    image: "/photos/general-remodeling.jpg",
    alt: "General home remodeling",
    description:
      "General home remodeling for Greater Tulsa: room updates, wall changes, repairs and multi-trade improvements.",
  },
  {
    slug: "general-contracting",
    title: "General Contracting",
    short:
      "A single point of coordination for qualifying residential improvement projects.",
    image: "/photos/general-contracting.jpg",
    alt: "General contracting home project",
    description:
      "A single point of coordination for qualifying residential improvement projects in Greater Tulsa.",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
