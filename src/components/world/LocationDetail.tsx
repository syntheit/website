"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ExternalLink, Copy, Check } from "lucide-react";
import { type Location, type NoteEntry, locations } from "@/data/world-data";
import {
  WORLD_INDEX,
  bboxFromViewport,
  countPlacesInBbox,
} from "@/lib/world-places";
import { PlaceExplorer } from "./PlaceExplorer";
import type { Place, PlaceFilter } from "@/types/world";
import type { EnrichedResource } from "@/lib/resources";

function NoteCard({ note }: { note: NoteEntry }) {
  const [copied, setCopied] = useState(false);

  const displayUrl = note.url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(note.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="flex flex-col rounded-xl border-[1.5px] border-[rgba(59,35,20,0.08)] bg-[#F5EBD9] p-5 transition-all duration-200 hover:-translate-y-[3px] hover:border-[#D4581A] hover:shadow-[0_8px_24px_rgba(59,35,20,0.08)]">
      <span className="mb-[10px] inline-block self-start rounded bg-[rgba(212,88,26,0.08)] px-2 py-[3px] text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
        {note.category}
      </span>
      <h3 className="mb-[6px] font-serif text-[15px] leading-[1.3] font-bold">
        {note.title}
      </h3>
      <p className="mb-[10px] text-[13px] leading-[1.55] text-[#7A5C42]">
        {note.description}
      </p>
      <div className="mt-auto flex items-center gap-[6px] border-t border-[rgba(59,35,20,0.06)] pt-[10px] text-[11px] text-[#7A5C42]">
        <a
          href={note.url}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate text-[11px] text-[#D4581A] no-underline hover:underline"
        >
          {displayUrl}
        </a>
        <div className="-my-3 -mr-3 ml-auto flex shrink-0">
          <button
            onClick={copyUrl}
            className="flex size-11 cursor-pointer items-center justify-center text-[#7A5C42] transition-colors hover:text-[#D4581A]"
            aria-label={`Copy link: ${note.title}`}
          >
            {copied ? (
              <Check className="h-3 w-3 text-green-600" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
          <a
            href={note.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-11 items-center justify-center text-[#7A5C42] transition-colors hover:text-[#D4581A]"
            aria-label={`Open link: ${note.title}`}
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

function ResourceCard({
  resource,
  onTopicClick,
}: {
  resource: EnrichedResource;
  onTopicClick?: (topic: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const displayUrl = resource.url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(resource.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="flex flex-col rounded-xl border-[1.5px] border-[rgba(59,35,20,0.08)] bg-[#F5EBD9] p-5 transition-all duration-200 hover:-translate-y-[3px] hover:border-[#D4581A] hover:shadow-[0_8px_24px_rgba(59,35,20,0.08)]">
      <span className="mb-[10px] inline-block self-start rounded bg-[rgba(212,88,26,0.08)] px-2 py-[3px] text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
        {resource.category}
      </span>
      <h3 className="mb-[6px] font-serif text-[15px] leading-[1.3] font-bold">
        {resource.title}
      </h3>
      <p className="mb-[10px] text-[13px] leading-[1.55] text-[#7A5C42]">
        {resource.description}
      </p>
      {resource.topics.length > 0 && (
        <div className="mb-[10px] flex flex-wrap gap-[5px]">
          {resource.topics.slice(0, 5).map((t) =>
            onTopicClick ? (
              <button
                key={t}
                onClick={() => onTopicClick(t)}
                className="cursor-pointer rounded-full bg-[rgba(59,35,20,0.06)] px-[7px] py-[2px] font-mono text-[10px] text-[#7A5C42] transition-colors hover:bg-[rgba(212,88,26,0.15)] hover:text-[#D4581A]"
              >
                {t}
              </button>
            ) : (
              <span
                key={t}
                className="rounded-full bg-[rgba(59,35,20,0.06)] px-[7px] py-[2px] font-mono text-[10px] text-[#7A5C42]"
              >
                {t}
              </span>
            ),
          )}
        </div>
      )}
      <div className="mt-auto flex items-center gap-[6px] border-t border-[rgba(59,35,20,0.06)] pt-[10px] text-[11px] text-[#7A5C42]">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate text-[11px] text-[#D4581A] no-underline hover:underline"
        >
          {displayUrl}
        </a>
        <div className="-my-3 -mr-3 ml-auto flex shrink-0">
          <button
            onClick={copyUrl}
            className="flex size-11 cursor-pointer items-center justify-center text-[#7A5C42] transition-colors hover:text-[#D4581A]"
            aria-label={`Copy link: ${resource.title}`}
          >
            {copied ? (
              <Check className="h-3 w-3 text-green-600" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-11 items-center justify-center text-[#7A5C42] transition-colors hover:text-[#D4581A]"
            aria-label={`Open link: ${resource.title}`}
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

// Build the filter + initial view + live place count for a location.
function deriveExplorerProps(location: Location): {
  filter: PlaceFilter;
  initialViewState: { latitude: number; longitude: number; zoom: number };
  livePlaceCount: number;
  areaFilterLabel: string;
} {
  const initialViewState = {
    latitude: location.viewport.lat,
    longitude: location.viewport.lng,
    zoom: location.viewport.zoom,
  };
  if (location.type === "country") {
    return {
      filter: { country: location.slug },
      initialViewState,
      livePlaceCount: WORLD_INDEX.byCountry[location.slug] ?? 0,
      areaFilterLabel: "Regions",
    };
  }
  // city or region: bbox-filter based on viewport
  const bbox = bboxFromViewport(location.viewport);
  return {
    filter: { bbox },
    initialViewState,
    livePlaceCount: countPlacesInBbox(bbox),
    areaFilterLabel: location.type === "city" ? "Neighborhoods" : "Areas",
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

  const explorer = useMemo(() => deriveExplorerProps(location), [location]);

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
    <div className="h-full overflow-y-auto px-6 py-9 pb-16 md:px-12">
      {/* ── Header ── */}
      <div className="mb-7 border-b-2 border-[#3B2314] pb-5">
        {parent && (
          <div className="mb-2 text-[13px] text-[#7A5C42]">
            <Link
              href={`/world/${parent.slug}`}
              className="text-[#D4581A] no-underline hover:underline"
            >
              {parent.name}
            </Link>
            {" / "}
            {location.name}
          </div>
        )}

        <h1 className="mb-[10px] font-serif text-[32px] font-black text-[#3B2314] md:text-[42px]">
          {location.name}
        </h1>

        <div className="flex flex-wrap gap-6 md:gap-8">
          {metaEntries.map(([label, value]) => (
            <div key={label}>
              <div className="mb-[2px] text-[11px] font-semibold tracking-[1px] text-[#D4581A] uppercase">
                {label}
              </div>
              <div className="text-[14px]">
                {value.startsWith("http") || value === "#" ? (
                  <a
                    href={value === "#" ? undefined : value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#D4581A] no-underline transition-opacity hover:opacity-70"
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
              <div className="mb-[2px] text-[11px] font-semibold tracking-[1px] text-[#D4581A] uppercase">
                Places
              </div>
              <div className="font-mono text-[14px]">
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
        <div className="mb-9 h-[640px] overflow-hidden rounded-2xl border-[1.5px] border-[rgba(59,35,20,0.08)]">
          <PlaceExplorer
            key={location.slug}
            places={places}
            initialFilter={explorer.filter}
            initialViewState={explorer.initialViewState}
            areaFilters={location.areaFilters}
            areaFilterLabel={explorer.areaFilterLabel}
          />
        </div>
      )}

      {/* ── Notes section ── */}
      {location.notes.length > 0 && (
        <div>
          <div className="my-9 flex h-[6px] overflow-hidden rounded-[3px]">
            <div className="flex-1 bg-[#3B2314]" />
            <div className="flex-1 bg-[#D4581A]" />
            <div className="flex-1 bg-[#E8941A]" />
            <div className="flex-1 bg-[#E8C95A]" />
          </div>
          <h2 className="mb-4 font-serif text-[24px] font-bold">Notes</h2>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={noteSearch}
              onChange={(e) => setNoteSearch(e.target.value)}
              placeholder="Search notes..."
              className="max-w-[280px] flex-1 rounded-[10px] border-[1.5px] border-[rgba(59,35,20,0.08)] bg-[#F5EBD9] px-[14px] py-2 font-sans text-[13px] text-[#3B2314] outline-none placeholder:text-[#7A5C42] focus:border-[#D4581A]"
            />
            <div className="flex flex-wrap gap-[6px]">
              {noteCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveNoteCategory(cat)}
                  className={`cursor-pointer rounded-full border-[1.5px] px-3 py-[5px] font-sans text-[12px] font-medium transition-all duration-150 ${
                    activeNoteCategory === cat
                      ? "border-[#3B2314] bg-[#3B2314] text-[#F5EBD9]"
                      : "border-[#3B2314] bg-transparent text-[#7A5C42] hover:border-[#D4581A] hover:text-[#D4581A]"
                  }`}
                >
                  {cat}
                  <span className="ml-[3px] font-mono text-[10px] opacity-70">
                    {noteCategoryCounts[cat] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3 text-right font-mono text-[11px] text-[#7A5C42]">
            {filteredNotes.length}{" "}
            {filteredNotes.length === 1 ? "note" : "notes"}
          </div>

          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
              {filteredNotes.map((note, i) => (
                <NoteCard key={i} note={note} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-[14px] text-[#7A5C42] italic">
              No notes found
            </div>
          )}
        </div>
      )}

      {/* ── Reading & References: enriched resources tagged with this location ── */}
      {resources.length > 0 && (
        <>
          <div className="my-9 flex h-[6px] overflow-hidden rounded-[3px]">
            <div className="flex-1 bg-[#3B2314]" />
            <div className="flex-1 bg-[#D4581A]" />
            <div className="flex-1 bg-[#E8941A]" />
            <div className="flex-1 bg-[#E8C95A]" />
          </div>

          <div>
            <h2 className="mb-4 font-serif text-[24px] font-bold">
              Reading &amp; References
            </h2>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={resourceSearch}
                onChange={(e) => setResourceSearch(e.target.value)}
                placeholder="Search resources..."
                className="max-w-[280px] flex-1 rounded-[10px] border-[1.5px] border-[rgba(59,35,20,0.08)] bg-[#F5EBD9] px-[14px] py-2 font-sans text-[13px] text-[#3B2314] outline-none placeholder:text-[#7A5C42] focus:border-[#D4581A]"
              />
              <div className="flex flex-wrap gap-[6px]">
                {resourceCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveResourceCategory(cat)}
                    className={`cursor-pointer rounded-full border-[1.5px] px-3 py-[5px] font-sans text-[12px] font-medium transition-all duration-150 ${
                      activeResourceCategory === cat
                        ? "border-[#3B2314] bg-[#3B2314] text-[#F5EBD9]"
                        : "border-[#3B2314] bg-transparent text-[#7A5C42] hover:border-[#D4581A] hover:text-[#D4581A]"
                    }`}
                  >
                    {cat}
                    <span className="ml-[3px] font-mono text-[10px] opacity-70">
                      {resourceCategoryCounts[cat] ?? 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3 text-right font-mono text-[11px] text-[#7A5C42]">
              {filteredResources.length}{" "}
              {filteredResources.length === 1 ? "resource" : "resources"}
            </div>

            {filteredResources.length > 0 ? (
              <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
                {filteredResources.map((r) => (
                  <ResourceCard
                    key={r.id}
                    resource={r}
                    onTopicClick={(t) => setResourceSearch(t)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-[14px] text-[#7A5C42] italic">
                No resources match this filter
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
