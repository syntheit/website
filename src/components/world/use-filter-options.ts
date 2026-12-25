import { useMemo } from "react";
import type { Place, PlaceFilter } from "@/types/world";
import { CATEGORY_LABELS } from "@/lib/world-labels";
import {
  filterPlaces,
  categoryCounts,
  countryCounts,
} from "@/lib/place-filter";

export const STATUS_OPTIONS: {
  value: NonNullable<PlaceFilter["status"]>;
  label: string;
}[] = [
  { value: "visited", label: "Visited" },
  { value: "want-to-go", label: "Want to Go" },
  { value: "favorite", label: "Favorites" },
];

/** What there is to filter by, most places first. */
export function useFilterOptions(allPlaces: Place[], filter: PlaceFilter) {
  // Category counts reflect what each one *would* select if clicked. So we
  // apply the current filter EXCLUDING category: search, status and country all
  // narrow the candidate set, but category is the dimension we're counting.
  const categories = useMemo(() => {
    const rest: PlaceFilter = { ...filter };
    delete rest.category;
    const counts = categoryCounts(filterPlaces(allPlaces, rest));
    return Object.keys(CATEGORY_LABELS)
      .map((slug) => ({ slug, count: counts.get(slug) ?? 0 }))
      .filter((c) => c.count > 0 || c.slug === filter.category)
      .sort((a, b) => b.count - a.count);
  }, [allPlaces, filter]);

  // Countries show their global count (it's a navigation, not a refinement) so
  // you can jump freely without counts shifting.
  const countries = useMemo(
    () =>
      [...countryCounts(allPlaces).entries()]
        .filter(([c]) => c !== "unknown")
        .sort((a, b) => b[1] - a[1])
        .map(([slug, count]) => ({ slug, count })),
    [allPlaces],
  );

  return { categories, countries };
}
