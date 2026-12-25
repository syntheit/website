/**
 * The map pipeline works from a folder kept outside this repo. Point
 * $WORLD_SOURCE_DIR at it. It holds:
 *
 *   raw/_raw-places.json, raw/_raw-lists.json   output of resolve-places.ts
 *   cache/                                      resumable script caches
 *   data/countries.json                         country borders (see below)
 *   world-exclusions.json                       what may be published
 *
 * data/countries.json is Natural Earth 10m admin-0, reduced to
 * [{ name, polys }], where polys is a GeoJSON MultiPolygon coordinate array:
 * https://github.com/nvkelso/natural-earth-vector
 *
 * Every script stops with an error when the folder or a file in it is missing.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { ListMeta } from "./list-mapping";

export interface PublishRules {
  /** Raw place ids that may be published. Anything not listed stays out. */
  approved: string[];
  /** Raw place ids that stay out even when approved, by group. */
  groups: Record<string, string[]>;
  /** List ids whose places stay out. */
  excludeLists: string[];
  /** Metadata for lists that aren't in list-mapping.ts. */
  lists: Record<string, ListMeta>;
}

export function sourceDir(): string {
  const dir = process.env.WORLD_SOURCE_DIR;
  if (!dir) {
    throw new Error("WORLD_SOURCE_DIR is not set. See scripts/source-dir.ts.");
  }
  if (!existsSync(dir)) {
    throw new Error("WORLD_SOURCE_DIR does not exist.");
  }
  return dir;
}

export function sourcePath(...parts: string[]): string {
  return join(sourceDir(), ...parts);
}

export function readSource<T>(...parts: string[]): T {
  const path = sourcePath(...parts);
  if (!existsSync(path)) {
    throw new Error(`Missing ${join(...parts)} in WORLD_SOURCE_DIR.`);
  }
  return JSON.parse(readFileSync(path, "utf-8")) as T;
}

export function loadPublishRules(): PublishRules {
  const rules = readSource<Partial<PublishRules>>("world-exclusions.json");
  if (
    !Array.isArray(rules.approved) ||
    rules.approved.length === 0 ||
    !Array.isArray(rules.excludeLists) ||
    !rules.groups ||
    !Object.values(rules.groups).every(Array.isArray)
  ) {
    throw new Error("world-exclusions.json is incomplete.");
  }
  return {
    approved: rules.approved,
    groups: rules.groups,
    excludeLists: rules.excludeLists,
    lists: rules.lists ?? {},
  };
}
