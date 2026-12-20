export type City = { slug: string; name: string; zips?: string[] };

export const cities: City[] = [
  { slug: "tulsa", name: "Tulsa", zips: ["74137", "74133", "74114", "74136"] },
  { slug: "broken-arrow", name: "Broken Arrow", zips: ["74011", "74012", "74014"] },
  { slug: "bixby", name: "Bixby" },
  { slug: "jenks", name: "Jenks", zips: ["74037"] },
  { slug: "owasso", name: "Owasso" },
  { slug: "sapulpa", name: "Sapulpa" },
  { slug: "sand-springs", name: "Sand Springs" },
  { slug: "glenpool", name: "Glenpool" },
  { slug: "coweta", name: "Coweta", zips: ["74429"] },
  { slug: "wagoner", name: "Wagoner" },
  { slug: "catoosa", name: "Catoosa" },
  { slug: "claremore", name: "Claremore" },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
