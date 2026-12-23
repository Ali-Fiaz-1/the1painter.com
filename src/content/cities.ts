export type City = { slug: string; name: string; zips?: string[]; areas?: string[] };

// ZIP codes and neighbourhood names are taken from the old site (the1painter.com).
export const cities: City[] = [
  { slug: "tulsa", name: "Tulsa", zips: ["74105", "74114", "74133", "74136", "74137"], areas: ["Brookside", "Cherry Street", "Maple Ridge", "Midtown", "Southern Hills"] },
  { slug: "broken-arrow", name: "Broken Arrow", zips: ["74011", "74012", "74014"], areas: ["Forest Ridge", "Indian Springs", "Rose District"] },
  { slug: "bixby", name: "Bixby", zips: ["74008"], areas: ["Lantern Hill", "Rabbit Run", "White Hawk"] },
  { slug: "jenks", name: "Jenks", zips: ["74037"], areas: ["Downtown Jenks", "River District", "South Lakes"] },
  { slug: "owasso", name: "Owasso", zips: ["74055"], areas: ["Bailey Ranch", "Lake Valley", "Stone Canyon"] },
  { slug: "sapulpa", name: "Sapulpa", zips: ["74066"], areas: ["Downtown Sapulpa", "Holiday Hills", "South Heights"] },
  { slug: "sand-springs", name: "Sand Springs", zips: ["74063"], areas: ["Angus Valley", "Downtown Sand Springs", "Stone Villa"] },
  { slug: "glenpool", name: "Glenpool", zips: ["74033"], areas: ["Downtown Glenpool", "Glenpool Estates"] },
  { slug: "coweta", name: "Coweta", zips: ["74429"], areas: ["Downtown Coweta", "North Coweta", "South Coweta"] },
  { slug: "wagoner", name: "Wagoner", zips: ["74467"], areas: ["Downtown Wagoner", "North Wagoner", "South Wagoner"] },
  { slug: "catoosa", name: "Catoosa", zips: ["74015"], areas: ["Catoosa Hills", "Cherokee Area", "Port Catoosa"] },
  { slug: "claremore", name: "Claremore", zips: ["74017", "74019"], areas: ["Country Club Area", "Downtown Claremore", "Rogers State Area"] },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
