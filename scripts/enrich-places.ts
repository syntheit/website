/**
 * Turn the raw resolved places and lists into the dataset the site uses:
 *   - country from the end of the address, else from the coordinates
 *   - category, status and tags from list-mapping.ts
 *   - only places the publish rules allow, with only the fields the site needs
 *
 * Reads:  $WORLD_SOURCE_DIR (see source-dir.ts), plus the admin's edits in
 *         public/data/world (overrides.json, list-overrides.json, ...)
 * Writes: public/data/world/places.json, lists.json, index.json
 *
 * Run: WORLD_SOURCE_DIR=... npx tsx scripts/enrich-places.ts [--dry-run]
 */

import { createHash } from "node:crypto";
import { readFile, writeFile } from "fs/promises";
import { LIST_MAPPING, STATUS_RANK, CATEGORY_SPECIFICITY, type ListMeta } from "./list-mapping";
import { loadPublishRules, readSource } from "./source-dir";

// Single source of truth for the override schema + merge logic.
import type { PlaceOverride } from "../src/lib/admin/override.ts";
import type {
  ListOverride,
  CustomList,
} from "../src/lib/admin/list-override.ts";

async function readJsonFile<T>(path: string): Promise<T | null> {
  try {
    return JSON.parse(await readFile(path, "utf-8")) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

/**
 * Apply an override on top of the auto-derived enrich shape. Same projection
 * rules as src/lib/admin/override.ts#applyOverride but typed against
 * EnrichedPlace (which carries pipeline-only fields like `scopes`).
 */
function applyOverrideToEnriched(
  base: EnrichedPlace,
  ov: PlaceOverride | undefined,
): EnrichedPlace {
  if (!ov) return base;
  const baseTags = base.tags.filter((t) => !ov.suppressedTags?.includes(t));
  const tags = Array.from(new Set([...baseTags, ...(ov.extraTags ?? [])]));
  const categories =
    ov.customCategories && ov.customCategories.length > 0
      ? ov.customCategories
      : base.categories;
  const baseListIds = base.listIds.filter(
    (l) => !ov.removedLists?.includes(l),
  );
  const listIds = Array.from(
    new Set([...baseListIds, ...(ov.addedLists ?? [])]),
  );
  return {
    ...base,
    name: ov.customName ?? base.name,
    category: categories[0] ?? base.category,
    categories,
    status: ov.statusOverride ?? base.status,
    tags,
    listIds,
    publicByDefault: ov.publicByDefault ?? base.publicByDefault,
    note: ov.note,
    rating: ov.rating,
    lastVisited: ov.lastVisited,
    culture: ov.culture ?? base.culture,
    access: ov.access ?? base.access,
    contacts: ov.contacts ?? base.contacts,
    internalNote: ov.internalNote,
    updatedAt: ov.updatedAt,
  };
}

// ── Types ───────────────────────────────────────────────────────────────

interface RawPlace {
  id: string;
  ftid: string;
  name: string;
  title: string;
  lat: number;
  lng: number;
  address?: string;
  countryHint?: string;
  googleMapsUrl: string;
  listIds: string[];
  takeoutNotes: string[];
}

interface RawList {
  id: string;
  label: string;
  placeCount: number;
  placeIds: string[];
}

interface EnrichedPlace {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address?: string;
  country: string;             // slug, e.g. "argentina" or "unknown"
  category?: string;            // primary category (most specific)
  categories: string[];         // all categories this place's lists confer
  status: "visited" | "want-to-go" | "favorite" | "unknown";
  tags: string[];
  googleMapsUrl: string;
  listIds: string[];
  publicByDefault?: boolean;
  note?: string;               // hand-written blurb (from overrides)
  rating?: number;             // 1-5 (from overrides)
  lastVisited?: string;        // YYYY-MM (from overrides)
  culture?: string;            // culture/cuisine slug (from overrides), public
  access?: "walk-in" | "message" | "delivery" | "appointment"; // (from overrides), public
  contacts?: { telegram?: string; instagram?: string; googleMaps?: string }; // (from overrides), public
  internalNote?: string;       // admin-only, never read by public render
  updatedAt?: string;          // ISO timestamp of last admin edit
}

// ── Country derivation ──────────────────────────────────────────────────

// Map of country-name-as-it-appears-in-address → slug we use internally.
// Multiple keys allowed for aliases (USA / United States).
const COUNTRY_NAME_TO_SLUG: Record<string, string> = {
  "Argentina": "argentina",
  "Brazil": "brazil",
  "Brasil": "brazil",
  "Uruguay": "uruguay",
  "Paraguay": "paraguay",
  "Bolivia": "bolivia",
  "Chile": "chile",
  "Colombia": "colombia",
  "Peru": "peru",
  "Perú": "peru",
  "Ecuador": "ecuador",
  "El Salvador": "el-salvador",
  "Mexico": "mexico",
  "México": "mexico",
  "Canada": "canada",
  "USA": "united-states",
  "United States": "united-states",
  "Hungary": "hungary",
  "Magyarország": "hungary",
  "Belgium": "belgium",
  "België": "belgium",
  "Belgique": "belgium",
  "Poland": "poland",
  "Polska": "poland",
  "Czechia": "czechia",
  "Česko": "czechia",
  "Czech Republic": "czechia",
  "Slovakia": "slovakia",
  "Slovensko": "slovakia",
  "Austria": "austria",
  "Österreich": "austria",
  "Germany": "germany",
  "Deutschland": "germany",
  "Moldova": "moldova",
  "France": "france",
  "United Kingdom": "united-kingdom",
  "UK": "united-kingdom",
  "England": "united-kingdom",
  "Scotland": "united-kingdom",
  "Wales": "united-kingdom",
  "Northern Ireland": "united-kingdom",
  "Netherlands": "netherlands",
  "Nederland": "netherlands",
  "Switzerland": "switzerland",
  "Schweiz": "switzerland",
  "Suisse": "switzerland",
  "Sweden": "sweden",
  "Sverige": "sweden",
  "Norway": "norway",
  "Norge": "norway",
  "Romania": "romania",
  "România": "romania",
  "North Macedonia": "north-macedonia",
  "Turkey": "turkey",
  "Türkiye": "turkey",
  "China": "china",
  "Japan": "japan",
  "Thailand": "thailand",
  "India": "india",
  "Russia": "russia",
  "Россия": "russia",
  "Kazakhstan": "kazakhstan",
  "Kyrgyzstan": "kyrgyzstan",
  "Tajikistan": "tajikistan",
  "Uzbekistan": "uzbekistan",
  "Armenia": "armenia",
  "Yemen": "yemen",
  "Iraq": "iraq",
  "Iran": "iran",
  "Pakistan": "pakistan",
  "Australia": "australia",
  "South Africa": "south-africa",
  "Kenya": "kenya",
  "Madagascar": "madagascar",
  "Uganda": "uganda",
  "Jamaica": "jamaica",
  "Georgia": "georgia",
  "Morocco": "morocco",
  "Maroc": "morocco",
  "Indonesia": "indonesia",
  "Italy": "italy",
  "Italia": "italy",
  "Spain": "spain",
  "España": "spain",
  "Portugal": "portugal",
  "Greece": "greece",
  "Ελλάδα": "greece",
  "Vietnam": "vietnam",
  "Việt Nam": "vietnam",
  "South Korea": "south-korea",
  "Republic of Korea": "south-korea",
  "Korea": "south-korea",
  "Ukraine": "ukraine",
  "Україна": "ukraine",
  "Andorra": "andorra",
};

// Country names in the border file that differ from the names above.
const BORDER_NAME_TO_SLUG: Record<string, string> = {
  "Czech Republic": "czechia",
  "Russian Federation": "russia",
  "Republic of Korea": "south-korea",
  "Dem. Rep. Korea": "north-korea",
};

type Ring = [number, number][];

interface Border {
  slug: string;
  rings: Ring[];
  box: [number, number, number, number];
}

const BORDERS: Border[] = readSource<{ name: string; polys: Ring[][] }[]>(
  "data",
  "countries.json",
).flatMap(({ name, polys }) => {
  const slug =
    BORDER_NAME_TO_SLUG[name] ??
    COUNTRY_NAME_TO_SLUG[name] ??
    name.toLowerCase().replace(/[^a-z]+/g, "-");
  return polys.map((rings) => {
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const [x, y] of rings[0]!) {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
    return { slug, rings, box: [x0, y0, x1, y1] as Border["box"] };
  });
});

// The last part of a Google address that is exactly a country name. Only the
// end counts: streets are often named after countries.
function countryFromAddress(address: string): string | undefined {
  const parts = address
    .split(",")
    .map((s) => s.replace(/[\d-]+$/, "").trim())
    .filter(Boolean);
  if (/\b[A-Z]{2}\s+\d{5}(-\d{4})?$/.test(address)) return "united-states";
  for (const part of parts.slice(-2).reverse()) {
    const slug = COUNTRY_NAME_TO_SLUG[part];
    if (slug) return slug;
  }
  return undefined;
}

function insideRing(lng: number, lat: number, ring: Ring): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]!;
    const [xj, yj] = ring[j]!;
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

// Coastal pins can fall just outside the outline, so fall back to the nearest
// border point within about 50 km.
function countryFromCoords(lat: number, lng: number): string | undefined {
  for (const { slug, rings, box } of BORDERS) {
    if (lng < box[0] || lat < box[1] || lng > box[2] || lat > box[3]) continue;
    if (
      insideRing(lng, lat, rings[0]!) &&
      !rings.slice(1).some((hole) => insideRing(lng, lat, hole))
    ) {
      return slug;
    }
  }
  let best: { slug: string; d: number } | undefined;
  const kx = Math.cos((lat * Math.PI) / 180);
  for (const { slug, rings, box } of BORDERS) {
    if (lng < box[0] - 1 || lat < box[1] - 1 || lng > box[2] + 1 || lat > box[3] + 1) continue;
    for (const [x, y] of rings[0]!) {
      const d = Math.hypot((x - lng) * kx, y - lat);
      if (d < 0.45 && (!best || d < best.d)) best = { slug, d };
    }
  }
  return best?.slug;
}

function deriveCountry(p: RawPlace): string {
  return (
    (p.address ? countryFromAddress(p.address) : undefined) ??
    countryFromCoords(p.lat, p.lng) ??
    "unknown"
  );
}

// ── Published ids and links ─────────────────────────────────────────────

function publicId(rawId: string): string {
  return `p_${createHash("sha256").update(rawId).digest("hex").slice(0, 12)}`;
}

// A plain Google Maps search. The exported links carry Google's own place ids.
function mapsUrl(p: RawPlace): string {
  const query = p.address ? `${p.name}, ${p.address}` : `${p.lat},${p.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// ── List → semantic resolution ──────────────────────────────────────────

function aggregateFromLists(
  listIds: string[],
  mapping: Record<string, ListMeta>,
): {
  category?: string;
  categories: string[];
  status?: "visited" | "want-to-go" | "favorite";
  tags: string[];
} {
  const tags = new Set<string>();
  const categories = new Set<string>();
  let category: string | undefined;
  let categoryRank = -1;
  let status: ListMeta["status"] | undefined;
  let statusRank = -1;

  for (const lid of listIds) {
    const meta = mapping[lid];
    if (!meta) continue;

    // Category — track all + pick most specific as primary.
    if (meta.category) {
      categories.add(meta.category);
      const rank = CATEGORY_SPECIFICITY[meta.category] ?? 5;
      if (rank > categoryRank) {
        category = meta.category;
        categoryRank = rank;
      }
    }

    // Status — most committed wins (visited > favorite > want-to-go).
    if (meta.status) {
      const rank = STATUS_RANK[meta.status];
      if (rank > statusRank) {
        status = meta.status;
        statusRank = rank;
      }
    }

    // Tags — union
    for (const t of meta.tags ?? []) tags.add(t);
  }

  return {
    category,
    categories: [...categories],
    status,
    tags: [...tags],
  };
}

// ── Main ────────────────────────────────────────────────────────────────

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const rules = loadPublishRules();
  const places = readSource<RawPlace[]>("raw", "_raw-places.json");
  const lists = readSource<RawList[]>("raw", "_raw-lists.json");
  const mapping: Record<string, ListMeta> = { ...LIST_MAPPING, ...rules.lists };

  const [overridesRaw, overridesLegacyRaw, listOverridesRaw, customListsRaw] =
    await Promise.all([
      readJsonFile<Record<string, unknown>>("public/data/world/overrides.json"),
      readJsonFile<Record<string, unknown>>("public/data/world/notes.json"),
      readJsonFile<Record<string, ListOverride>>(
        "public/data/world/list-overrides.json",
      ),
      readJsonFile<Record<string, CustomList>>(
        "public/data/world/custom-lists.json",
      ),
    ]);

  const overridesSrc = overridesRaw ?? overridesLegacyRaw ?? {};
  const overrides = Object.fromEntries(
    Object.entries(overridesSrc).filter(([k]) => !k.startsWith("_")),
  ) as Record<string, PlaceOverride>;
  const listOverrides = listOverridesRaw ?? {};
  const customLists = customListsRaw ?? {};

  console.log(
    `Reading ${places.length} places from ${lists.length} lists, ` +
      `${Object.keys(overrides).length} place overrides, ` +
      `${Object.keys(listOverrides).length} list overrides, ` +
      `${Object.keys(customLists).length} custom lists`,
  );

  // 1. Every list needs an entry, so a new one can't slip through unnoticed.
  const excludedLists = new Set(rules.excludeLists);
  const unmapped = lists
    .map((l) => l.id)
    .filter((id) => !mapping[id] && !excludedLists.has(id));
  if (unmapped.length > 0) {
    throw new Error(`Lists without a mapping: ${unmapped.join(", ")}`);
  }

  // 2. Apply the publish rules, then enrich what's left.
  const approved = new Set(rules.approved);
  const excluded = new Set(Object.values(rules.groups).flat());
  const published: EnrichedPlace[] = [];
  let unreviewed = 0;
  for (const p of places) {
    if (excluded.has(p.id) || p.listIds.some((l) => excludedLists.has(l))) continue;
    if (!approved.has(p.id)) {
      unreviewed++;
      continue;
    }
    const id = publicId(p.id);
    const ov = overrides[id];
    if (ov?.hidden) continue;

    const agg = aggregateFromLists(p.listIds, mapping);
    const enriched = applyOverrideToEnriched(
      {
        id,
        name: p.name,
        lat: p.lat,
        lng: p.lng,
        address: p.address,
        country: deriveCountry(p),
        category: agg.category,
        categories: agg.categories,
        status: agg.status ?? "unknown",
        tags: agg.tags,
        googleMapsUrl: mapsUrl(p),
        listIds: p.listIds,
      },
      ov,
    );
    if (enriched.publicByDefault === false) continue;
    published.push(enriched);
  }
  if (new Set(published.map((p) => p.id)).size !== published.length) {
    throw new Error("Two places share a published id.");
  }
  console.log(`\nPublishing ${published.length} places.`);
  if (unreviewed > 0) {
    console.log(`${unreviewed} new places are not approved yet and were left out.`);
  }

  // 3. Stats
  const byCountry = new Map<string, number>();
  for (const p of published) byCountry.set(p.country, (byCountry.get(p.country) ?? 0) + 1);
  const byCategory = new Map<string | undefined, number>();
  for (const p of published) byCategory.set(p.category, (byCategory.get(p.category) ?? 0) + 1);
  const byStatus = new Map<string, number>();
  for (const p of published) byStatus.set(p.status, (byStatus.get(p.status) ?? 0) + 1);

  console.log("\n=== Country distribution (after fix) ===");
  const countrySorted = [...byCountry.entries()].sort((a, b) => b[1] - a[1]);
  for (const [c, n] of countrySorted) {
    console.log(`  ${String(n).padStart(4)}  ${c}`);
  }

  console.log("\n=== Category distribution ===");
  const catSorted = [...byCategory.entries()].sort((a, b) => b[1] - a[1]);
  for (const [c, n] of catSorted) {
    console.log(`  ${String(n).padStart(4)}  ${c ?? "(uncategorized)"}`);
  }

  console.log("\n=== Status distribution ===");
  for (const [s, n] of byStatus) {
    console.log(`  ${String(n).padStart(4)}  ${s}`);
  }

  // Per-country index
  const byCountryIdx: Record<string, string[]> = {};
  for (const p of published) {
    const arr = byCountryIdx[p.country] ?? [];
    arr.push(p.id);
    byCountryIdx[p.country] = arr;
  }

  const memberPlaceIds = new Map<string, string[]>();
  for (const p of published) {
    for (const lid of p.listIds) {
      const arr = memberPlaceIds.get(lid) ?? [];
      arr.push(p.id);
      memberPlaceIds.set(lid, arr);
    }
  }

  const autoListsMerged = lists
    .map((l) => {
      const meta = mapping[l.id];
      const ov = listOverrides[l.id];
      if (ov?.hidden) return null;
      const placeIds = memberPlaceIds.get(l.id) ?? [];
      if (placeIds.length === 0) return null;
      return {
        id: l.id,
        label: ov?.label ?? meta?.label ?? l.label,
        category: ov?.category ?? meta?.category,
        status: ov?.status ?? meta?.status,
        scope: ov?.scope ?? meta?.scope,
        tags: ov?.tags,
        custom: false,
        placeCount: placeIds.length,
        placeIds,
      };
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);

  const customListsMerged = Object.values(customLists).map((cl) => {
    const placeIds = memberPlaceIds.get(cl.id) ?? [];
    return {
      id: cl.id,
      label: cl.label,
      category: cl.category,
      status: cl.status,
      scope: cl.scope,
      tags: cl.tags,
      custom: true,
      placeCount: placeIds.length,
      placeIds,
    };
  });

  const enrichedLists = [...autoListsMerged, ...customListsMerged];

  console.log(`\nLists kept: ${enrichedLists.length} / ${lists.length}`);

  // 4. Write outputs. internalNote and updatedAt are for the admin only.
  const sanitized = published.map(
    ({ internalNote: _note, updatedAt: _date, publicByDefault: _public, ...p }) => p,
  );
  const index = {
    totalPlaces: published.length,
    byCountry: Object.fromEntries(countrySorted),
    byCategory: Object.fromEntries(
      catSorted.map(([k, v]) => [k ?? "_uncategorized", v]),
    ),
    byStatus: Object.fromEntries(byStatus),
    countryToPlaceIds: byCountryIdx,
  };
  if (dryRun) {
    console.log("\nDry run, nothing written.");
    return;
  }
  const outputs = { places: sanitized, lists: enrichedLists, index };
  for (const [name, data] of Object.entries(outputs)) {
    await writeFile(`public/data/world/${name}.json`, JSON.stringify(data, null, 2));
  }
  console.log("\nWrote places.json, lists.json and index.json to public/data/world.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
