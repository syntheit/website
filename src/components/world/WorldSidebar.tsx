"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X, Menu, Globe } from "lucide-react";
import { world } from "@/content/world";
import { locations, REGION_ORDER, type Location } from "@/data/world-data";
import {
  WORLD_INDEX,
  bboxFromViewport,
  countPlacesInBbox,
} from "@/lib/world-places";
import {
  autoGenCountriesForSidebar,
  type SidebarCountry,
} from "@/lib/derive-location";
import { resourcesForCountry } from "@/lib/resources";

const AUTO_GEN_COUNTRIES: SidebarCountry[] = autoGenCountriesForSidebar();

const DEFAULT_COLLAPSED = new Set(["Europe", "Asia", "Oceania", "Caribbean"]);

/**
 * Compute the live place count for a single Location:
 *  - Countries → use WORLD_INDEX.byCountry (1:1 by slug)
 *  - Cities / regions → bbox-filter from the location's viewport
 * Done once at module load so the sidebar render is cheap.
 */
function computeLiveCount(loc: Location): number {
  if (loc.type === "country") {
    return WORLD_INDEX.byCountry[loc.slug] ?? 0;
  }
  return countPlacesInBbox(bboxFromViewport(loc.viewport));
}

const LIVE_COUNTS: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  for (const loc of locations) out[loc.slug] = computeLiveCount(loc);
  return out;
})();

export function WorldSidebar() {
  const pathname = usePathname();
  // /world (no slug) → activeSlug is empty (the "Worldwide" item is active).
  // /world/argentina → "argentina".
  const activeSlug = pathname.startsWith("/world/")
    ? pathname.replace("/world/", "")
    : "";
  const isWorldwide = pathname === "/world";

  const [search, setSearch] = useState("");
  const [collapsedRegions, setCollapsedRegions] = useState<Set<string>>(
    () => new Set(DEFAULT_COLLAPSED),
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const countries = useMemo(
    () =>
      locations.filter(
        (l) =>
          l.type === "country" &&
          ((LIVE_COUNTS[l.slug] ?? 0) > 0 ||
            resourcesForCountry(l.slug).length > 0),
      ),
    [],
  );

  const getSubLocations = (countrySlug: string) =>
    locations.filter(
      (l) =>
        (l.type === "city" || l.type === "region") &&
        l.parentSlug === countrySlug,
    );

  const regionGroups = useMemo(() => {
    return REGION_ORDER.map((region) => ({
      name: region,
      countries: countries
        .filter((c) => c.region === region)
        .sort(
          (a, b) => (LIVE_COUNTS[b.slug] ?? 0) - (LIVE_COUNTS[a.slug] ?? 0),
        ),
    })).filter((g) => g.countries.length > 0);
  }, [countries]);

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return regionGroups;
    const q = search.toLowerCase();
    return regionGroups
      .map((group) => ({
        ...group,
        countries: group.countries.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            locations
              .filter(
                (l) =>
                  (l.type === "city" || l.type === "region") &&
                  l.parentSlug === c.slug,
              )
              .some((sub) => sub.name.toLowerCase().includes(q)),
        ),
      }))
      .filter((g) => g.countries.length > 0);
  }, [search, regionGroups]);

  const filteredAutoGen = useMemo(() => {
    if (!search.trim()) return AUTO_GEN_COUNTRIES;
    const q = search.toLowerCase();
    return AUTO_GEN_COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.slug.includes(q),
    );
  }, [search]);

  const [otherCollapsed, setOtherCollapsed] = useState(true);

  const toggleRegion = (region: string) => {
    setCollapsedRegions((prev) => {
      const next = new Set(prev);
      if (next.has(region)) next.delete(region);
      else next.add(region);
      return next;
    });
  };

  const sidebarContent = (
    <>
      {/* Worldwide link — always-available "back to global view" */}
      <Link
        href="/world"
        onClick={() => setMobileOpen(false)}
        className={`flex items-center gap-2 border-b border-[rgba(59,35,20,0.1)] px-5 py-3 text-[14px] transition-all duration-[120ms] ${
          isWorldwide
            ? "border-r-[3px] border-r-[#D4581A] bg-[#F5EBD9] font-semibold text-[#D4581A]"
            : "text-[#3B2314] hover:bg-[rgba(59,35,20,0.04)] hover:text-[#D4581A]"
        }`}
      >
        <Globe className="h-4 w-4" />
        <span className="flex-1">Worldwide</span>
        <span className="font-mono text-[11px] text-[#7A5C42]">
          {WORLD_INDEX.totalPlaces}
        </span>
      </Link>

      {/* Search */}
      <div className="p-5 pb-3">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#7A5C42]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search countries or cities..."
            className="w-full rounded-[10px] border-[1.5px] border-[rgba(59,35,20,0.08)] bg-[#F5EBD9] py-[10px] pr-8 pl-9 font-sans text-[13px] text-[#3B2314] outline-none placeholder:text-[#7A5C42] focus:border-[#D4581A]"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute top-1/2 -right-[3px] flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center text-[#7A5C42] hover:text-[#D4581A]"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="px-5 pb-3 text-[12px] leading-[1.5] text-[#7A5C42]">
        {world.intro}
      </p>

      {/* Region groups */}
      <div className="flex-1 overflow-y-auto pb-5">
        {filteredGroups.map((group) => {
          const isCollapsed = collapsedRegions.has(group.name) && !search;
          return (
            <div key={group.name} className="mb-[2px]">
              <button
                onClick={() => toggleRegion(group.name)}
                className="flex w-full cursor-pointer items-center px-5 py-[9px] text-[11px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase transition-[background] duration-150 select-none hover:bg-[rgba(59,35,20,0.04)]"
              >
                {group.name}
                <span className="mr-2 ml-auto font-mono text-[11px] text-[#7A5C42]">
                  {group.countries.length}
                </span>
                <span className="text-[10px] text-[#7A5C42]">
                  {isCollapsed ? "▸" : "▾"}
                </span>
              </button>

              {!isCollapsed &&
                group.countries.map((country) => {
                  const subs = getSubLocations(country.slug);
                  return (
                    <div key={country.slug}>
                      <Link
                        href={`/world/${country.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-5 py-[7px] pl-8 text-[14px] no-underline transition-all duration-[120ms] ${
                          activeSlug === country.slug
                            ? "border-r-[3px] border-r-[#D4581A] bg-[#F5EBD9] font-semibold text-[#D4581A]"
                            : "text-[#3B2314] hover:bg-[rgba(59,35,20,0.04)] hover:text-[#D4581A]"
                        }`}
                      >
                        {country.name}
                        <span className="font-mono text-[11px] text-[#7A5C42]">
                          {LIVE_COUNTS[country.slug] ?? 0}
                        </span>
                      </Link>
                      {subs.map((sub) => (
                        <Link
                          key={sub.slug}
                          href={`/world/${sub.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-5 py-[6px] pl-[44px] text-[13px] no-underline transition-all duration-[120ms] ${
                            activeSlug === sub.slug
                              ? "border-r-[3px] border-r-[#D4581A] bg-[#F5EBD9] font-semibold text-[#D4581A]"
                              : "text-[#7A5C42] hover:bg-[rgba(59,35,20,0.04)] hover:text-[#D4581A]"
                          }`}
                        >
                          {sub.name}
                          <span className="font-mono text-[10px] text-[#7A5C42]">
                            {LIVE_COUNTS[sub.slug] ?? 0}
                          </span>
                        </Link>
                      ))}
                    </div>
                  );
                })}
            </div>
          );
        })}

        {/* ── Other countries: auto-discovered from tagged places/resources ── */}
        {filteredAutoGen.length > 0 && (
          <div className="mb-[2px]">
            <button
              onClick={() => setOtherCollapsed((v) => !v)}
              className="flex w-full cursor-pointer items-center px-5 py-[9px] text-[11px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase transition-[background] duration-150 select-none hover:bg-[rgba(59,35,20,0.04)]"
            >
              Other countries
              <span className="mr-2 ml-auto font-mono text-[11px] text-[#7A5C42]">
                {filteredAutoGen.length}
              </span>
              <span className="text-[10px] text-[#7A5C42]">
                {otherCollapsed && !search ? "▸" : "▾"}
              </span>
            </button>
            {(!otherCollapsed || search) &&
              filteredAutoGen.map((c) => (
                <Link
                  key={c.slug}
                  href={`/world/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-5 py-[7px] pl-8 text-[14px] no-underline transition-all duration-[120ms] ${
                    activeSlug === c.slug
                      ? "border-r-[3px] border-r-[#D4581A] bg-[#F5EBD9] font-semibold text-[#D4581A]"
                      : "text-[#7A5C42] hover:bg-[rgba(59,35,20,0.04)] hover:text-[#D4581A]"
                  }`}
                >
                  <span className="truncate">{c.name}</span>
                  <span className="flex shrink-0 gap-[6px] font-mono text-[11px] text-[#7A5C42]">
                    {c.placeCount > 0 && <span>{c.placeCount}</span>}
                    {c.resourceCount > 0 && (
                      <span className="opacity-60">
                        {c.placeCount > 0
                          ? `· ${c.resourceCount}r`
                          : `${c.resourceCount}r`}
                      </span>
                    )}
                  </span>
                </Link>
              ))}
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-[280px] shrink-0 flex-col overflow-hidden border-r border-[rgba(59,35,20,0.1)] bg-[#E0CBA8] lg:flex">
        {sidebarContent}
      </aside>

      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="hover:bg-rust fixed bottom-5 left-5 z-40 cursor-pointer rounded-full bg-[#3B2314] p-3 text-[#F5EBD9] shadow-lg transition-colors lg:hidden"
        aria-label="Show countries"
        aria-expanded={mobileOpen}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute top-0 bottom-0 left-0 flex w-[280px] flex-col overflow-hidden bg-[#E0CBA8] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[rgba(59,35,20,0.08)] px-5 py-4">
              <span className="font-serif text-[18px] font-extrabold text-[#3B2314]">
                World
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="-m-2 flex size-11 cursor-pointer items-center justify-center text-[#7A5C42] hover:text-[#D4581A]"
                aria-label="Close countries"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
