"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Search, X } from "lucide-react";
import { world } from "@/content/world";
import { locations, REGION_ORDER } from "@/data/world-data";
import { leaveOverlay } from "@/hooks/use-back-to-close";
import { useDialog } from "@/hooks/use-dialog";
import type { SidebarCountry } from "@/lib/derive-location";
import { cn } from "@/lib/utils";

interface Props {
  total: number;
  /** Places per location slug. */
  counts: Record<string, number>;
  /** Slugs of the countries that have something to show. */
  listed: string[];
  /** Countries that aren't in world-data.ts but have places or links. */
  others: SidebarCountry[];
}

const DEFAULT_COLLAPSED = new Set(["Europe", "Asia", "Oceania", "Caribbean"]);

// The links don't prefetch: each page carries its places, and the drawer has
// dozens of links on screen at once.
export function WorldSidebarNav({ total, counts, listed, others }: Props) {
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
  const drawer = useDialog(mobileOpen, () => setMobileOpen(false));
  // The same links are in the desktop sidebar, where there's nothing to close.
  const linkProps = mobileOpen
    ? {
        replace: true,
        onClick: () => {
          leaveOverlay();
          setMobileOpen(false);
        },
      }
    : {};
  const here = isWorldwide
    ? "Worldwide"
    : (locations.find((l) => l.slug === activeSlug)?.name ??
      others.find((c) => c.slug === activeSlug)?.name ??
      "Worldwide");

  const countries = useMemo(
    () => locations.filter((l) => listed.includes(l.slug)),
    [listed],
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
        .sort((a, b) => (counts[b.slug] ?? 0) - (counts[a.slug] ?? 0)),
    })).filter((g) => g.countries.length > 0);
  }, [countries, counts]);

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
    if (!search.trim()) return others;
    const q = search.toLowerCase();
    return others.filter(
      (c) => c.name.toLowerCase().includes(q) || c.slug.includes(q),
    );
  }, [search, others]);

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
        prefetch={false}
        href="/world"
        {...linkProps}
        className={`flex items-center gap-2 border-b border-[rgba(59,35,20,0.1)] px-5 py-3 text-[0.875rem] transition-all duration-[120ms] max-lg:text-[1rem] ${
          isWorldwide
            ? "border-r-primary bg-card text-rust border-r-[3px] font-semibold"
            : "text-foreground hover:text-rust hover:bg-[rgba(59,35,20,0.04)]"
        }`}
      >
        <Globe className="h-4 w-4" />
        <span className="flex-1">Worldwide</span>
        <span className="text-muted-foreground font-mono text-[0.75rem]">
          {total}
        </span>
      </Link>

      {/* Search */}
      <div className="p-5 pb-3 max-lg:px-4">
        <div className="relative">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search countries or cities..."
            aria-label="Search countries or cities"
            className={cn(
              "bg-card text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-[10px] border-[1.5px] border-[rgba(59,35,20,0.08)] py-[10px] pl-9 font-sans text-[0.8125rem] outline-none pointer-coarse:min-h-11",
              search ? "pr-10" : "pr-3",
            )}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-muted-foreground hover:text-rust absolute top-1/2 -right-[3px] flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="text-muted-foreground px-5 pb-3 text-[0.75rem] leading-[1.5] max-lg:text-[0.875rem]">
        {world.intro}
      </p>

      {/* Region groups */}
      <div className="flex-1 overflow-y-auto overscroll-contain pb-5">
        {filteredGroups.map((group) => {
          const isCollapsed = collapsedRegions.has(group.name) && !search;
          return (
            <div key={group.name} className="mb-[2px]">
              <button
                onClick={() => toggleRegion(group.name)}
                aria-expanded={!isCollapsed}
                className="text-rust flex w-full cursor-pointer items-center px-5 py-[7px] text-[0.875rem] font-semibold transition-[background] duration-150 select-none hover:bg-[rgba(59,35,20,0.04)] max-lg:min-h-11 pointer-coarse:min-h-11"
              >
                {group.name}
                <span className="text-muted-foreground mr-2 ml-auto font-mono text-[0.75rem]">
                  {group.countries.length}
                </span>
                <span
                  aria-hidden
                  className="text-muted-foreground text-[0.75rem]"
                >
                  {isCollapsed ? "▸" : "▾"}
                </span>
              </button>

              {!isCollapsed &&
                group.countries.map((country) => {
                  const subs = getSubLocations(country.slug);
                  return (
                    <div key={country.slug}>
                      <Link
                        prefetch={false}
                        href={`/world/${country.slug}`}
                        {...linkProps}
                        className={`flex items-center justify-between gap-2 px-5 py-[7px] pl-8 text-[0.875rem] no-underline transition-all duration-[120ms] max-lg:min-h-11 max-lg:text-[1rem] pointer-coarse:min-h-11 ${
                          activeSlug === country.slug
                            ? "border-r-primary bg-card text-rust border-r-[3px] font-semibold"
                            : "text-foreground hover:text-rust hover:bg-[rgba(59,35,20,0.04)]"
                        }`}
                      >
                        {country.name}
                        <span className="text-muted-foreground font-mono text-[0.75rem]">
                          {counts[country.slug] ?? 0}
                        </span>
                      </Link>
                      {subs.map((sub) => (
                        <Link
                          prefetch={false}
                          key={sub.slug}
                          href={`/world/${sub.slug}`}
                          {...linkProps}
                          className={`flex items-center justify-between gap-2 px-5 py-[6px] pl-[44px] text-[0.8125rem] no-underline transition-all duration-[120ms] max-lg:min-h-11 max-lg:text-[1rem] pointer-coarse:min-h-11 ${
                            activeSlug === sub.slug
                              ? "border-r-primary bg-card text-rust border-r-[3px] font-semibold"
                              : "text-muted-foreground hover:text-rust hover:bg-[rgba(59,35,20,0.04)]"
                          }`}
                        >
                          {sub.name}
                          <span className="text-muted-foreground font-mono text-[0.75rem]">
                            {counts[sub.slug] ?? 0}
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
              aria-expanded={!otherCollapsed || Boolean(search)}
              className="text-rust flex w-full cursor-pointer items-center px-5 py-[7px] text-[0.875rem] font-semibold transition-[background] duration-150 select-none hover:bg-[rgba(59,35,20,0.04)] max-lg:min-h-11 pointer-coarse:min-h-11"
            >
              Other countries
              <span className="text-muted-foreground mr-2 ml-auto font-mono text-[0.75rem]">
                {filteredAutoGen.length}
              </span>
              <span
                aria-hidden
                className="text-muted-foreground text-[0.75rem]"
              >
                {otherCollapsed && !search ? "▸" : "▾"}
              </span>
            </button>
            {(!otherCollapsed || search) &&
              filteredAutoGen.map((c) => (
                <Link
                  prefetch={false}
                  key={c.slug}
                  href={`/world/${c.slug}`}
                  {...linkProps}
                  className={`flex items-center justify-between gap-2 px-5 py-[7px] pl-8 text-[0.875rem] no-underline transition-all duration-[120ms] max-lg:min-h-11 max-lg:text-[1rem] pointer-coarse:min-h-11 ${
                    activeSlug === c.slug
                      ? "border-r-primary bg-card text-rust border-r-[3px] font-semibold"
                      : "text-muted-foreground hover:text-rust hover:bg-[rgba(59,35,20,0.04)]"
                  }`}
                >
                  <span className="truncate">{c.name}</span>
                  <span className="text-muted-foreground flex shrink-0 gap-[6px] font-mono text-[0.75rem]">
                    {c.placeCount > 0 && <span>{c.placeCount}</span>}
                    {c.resourceCount > 0 && (
                      <span>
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
      <aside className="bg-sidebar hidden w-[280px] shrink-0 flex-col overflow-hidden border-r border-[rgba(59,35,20,0.1)] lg:flex">
        {sidebarContent}
      </aside>

      {/* Phones: where you are, and the way to somewhere else. On its side a
          phone is short of height, so this moves up into the navbar's gap. */}
      <button
        onClick={() => setMobileOpen(true)}
        className="bg-sidebar px-gutter short:absolute short:top-1 short:left-1/2 short:z-40 short:min-h-11 short:w-auto short:max-w-[40vw] short:-translate-x-1/2 short:rounded-full short:px-5 flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 text-left lg:hidden"
        aria-label={`${here}. Show countries`}
        aria-expanded={mobileOpen}
      >
        <span className="truncate font-serif text-[1.125rem] font-bold">
          {here}
        </span>
        <ChevronDown aria-hidden className="h-5 w-5 shrink-0" />
      </button>

      {/* Mobile drawer */}
      <dialog
        {...drawer}
        aria-label="World"
        className="bg-sidebar text-foreground backdrop:bg-foreground/40 animate-in slide-in-from-left h-dvh max-h-none w-[min(340px,calc(100%-2.5rem))] max-w-none flex-col duration-200 open:flex"
      >
        {mobileOpen && (
          <>
            <div className="flex shrink-0 items-center justify-between border-b border-[rgba(59,35,20,0.08)] py-2 pr-3 pl-[max(1.25rem,env(safe-area-inset-left,0px))]">
              <span className="font-serif text-[1.375rem] font-extrabold">
                World
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex size-11 cursor-pointer items-center justify-center"
                aria-label="Close countries"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="short:block short:overflow-y-auto flex min-h-0 flex-1 flex-col pl-[env(safe-area-inset-left,0px)]">
              {sidebarContent}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
