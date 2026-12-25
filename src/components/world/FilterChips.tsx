"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Place, PlaceFilter } from "@/types/world";
import { categoryLabel, countryLabel } from "@/lib/world-labels";
import { Picker } from "@/components/ui/picker";
import { PlaceSearch } from "./PlaceSearch";
import { STATUS_OPTIONS, useFilterOptions } from "./use-filter-options";

interface Props {
  allPlaces: Place[];
  filter: PlaceFilter;
  onChange: (next: PlaceFilter) => void;
  /** Shown when something is filtered. */
  onClear?: () => void;
  /** Hide the country dropdown when we're already scoped to one (e.g. on a country page). */
  hideCountry?: boolean;
}

const divider = <div className="mx-1 h-5 w-px bg-[rgba(59,35,20,0.15)]" />;

/** The filters above the map where there's room. Phones get `FilterSheet`. */
export function FilterChips({
  allPlaces,
  filter,
  onChange,
  onClear,
  hideCountry,
}: Props) {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const { categories, countries } = useFilterOptions(allPlaces, filter);

  const visibleCategories = showAllCategories
    ? categories
    : categories.slice(0, 8);

  const setStatus = (s: PlaceFilter["status"]) =>
    onChange({ ...filter, status: filter.status === s ? undefined : s });
  const setCategory = (c: string) =>
    onChange({ ...filter, category: filter.category === c ? undefined : c });

  return (
    <div className="bg-card border-b-[1.5px] border-[rgba(59,35,20,0.08)]">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <PlaceSearch
          value={filter.search ?? ""}
          onChange={(search) =>
            onChange({ ...filter, search: search || undefined })
          }
          className="w-[200px]"
          inputClassName="py-[6px] pl-8 text-[0.75rem]"
        />

        {divider}

        {!hideCountry && (
          <>
            <Picker
              value={filter.country}
              onChange={(country) => onChange({ ...filter, country })}
              options={countries.map(({ slug, count }) => ({
                value: slug,
                label: countryLabel(slug),
                count,
              }))}
              placeholder="All countries"
              clearLabel={`All countries (${allPlaces.length})`}
              searchable
              contentWidth={260}
              className="pointer-coarse:min-h-11"
            />
            {divider}
          </>
        )}

        {/* Status chips */}
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s.value}
            onClick={() => setStatus(s.value)}
            aria-pressed={filter.status === s.value}
            className={`cursor-pointer rounded-full border-[1.5px] px-3 py-[5px] font-sans text-[0.75rem] font-medium transition-all pointer-coarse:min-h-11 ${
              filter.status === s.value
                ? "border-foreground bg-foreground text-card"
                : "text-muted-foreground hover:border-primary hover:text-rust border-[rgba(59,35,20,0.15)] bg-transparent"
            }`}
          >
            {s.label}
          </button>
        ))}

        {onClear && (
          <>
            {divider}
            <button
              onClick={onClear}
              className="text-muted-foreground hover:text-rust flex cursor-pointer items-center gap-1 px-2 py-1 text-[0.75rem] pointer-coarse:min-h-11"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          </>
        )}
      </div>

      {/* Category row */}
      <div className="flex flex-wrap items-center gap-2 px-4 pb-3">
        <span className="text-muted-foreground mr-1 text-[0.8125rem]">
          Category
        </span>
        {visibleCategories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setCategory(c.slug)}
            aria-pressed={filter.category === c.slug}
            className={`cursor-pointer rounded-full border px-3 py-[4px] font-sans text-[0.75rem] font-medium transition-all pointer-coarse:min-h-11 ${
              filter.category === c.slug
                ? "bg-rust border-rust text-white"
                : "text-muted-foreground hover:border-primary hover:text-rust border-[rgba(59,35,20,0.15)] bg-transparent"
            }`}
          >
            {categoryLabel(c.slug)}
            <span className="ml-1 font-mono text-[0.75rem]">{c.count}</span>
          </button>
        ))}
        {categories.length > 8 && (
          <button
            onClick={() => setShowAllCategories(!showAllCategories)}
            className="text-rust cursor-pointer text-[0.75rem] font-medium hover:opacity-70 pointer-coarse:min-h-11"
          >
            {showAllCategories ? "Show less" : `+${categories.length - 8} more`}
          </button>
        )}
      </div>
    </div>
  );
}
