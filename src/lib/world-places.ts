import type { Place, List, WorldIndex } from "@/types/world";
import type { Bbox } from "./world-labels";

export * from "./world-labels";

// These imports are processed at build time. Next.js will tree-shake the JSON
// once and ship the parsed object to the client bundle. If it grows a lot, we
// can split per-country.
import placesJson from "../../public/data/world/places.json";
import listsJson from "../../public/data/world/lists.json";
import indexJson from "../../public/data/world/index.json";

export const ALL_PLACES = placesJson as Place[];
export const ALL_LISTS = listsJson as List[];
export const WORLD_INDEX = indexJson as WorldIndex;

// Build runtime lookup maps once.
const placeById = new Map(ALL_PLACES.map((p) => [p.id, p]));
const placesByCountry = new Map<string, Place[]>();
for (const p of ALL_PLACES) {
  const arr = placesByCountry.get(p.country) ?? [];
  arr.push(p);
  placesByCountry.set(p.country, arr);
}

export function getPlace(id: string): Place | undefined {
  return placeById.get(id);
}

export function getPlacesByCountry(country: string): Place[] {
  return placesByCountry.get(country) ?? [];
}

export function publicPlaces(): Place[] {
  return ALL_PLACES.filter((p) => p.publicByDefault !== false);
}

export function placesInBbox(places: Place[], bbox: Bbox): Place[] {
  return places.filter(
    (p) =>
      p.lat >= bbox.minLat &&
      p.lat <= bbox.maxLat &&
      p.lng >= bbox.minLng &&
      p.lng <= bbox.maxLng,
  );
}

export function countPlacesInBbox(bbox: Bbox): number {
  let n = 0;
  for (const p of ALL_PLACES) {
    if (
      p.lat >= bbox.minLat &&
      p.lat <= bbox.maxLat &&
      p.lng >= bbox.minLng &&
      p.lng <= bbox.maxLng
    ) {
      n++;
    }
  }
  return n;
}
