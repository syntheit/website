"use client";

import { ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";
import type { Place, PlaceFilter, PlaceStatus } from "@/types/world";
import { categoryLabel, countryLabel } from "@/lib/world-labels";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";
import { STATUS_OPTIONS, useFilterOptions } from "./use-filter-options";

interface Props {
  open: boolean;
  onClose: () => void;
  allPlaces: Place[];
  filter: PlaceFilter;
  onChange: (next: PlaceFilter) => void;
  onClear?: () => void;
  hideCountry?: boolean;
  areas?: { label: string; options: string[]; active: string | null };
  onArea: (label: string) => void;
  /** How many places the filters leave. */
  resultCount: number;
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 font-serif text-[1.1875rem] font-bold">{title}</h3>
      {children}
    </section>
  );
}

function Tile({
  on,
  onClick,
  children,
  count,
}: {
  on: boolean;
  onClick: () => void;
  children: ReactNode;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "flex min-h-12 min-w-0 cursor-pointer items-center justify-between gap-1.5 px-2.5 py-2 text-left text-[1rem] leading-tight transition-colors",
        on ? "bg-foreground text-card" : "bg-background",
      )}
    >
      <span className="min-w-0">{children}</span>
      {count !== undefined && <span className="tabular-nums">{count}</span>}
    </button>
  );
}

/** All the filters on phones, up from the bottom. They apply as you tap. */
export function FilterSheet({
  open,
  onClose,
  allPlaces,
  filter,
  onChange,
  onClear,
  hideCountry,
  areas,
  onArea,
  resultCount,
}: Props) {
  const dialog = useDialog(open, onClose);
  const { categories, countries } = useFilterOptions(allPlaces, filter);

  return (
    <dialog
      {...dialog}
      aria-label="Filters"
      className="bg-card text-foreground backdrop:bg-foreground/40 animate-in slide-in-from-bottom mt-auto max-h-[88dvh] w-full max-w-none flex-col duration-200 open:flex"
    >
      {open && (
        <>
          <div className="flex shrink-0 items-center justify-between px-[max(1rem,env(safe-area-inset-left,0px))] pt-3 pb-2">
            <h2 className="font-serif text-[1.625rem] leading-none font-extrabold">
              Filters
            </h2>
            <button
              onClick={onClose}
              aria-label="Close filters"
              className="-mr-2 flex size-11 cursor-pointer items-center justify-center"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-[max(1rem,env(safe-area-inset-left,0px))] pt-2 pb-6">
            {!hideCountry && (
              <Group title="Country">
                <div className="relative">
                  <select
                    aria-label="Country"
                    value={filter.country ?? ""}
                    onChange={(e) =>
                      onChange({
                        ...filter,
                        country: e.target.value || undefined,
                      })
                    }
                    className="bg-background h-12 w-full appearance-none rounded-none pr-10 pl-3 text-[1rem]"
                  >
                    <option value="">All countries ({allPlaces.length})</option>
                    {countries.map(({ slug, count }) => (
                      <option key={slug} value={slug}>
                        {countryLabel(slug)} ({count})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2"
                  />
                </div>
              </Group>
            )}

            <Group title="Status">
              <div className="grid grid-cols-3 gap-0.5">
                {STATUS_OPTIONS.map(({ value, label }) => (
                  <Tile
                    key={value}
                    on={filter.status === value}
                    onClick={() =>
                      onChange({
                        ...filter,
                        status:
                          filter.status === value
                            ? undefined
                            : (value satisfies PlaceStatus),
                      })
                    }
                  >
                    {label}
                  </Tile>
                ))}
              </div>
            </Group>

            {areas && (
              <Group title={areas.label}>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(min(8.75rem,100%),1fr))] gap-0.5">
                  {areas.options.map((label) => (
                    <Tile
                      key={label}
                      on={areas.active === label}
                      onClick={() => onArea(label)}
                    >
                      {label}
                    </Tile>
                  ))}
                </div>
              </Group>
            )}

            <Group title="Category">
              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(8.75rem,100%),1fr))] gap-0.5">
                {categories.map(({ slug, count }) => (
                  <Tile
                    key={slug}
                    on={filter.category === slug}
                    count={count}
                    onClick={() =>
                      onChange({
                        ...filter,
                        category: filter.category === slug ? undefined : slug,
                      })
                    }
                  >
                    {categoryLabel(slug)}
                  </Tile>
                ))}
              </div>
            </Group>
          </div>

          <div className="flex shrink-0 gap-2 border-t border-[rgba(59,35,20,0.12)] px-[max(1rem,env(safe-area-inset-left,0px))] pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
            <button
              onClick={onClear}
              disabled={!onClear}
              className="border-foreground min-h-12 cursor-pointer rounded-full border-[1.5px] px-5 text-[1rem] font-medium disabled:opacity-40"
            >
              Clear
            </button>
            <button
              onClick={onClose}
              className="bg-foreground text-card min-h-12 flex-1 cursor-pointer rounded-full px-5 text-[1rem] font-semibold"
            >
              Show {resultCount.toLocaleString("en")}{" "}
              {resultCount === 1 ? "place" : "places"}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
