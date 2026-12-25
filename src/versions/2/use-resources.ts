import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ALL_RESOURCES, type EnrichedResource } from "@/lib/resources";

export type { EnrichedResource as Resource };

const NAMES: Record<string, string> = {
  all: "All resources",
  wikipedia: "Wikipedia",
  articles: "Articles",
  technology: "Technology",
  youtube: "YouTube",
  travel: "Travel",
  coding: "Coding",
  languages: "Languages",
  geography: "Geography",
  business: "Business",
  history: "History",
  games: "Games",
  podcasts: "Podcasts",
  health: "Health",
  random: "Random",
};

export const categoryName = (id: string) => NAMES[id] ?? id;

const STEP = 24;
const QUALITY = { high: 0, medium: 1, low: 2 };

/** Good ones first, and in a different order on every visit. */
function shuffled(seed: number) {
  const key = ({ id }: EnrichedResource) => {
    let hash = seed;
    for (const char of id) hash = ((hash << 5) - hash + char.charCodeAt(0)) | 0;
    return hash >>> 0;
  };
  return ALL_RESOURCES.map((r) => ({ r, q: QUALITY[r.quality], k: key(r) }))
    .sort((a, b) => a.q - b.q || a.k - b.k)
    .map(({ r }) => r);
}

/** Without accents or case, so "fordlandia" finds Fordlândia. */
const plain = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const HAYSTACKS = new Map(
  ALL_RESOURCES.map((r) => [
    r.id,
    plain(
      [
        r.title,
        r.description,
        categoryName(r.category),
        r.url,
        ...r.topics,
        ...r.topics.map((t) => t.replaceAll("-", " ")),
      ].join("\n"),
    ),
  ]),
);

export function useResources() {
  const [category, setCategoryState] = useState("all");
  const [query, setQueryState] = useState("");
  const [shown, setShown] = useState(STEP);
  const [seed, setSeed] = useState(1);
  const search = plain(useDeferredValue(query).trim());

  // After hydration: the order is random and the category comes from the hash.
  useEffect(() => {
    setSeed(Math.floor(Math.random() * 0x7fffffff) || 1);
    const hash = window.location.hash.slice(1);
    if (hash in NAMES) setCategoryState(hash);
  }, []);

  const sorted = useMemo(() => shuffled(seed), [seed]);
  const matches = useMemo(
    () =>
      search === ""
        ? sorted
        : sorted.filter((r) => HAYSTACKS.get(r.id)?.includes(search)),
    [search, sorted],
  );
  const counts = useMemo(() => {
    const result: Record<string, number> = { all: matches.length };
    for (const r of matches) result[r.category] = (result[r.category] ?? 0) + 1;
    return result;
  }, [matches]);
  const results = useMemo(
    () =>
      category === "all"
        ? matches
        : matches.filter((r) => r.category === category),
    [category, matches],
  );

  return {
    category,
    query,
    counts,
    results,
    shown,
    /** Nothing searched or chosen yet. */
    isStart: category === "all" && search === "",
    setCategory: (next: string) => {
      setCategoryState(next);
      setShown(STEP);
      const { pathname, search: params } = window.location;
      window.history.replaceState(
        null,
        "",
        pathname + params + (next === "all" ? "" : `#${next}`),
      );
    },
    setQuery: (next: string) => {
      setQueryState(next);
      setShown(STEP);
    },
    showMore: () => setShown((n) => n + STEP),
  };
}
