"use client";

import { useState, useMemo, type ReactNode } from "react";
import Link from "next/link";
import { ExternalLink, Copy, Check } from "lucide-react";
import { button } from "@/components/ui/text-styles";
import { resources as resourcesContent } from "@/content/resources";
import { type Location, locations } from "@/data/world-data";
import { cn } from "@/lib/utils";
import { filterPlaces } from "@/lib/place-filter";
import { scopeOf } from "@/lib/world-labels";
import { PlaceExplorer } from "./PlaceExplorer";
import type { Place } from "@/types/world";
import type { EnrichedResource } from "@/lib/resources";

const categoryName = (slug: string) =>
  slug === "youtube" ? "YouTube" : slug[0]!.toUpperCase() + slug.slice(1);

/** A note, or a link from Resources that's about this place. */
function LinkCard({
  item,
  onTopicClick,
  className,
}: {
  item: {
    title: string;
    description: string;
    url: string;
    category: string;
    topics?: string[];
  };
  onTopicClick?: (topic: string) => void;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const displayUrl = item.url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <div
      className={cn(
        "bg-card hover:border-primary flex min-w-0 flex-col rounded-xl border-[1.5px] border-[rgba(59,35,20,0.08)] p-5 transition-colors",
        className,
      )}
    >
      <h3 className="font-serif text-[1.125rem] leading-[1.3] font-bold md:text-[0.9375rem]">
        {item.title}
      </h3>
      <p className="text-rust mb-[6px] text-[0.875rem] font-medium md:text-[0.75rem]">
        {categoryName(item.category)}
      </p>
      <p className="text-muted-foreground mb-[10px] text-[1rem] leading-[1.55] md:text-[0.8125rem]">
        {item.description}
      </p>
      {item.topics && item.topics.length > 0 && (
        <div className="mb-[10px] flex flex-wrap gap-x-4 max-md:-mt-1 max-md:mb-1 md:gap-y-1 max-md:[&>:nth-child(n+4)]:hidden">
          {item.topics.slice(0, 5).map((t) => (
            <button
              key={t}
              onClick={() => onTopicClick?.(t)}
              className="text-muted-foreground hover:text-rust decoration-foreground/30 min-w-8 cursor-pointer text-left text-[0.875rem] underline underline-offset-4 transition-colors max-md:min-h-11 md:text-[0.75rem] pointer-coarse:min-h-11"
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="text-muted-foreground mt-auto flex items-center gap-[6px] border-t border-[rgba(59,35,20,0.06)] pt-[10px]">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-rust -my-[13px] truncate py-[13px] text-[0.875rem] no-underline hover:underline md:text-[0.75rem]"
        >
          {displayUrl}
        </a>
        <div className="-my-3 -mr-3 ml-auto flex shrink-0">
          <button
            onClick={copyUrl}
            className="text-muted-foreground hover:text-rust flex size-11 cursor-pointer items-center justify-center transition-colors"
            aria-label={`Copy link: ${item.title}`}
          >
            {copied ? (
              <Check className="text-rust h-4 w-4 md:h-3 md:w-3" />
            ) : (
              <Copy className="h-4 w-4 md:h-3 md:w-3" />
            )}
          </button>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-rust flex size-11 items-center justify-center transition-colors"
            aria-label={`Open link: ${item.title}`}
          >
            <ExternalLink className="h-4 w-4 md:h-3 md:w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

/** Two columns of cards. Phones start with a few, because it's a long way to
 * scroll past a hundred of them. */
function CardGrid({ children }: { children: ReactNode[] }) {
  const [all, setAll] = useState(false);
  return (
    <>
      <div
        className={cn(
          "grid grid-cols-1 gap-[14px] md:grid-cols-2",
          !all && "max-md:[&>:nth-child(n+9)]:hidden",
        )}
      >
        {children}
      </div>
      {!all && children.length > 8 && (
        <div className="pt-8 text-center md:hidden">
          <button
            onClick={() => setAll(true)}
            className={cn(button, "cursor-pointer")}
          >
            {resourcesContent.loadMore}
          </button>
        </div>
      )}
    </>
  );
}

const chipRow =
  "flex gap-[6px] max-md:-mx-gutter max-md:px-gutter max-md:max-w-[100vw] max-md:[scrollbar-width:none] max-md:overflow-x-auto md:flex-wrap";
const chip =
  "shrink-0 cursor-pointer rounded-full border-[1.5px] border-foreground px-3 py-[5px] font-sans text-[0.875rem] font-medium transition-all duration-150 max-md:min-h-11 md:text-[0.75rem] pointer-coarse:min-h-11";
const chipOn = "bg-foreground text-card";
const chipOff =
  "text-muted-foreground hover:border-primary hover:text-rust bg-transparent";
const search =
  "text-foreground placeholder:text-muted-foreground focus:border-primary bg-card w-full rounded-[10px] border-[1.5px] border-[rgba(59,35,20,0.08)] px-[14px] py-2 font-sans text-[0.8125rem] outline-none md:max-w-[280px] md:min-w-[200px] md:flex-1 pointer-coarse:min-h-11";

// Build the filter + initial view + place count for a location.
function deriveExplorerProps(location: Location, places: Place[]) {
  const filter = scopeOf(location);
  return {
    filter,
    initialViewState: {
      latitude: location.viewport.lat,
      longitude: location.viewport.lng,
      zoom: location.viewport.zoom,
    },
    livePlaceCount: filterPlaces(places, filter).length,
    areaFilterLabel:
      location.type === "country"
        ? "Regions"
        : location.type === "city"
          ? "Neighborhoods"
          : "Areas",
  };
}

export function LocationDetail({
  location,
  resources,
  places,
}: {
  location: Location;
  resources: EnrichedResource[];
  places: Place[];
}) {
  const [noteSearch, setNoteSearch] = useState("");
  const [activeNoteCategory, setActiveNoteCategory] = useState("All");
  const [resourceSearch, setResourceSearch] = useState("");
  const [activeResourceCategory, setActiveResourceCategory] = useState("All");

  const parent = location.parentSlug
    ? locations.find((l) => l.slug === location.parentSlug)
    : null;

  const explorer = useMemo(
    () => deriveExplorerProps(location, places),
    [location, places],
  );

  // Derive note categories from notes
  const noteCategories = useMemo(() => {
    if (location.notes.length === 0) return [];
    const cats = new Set(location.notes.map((n) => n.category));
    return ["All", ...cats];
  }, [location.notes]);

  const filteredNotes = useMemo(() => {
    let notes = location.notes;
    if (activeNoteCategory !== "All") {
      notes = notes.filter((n) => n.category === activeNoteCategory);
    }
    if (noteSearch.trim()) {
      const q = noteSearch.toLowerCase();
      notes = notes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.description.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q),
      );
    }
    return notes;
  }, [location.notes, activeNoteCategory, noteSearch]);

  const noteCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: location.notes.length };
    for (const note of location.notes) {
      counts[note.category] = (counts[note.category] ?? 0) + 1;
    }
    return counts;
  }, [location.notes]);

  // ── Resource derivations: same shape as notes, sourced from enriched JSON ──
  const resourceCategories = useMemo(() => {
    if (resources.length === 0) return [];
    const cats = new Set(resources.map((r) => r.category));
    return ["All", ...cats];
  }, [resources]);

  const filteredResources = useMemo(() => {
    let rs = resources;
    if (activeResourceCategory !== "All") {
      rs = rs.filter((r) => r.category === activeResourceCategory);
    }
    if (resourceSearch.trim()) {
      const q = resourceSearch.toLowerCase();
      rs = rs.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return rs;
  }, [resources, activeResourceCategory, resourceSearch]);

  const resourceCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: resources.length };
    for (const r of resources) {
      counts[r.category] = (counts[r.category] ?? 0) + 1;
    }
    return counts;
  }, [resources]);

  const metaEntries = Object.entries(location.meta);

  return (
    <div className="px-gutter pt-6 pb-16 wrap-anywhere lg:h-full lg:overflow-y-auto lg:px-12 lg:pt-9">
      {/* ── Header ── */}
      <div className="border-foreground mb-7 border-b-2 pb-5">
        {parent && (
          <div className="text-muted-foreground mb-2 text-[1rem] md:text-[0.8125rem]">
            <Link
              href={`/world/${parent.slug}`}
              className="text-rust underline underline-offset-4 max-md:-my-3 max-md:inline-block max-md:py-3 md:no-underline md:hover:underline pointer-coarse:-my-3 pointer-coarse:inline-block pointer-coarse:py-3"
            >
              {parent.name}
            </Link>
            {" / "}
            {location.name}
          </div>
        )}

        <h1 className="text-foreground mb-[10px] font-serif text-[2rem] font-black text-balance md:text-[2.625rem]">
          {location.name}
        </h1>

        <div className="flex flex-wrap gap-6 md:gap-8">
          {metaEntries.map(([label, value]) => (
            <div key={label}>
              <div className="text-muted-foreground mb-[2px] text-[0.875rem] md:text-[0.8125rem]">
                {label}
              </div>
              <div className="text-[1rem] md:text-[0.875rem]">
                {value.startsWith("http") || value === "#" ? (
                  <a
                    href={value === "#" ? undefined : value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-rust font-medium no-underline transition-opacity hover:opacity-70"
                  >
                    {label === "Photos" ? "View album →" : value}
                  </a>
                ) : (
                  value
                )}
              </div>
            </div>
          ))}
          {explorer.livePlaceCount > 0 && (
            <div>
              <div className="text-muted-foreground mb-[2px] text-[0.875rem] md:text-[0.8125rem]">
                Places
              </div>
              <div className="text-[1rem] md:font-mono md:text-[0.875rem]">
                {explorer.livePlaceCount}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Embedded explorer: map + filterable list, scoped to this location.
          `key` forces a clean remount when navigating between locations so
          internal state (selection, hover, area chip) doesn't bleed across.
          Hidden for locations with no places (resource-only countries). ── */}
      {explorer.livePlaceCount > 0 && (
        <div className="max-md:-mx-gutter roomy:h-[640px] mb-9 h-[min(640px,calc(100svh-4rem))] min-h-80 overflow-hidden border-[1.5px] border-[rgba(59,35,20,0.08)] max-md:border-x-0 md:rounded-2xl">
          <PlaceExplorer
            key={location.slug}
            places={places}
            initialFilter={explorer.filter}
            initialViewState={explorer.initialViewState}
            areaFilters={location.areaFilters}
            areaFilterLabel={explorer.areaFilterLabel}
            embedded
          />
        </div>
      )}

      {/* ── Notes section ── */}
      {location.notes.length > 0 && (
        <div>
          <div className="my-9 flex h-[6px] overflow-hidden rounded-[3px]">
            <div className="bg-foreground flex-1" />
            <div className="flex-1 bg-[#D4581A]" />
            <div className="flex-1 bg-[#E8941A]" />
            <div className="flex-1 bg-[#E8C95A]" />
          </div>
          <h2 className="mb-4 font-serif text-[1.5rem] font-bold">Notes</h2>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={noteSearch}
              onChange={(e) => setNoteSearch(e.target.value)}
              placeholder="Search notes..."
              aria-label="Search notes"
              className={search}
            />
            <div className={chipRow}>
              {noteCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveNoteCategory(cat)}
                  aria-pressed={activeNoteCategory === cat}
                  className={cn(
                    chip,
                    activeNoteCategory === cat ? chipOn : chipOff,
                  )}
                >
                  {categoryName(cat)}
                  <span className="ml-[3px] font-mono text-[0.75rem]">
                    {noteCategoryCounts[cat] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="text-muted-foreground mb-3 text-right font-mono text-[0.875rem] md:text-[0.75rem]">
            {filteredNotes.length}{" "}
            {filteredNotes.length === 1 ? "note" : "notes"}
          </div>

          {filteredNotes.length > 0 ? (
            <CardGrid>
              {filteredNotes.map((note, i) => (
                <LinkCard key={i} item={note} />
              ))}
            </CardGrid>
          ) : (
            <div className="text-muted-foreground py-12 text-center text-[0.875rem] italic">
              No notes found
            </div>
          )}
        </div>
      )}

      {/* ── Reading & References: enriched resources tagged with this location ── */}
      {resources.length > 0 && (
        <>
          <div className="my-9 flex h-[6px] overflow-hidden rounded-[3px]">
            <div className="bg-foreground flex-1" />
            <div className="flex-1 bg-[#D4581A]" />
            <div className="flex-1 bg-[#E8941A]" />
            <div className="flex-1 bg-[#E8C95A]" />
          </div>

          <div>
            <h2 className="mb-4 font-serif text-[1.5rem] font-bold">
              Reading &amp; References
            </h2>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={resourceSearch}
                onChange={(e) => setResourceSearch(e.target.value)}
                placeholder="Search resources..."
                aria-label="Search resources"
                className={search}
              />
              <div className={chipRow}>
                {resourceCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveResourceCategory(cat)}
                    aria-pressed={activeResourceCategory === cat}
                    className={cn(
                      chip,
                      activeResourceCategory === cat ? chipOn : chipOff,
                    )}
                  >
                    {categoryName(cat)}
                    <span className="ml-[3px] font-mono text-[0.75rem]">
                      {resourceCategoryCounts[cat] ?? 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="text-muted-foreground mb-3 text-right font-mono text-[0.875rem] md:text-[0.75rem]">
              {filteredResources.length}{" "}
              {filteredResources.length === 1 ? "resource" : "resources"}
            </div>

            {filteredResources.length > 0 ? (
              <CardGrid>
                {filteredResources.map((r) => (
                  <LinkCard
                    key={r.id}
                    item={r}
                    onTopicClick={setResourceSearch}
                  />
                ))}
              </CardGrid>
            ) : (
              <div className="text-muted-foreground py-12 text-center text-[0.875rem] italic">
                No resources match this filter
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
