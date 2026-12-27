import { halifax } from "./halifax";
import { leeds } from "./leeds";
import { manchester } from "./manchester";
import type { LocationPage } from "./types";
import { westYorkshire } from "./west-yorkshire";

export const locations: LocationPage[] = [
  halifax,
  leeds,
  manchester,
  westYorkshire,
];

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug) ?? null;
}

export function locationPath(slug: string) {
  return `/videographer/${slug}`;
}
