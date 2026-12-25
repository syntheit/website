"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import type { Place, PlaceFilter, PlaceStatus } from "@/types/world";
import { bboxFromViewport, type Bbox } from "@/lib/world-labels";
import { filterPlaces } from "@/lib/place-filter";
import { useBackToClose } from "@/hooks/use-back-to-close";
import { cn } from "@/lib/utils";
import { PlaceMap, type MapView, type PlaceMapHandle } from "./PlaceMap";
import { PlaceList } from "./PlaceList";
import { PlaceDetail } from "./PlaceDetail";
import { FilterChips } from "./FilterChips";
import { FilterSheet } from "./FilterSheet";
import { isRoomy } from "./is-roomy";
import { PlaceSearch } from "./PlaceSearch";

export interface AreaFilter {
  label: string;
  viewport: { lat: number; lng: number; zoom: number };
}

interface Props {
  /** Runtime-merged public places (base + admin overrides). */
  places: Place[];
  /**
   * Filter applied at mount. To switch scope (e.g. country page → city page),
   * pass a different `key` so the component remounts cleanly rather than
   * trying to migrate transient state across scopes.
   */
  initialFilter?: PlaceFilter;
  initialViewState?: { longitude: number; latitude: number; zoom: number };
  /** Area chips (Palermo, San Telmo, …) — clicking flies the map AND narrows the list. */
  areaFilters?: AreaFilter[];
  /** Label for the area row. */
  areaFilterLabel?: string;
  /** A box in a longer page, not a page of its own. */
  embedded?: boolean;
}

export function PlaceExplorer({
  places,
  initialFilter = {},
  initialViewState,
  areaFilters,
  areaFilterLabel = "Areas",
  embedded = false,
}: Props) {
  const [filter, setFilter] = useState<PlaceFilter>(initialFilter);
  const [activeArea, setActiveArea] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [viewBounds, setViewBounds] = useState<Bbox | null>(null);
  const mapHandleRef = useRef<PlaceMapHandle | null>(null);
  const mapBoxRef = useRef<HTMLDivElement | null>(null);

  // Phones show the map or the list, never both.
  const [view, setView] = useState<"map" | "list">("map");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const isScoped = Boolean(initialFilter.country ?? initialFilter.bbox);
  const allPlaces = places;
  const placeById = useMemo(
    () => new Map(places.map((p) => [p.id, p])),
    [places],
  );

  // ── URL state ────────────────────────────────────────────────────────
  // Hydrate filter/area from search params once on mount, then mirror state
  // back to the URL so a filtered view is shareable + survives reload.
  // Country is only honoured from the URL when not already locked by the
  // page scope (e.g. /world/argentina locks country, /world doesn't).
  const pathname = usePathname();
  const lockedCountry = Boolean(initialFilter.country);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setFilter((prev) => {
      const next: PlaceFilter = { ...prev };
      if (!lockedCountry) {
        const c = sp.get("country");
        if (c) next.country = c;
      }
      const cat = sp.get("category");
      if (cat) next.category = cat;
      const st = sp.get("status");
      if (st) next.status = st as PlaceStatus;
      const q = sp.get("q");
      if (q) next.search = q;
      return next;
    });
    const area = sp.get("area");
    if (area) setActiveArea(area);
    // Run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Skip the very first invocation so we don't clobber URL params before
  // hydration's setState has taken effect.
  const skipFirstUrlWrite = useRef(true);
  useEffect(() => {
    if (skipFirstUrlWrite.current) {
      skipFirstUrlWrite.current = false;
      return;
    }
    const write = () => {
      if (window.location.pathname !== pathname) return;
      const sp = new URLSearchParams(window.location.search);
      const set = (key: string, value: string | null | undefined) =>
        value ? sp.set(key, value) : sp.delete(key);
      if (!lockedCountry) set("country", filter.country);
      set("category", filter.category);
      set("status", filter.status);
      set("q", filter.search?.trim());
      set("area", activeArea);
      const qs = sp.toString();
      const { overlay } = (window.history.state ?? {}) as { overlay?: string };
      window.history.replaceState(
        { overlay },
        "",
        qs ? `${pathname}?${qs}` : pathname,
      );
    };
    write();
    // Closing the filters steps back to an entry with the address from before.
    const onPop = () => setTimeout(write);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [filter, activeArea, pathname, lockedCountry]);

  // When an area chip is active, its bbox overrides any bbox in `filter`. For
  // country pages this AND's with the country constraint. For city pages it
  // replaces the city's wider bbox with the narrower area bbox.
  const effectiveFilter = useMemo<PlaceFilter>(() => {
    if (!activeArea) return filter;
    const a = areaFilters?.find((f) => f.label === activeArea);
    if (!a) return filter;
    return { ...filter, bbox: bboxFromViewport(a.viewport) };
  }, [filter, activeArea, areaFilters]);

  const filtered = useMemo(
    () => filterPlaces(allPlaces, effectiveFilter),
    [allPlaces, effectiveFilter],
  );

  // The list tracks the map viewport: it shows only the filtered places that
  // are currently on screen, and re-narrows as you zoom/pan. The map itself
  // still renders the full filtered set. Falls back to `filtered` until the
  // map reports its first bounds.
  const listPlaces = useMemo(() => {
    if (!viewBounds) return filtered;
    return filtered.filter(
      (p) =>
        p.lat >= viewBounds.minLat &&
        p.lat <= viewBounds.maxLat &&
        p.lng >= viewBounds.minLng &&
        p.lng <= viewBounds.maxLng,
    );
  }, [filtered, viewBounds]);

  const selectedPlace = selectedId ? (placeById.get(selectedId) ?? null) : null;

  const handleAreaClick = (a: AreaFilter) => {
    if (activeArea === a.label) {
      // Toggle off: release the bbox narrowing and refit to the parent scope.
      setActiveArea(null);
      return;
    }
    setActiveArea(a.label);
    mapHandleRef.current?.flyTo(a.viewport);
  };

  // What the visitor has turned on. The page's own scope isn't one of them.
  const filterCount = [
    filter.status,
    filter.category,
    lockedCountry ? undefined : filter.country,
    activeArea,
  ].filter(Boolean).length;
  const clear = () => {
    setFilter(initialFilter);
    setActiveArea(null);
  };
  const onClear = filterCount > 0 || filter.search ? clear : undefined;

  // On phones a place opens over the map. If it was opened from the list,
  // closing it puts the map back too, so the list is as it was.
  const cameFrom = useRef<MapView | null>(null);
  const handleBounds = useCallback((bounds: Bbox) => {
    if (!cameFrom.current) setViewBounds(bounds);
  }, []);
  const selectFromList = useCallback((id: string | null) => {
    if (!isRoomy()) {
      cameFrom.current = mapHandleRef.current?.getView() ?? null;
      setHoveredId(null);
    }
    setSelectedId(id);
  }, []);
  const closePlace = useCallback(() => {
    setSelectedId(null);
    const back = cameFrom.current;
    cameFrom.current = null;
    if (back) mapHandleRef.current?.setView(back);
  }, []);
  const selectFromMap = useCallback(
    (id: string | null) => {
      if (id === null) return closePlace();
      cameFrom.current = null;
      setSelectedId(id);
    },
    [closePlace],
  );
  useBackToClose(selectedId !== null, closePlace);

  // On a longer page part of the map can be off screen, and the place with it.
  const rootRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!embedded || !selectedId || isRoomy()) return;
    const show = () => rootRef.current?.scrollIntoView({ block: "nearest" });
    show();
    window.addEventListener("resize", show);
    return () => window.removeEventListener("resize", show);
  }, [embedded, selectedId]);

  // Drop transient selection/hover state if the filter excludes them.
  useEffect(() => {
    const visible = (id: string | null) =>
      id !== null && filtered.some((p) => p.id === id);
    if (selectedId && !visible(selectedId)) {
      cameFrom.current = null;
      setSelectedId(null);
    }
    if (hoveredId && !visible(hoveredId)) setHoveredId(null);
  }, [filtered, selectedId, hoveredId]);

  // The sheet covers the bottom of the map, or its right side when it's wide.
  const selectedOffset = (): [number, number] => {
    const box = mapBoxRef.current;
    if (!box || isRoomy()) return [0, 0];
    return window.innerWidth < 640
      ? [0, -box.clientHeight * 0.3]
      : [-Math.min(380, box.clientWidth * 0.6) / 2, 0];
  };

  const listOnPhone = view === "list" && !selectedPlace;

  return (
    <div
      ref={rootRef}
      className={cn(
        "bg-card flex h-full flex-col",
        // Room for the notch, for what touches the sides of the screen.
        embedded
          ? "[--edge:0px]"
          : "[--edge:max(env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))]",
      )}
    >
      <div className="roomy:hidden flex shrink-0 gap-2 border-b-[1.5px] border-[rgba(59,35,20,0.08)] px-[max(0.75rem,var(--edge))] py-2">
        <PlaceSearch
          value={filter.search ?? ""}
          onChange={(search) => {
            setFilter({ ...filter, search: search || undefined });
            if (search) setView("list");
          }}
          className="min-w-0 flex-1"
          inputClassName="min-h-11 pl-9 text-[1rem]"
        />
        <button
          onClick={() => setFiltersOpen(true)}
          aria-expanded={filtersOpen}
          className={cn(
            "border-foreground flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-4 text-[1rem] font-medium",
            filterCount > 0 && "bg-foreground text-card",
          )}
        >
          <SlidersHorizontal aria-hidden className="h-4 w-4" />
          Filters{filterCount > 0 && ` (${filterCount})`}
        </button>
      </div>
      <FilterSheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        allPlaces={allPlaces}
        filter={filter}
        onChange={setFilter}
        onClear={filterCount > 0 ? onClear : undefined}
        hideCountry={isScoped}
        areas={
          areaFilters?.length
            ? {
                label: areaFilterLabel,
                options: areaFilters.map(({ label }) => label),
                active: activeArea,
              }
            : undefined
        }
        onArea={(label) => {
          const area = areaFilters?.find((a) => a.label === label);
          if (area) handleAreaClick(area);
        }}
        resultCount={filtered.length}
      />

      <div className="roomy:block hidden">
        <FilterChips
          allPlaces={allPlaces}
          filter={filter}
          onChange={setFilter}
          onClear={onClear}
          hideCountry={isScoped}
        />
        {areaFilters && areaFilters.length > 0 && (
          <div className="bg-card flex flex-wrap items-center gap-2 border-b border-[rgba(59,35,20,0.06)] px-4 py-2">
            <span className="text-muted-foreground mr-1 text-[0.8125rem]">
              {areaFilterLabel}
            </span>
            {areaFilters.map((a) => {
              const isActive = activeArea === a.label;
              return (
                <button
                  key={a.label}
                  onClick={() => handleAreaClick(a)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-full border-[1.5px] px-3 py-[4px] font-sans text-[0.75rem] font-medium transition-all pointer-coarse:min-h-11 ${
                    isActive
                      ? "bg-rust border-rust text-white"
                      : "text-muted-foreground hover:border-primary hover:text-rust border-[rgba(59,35,20,0.15)] bg-transparent"
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Hidden with visibility, so it keeps its scroll position. */}
        <div
          className={cn(
            "bg-card roomy:visible roomy:static roomy:w-[380px] roomy:shrink-0 roomy:border-r-[1.5px] roomy:px-0 absolute inset-0 z-10 flex flex-col border-[rgba(59,35,20,0.08)] px-(--edge)",
            !listOnPhone && "invisible",
          )}
        >
          <PlaceList
            places={listPlaces}
            selectedId={selectedId}
            onSelect={selectFromList}
            onHover={setHoveredId}
          />
        </div>
        <div ref={mapBoxRef} className="relative min-w-0 flex-1">
          <PlaceMap
            ref={mapHandleRef}
            places={filtered}
            selectedId={selectedId}
            hoveredId={hoveredId}
            onSelect={selectFromMap}
            onHover={setHoveredId}
            initialViewState={initialViewState}
            onViewportChange={handleBounds}
            onFail={() => setView("list")}
            embedded={embedded}
            selectedOffset={selectedOffset}
          />
        </div>
        {!selectedPlace && (
          <button
            onClick={() => setView(view === "map" ? "list" : "map")}
            className="bg-foreground text-card roomy:hidden short:right-[calc(var(--edge)+3.5rem)] short:left-auto short:translate-x-0 absolute bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-1/2 z-10 min-h-12 -translate-x-1/2 cursor-pointer rounded-full px-6 text-[1rem] font-semibold whitespace-nowrap"
          >
            {view === "map"
              ? `List (${listPlaces.length.toLocaleString("en")})`
              : "Map"}
          </button>
        )}
        {selectedPlace && (
          <PlaceDetail place={selectedPlace} onClose={closePlace} />
        )}
      </div>
    </div>
  );
}
