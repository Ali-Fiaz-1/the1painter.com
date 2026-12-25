// Replaces the built-in content with the published content from the dashboard.
// The lists and objects are changed in place, so every component that imports
// them sees the same data. Without a database nothing here ever runs.
import { site, nav, trustChips, trustStrip, standardChecklist, steps, questions, learningVideos } from "./site";
import { catalog, topLevel } from "./catalog";
import { cities } from "./cities";
import { guides } from "./guides";
import { reviews, featuredReviews } from "./reviews";
import { serviceContent } from "./serviceContent";
import { serviceDetails } from "./serviceDetails";
import { services } from "./services";
import { galleryPhotos, homeProjects } from "./gallery";

const lists = { nav, trustChips, trustStrip, standardChecklist, steps, questions, learningVideos, catalog, cities, guides, reviews, featuredReviews, services, galleryPhotos, homeProjects };
const maps = { site, serviceContent, serviceDetails };

export type Snapshot = Partial<
  { [K in keyof typeof lists]: (typeof lists)[K] } & { [K in keyof typeof maps]: (typeof maps)[K] }
>;

export const builtIn = (): Snapshot => structuredClone({ ...lists, ...maps }) as Snapshot;

export function applyContent(data: Snapshot) {
  for (const [key, list] of Object.entries(lists)) {
    const next = data[key as keyof typeof lists];
    if (next) (list as unknown[]).splice(0, list.length, ...(next as unknown[]));
  }
  for (const [key, map] of Object.entries(maps)) {
    const next = data[key as keyof typeof maps] as Record<string, unknown> | undefined;
    if (!next) continue;
    for (const k of Object.keys(map)) if (!(k in next)) delete (map as Record<string, unknown>)[k];
    Object.assign(map, next);
  }
  if (data.catalog) topLevel.splice(0, topLevel.length, ...catalog.filter((i) => !i.parent));
}
