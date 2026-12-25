import { locations, type Location } from "@/data/world-data";
import { autoGenCountriesForSidebar } from "@/lib/derive-location";
import { resourcesForCountry } from "@/lib/resources";
import {
  WORLD_INDEX,
  bboxFromViewport,
  countPlacesInBbox,
} from "@/lib/world-places";
import { WorldSidebarNav } from "./WorldSidebarNav";

/**
 * Place count for a single Location:
 *  - Countries → use WORLD_INDEX.byCountry (1:1 by slug)
 *  - Cities / regions → bbox-filter from the location's viewport
 */
function countFor(loc: Location): number {
  if (loc.type === "country") return WORLD_INDEX.byCountry[loc.slug] ?? 0;
  return countPlacesInBbox(bboxFromViewport(loc.viewport));
}

// Counted here, on the server, so the browser doesn't have to download every
// place and link for it.
const counts = Object.fromEntries(
  locations.map((loc) => [loc.slug, countFor(loc)]),
);
const listed = locations
  .filter(
    ({ type, slug }) =>
      type === "country" &&
      ((counts[slug] ?? 0) > 0 || resourcesForCountry(slug).length > 0),
  )
  .map(({ slug }) => slug);
const others = autoGenCountriesForSidebar();

export function WorldSidebar() {
  return (
    <WorldSidebarNav
      total={WORLD_INDEX.totalPlaces}
      counts={counts}
      listed={listed}
      others={others}
    />
  );
}
