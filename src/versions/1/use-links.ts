"use client";

import { useEffect, useMemo, useState } from "react";
import { ALL_RESOURCES, type EnrichedResource } from "@/lib/resources";
import type { FieldColor } from "./fields";

export type Link = EnrichedResource;
export interface Category {
  id: string;
  name: string;
  count: number;
  color: FieldColor;
  /** On phones the small ones share a row, and with it a colour. */
  phoneColor: FieldColor;
}

export const ALL = { id: "all", name: "All Resources" };
const PAGE = 16;

const NAMES: Record<string, string> = {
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
/** The order of the stripes, over and over. */
const COLORS: FieldColor[] = ["brown", "burnt", "orange", "amber", "cream"];

const phoneRow = (i: number) => (i < 2 ? i : 1 + Math.floor(i / 2));

/** Biggest first. */
export const CATEGORIES: Category[] = Object.entries(NAMES)
  .map(([id, name]) => ({
    id,
    name,
    count: ALL_RESOURCES.filter((r) => r.category === id).length,
  }))
  .filter(({ count }) => count > 0)
  .sort((a, b) => b.count - a.count)
  .map((category, i) => ({
    ...category,
    color: COLORS[i % COLORS.length]!,
    phoneColor: COLORS[phoneRow(i) % COLORS.length]!,
  }));

/** The rows of the wall on phones: the two big ones alone, the rest in pairs. */
export const PHONE_ROWS: Category[][] = [];
CATEGORIES.forEach((category, i) =>
  (PHONE_ROWS[phoneRow(i)] ??= []).push(category),
);

export const categoryOf = (id: string) => CATEGORIES.find((c) => c.id === id);
export const topicName = (topic: string) => topic.replaceAll("-", " ");

/** So that "fordlandia" finds "Fordlândia" and "cold war" finds "cold-war". */
const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("-", " ");

const INDEX = new Map(
  ALL_RESOURCES.map((r) => [
    r.id,
    {
      title: plain(r.title),
      all: plain(
        [r.title, r.description, r.category, r.url, ...r.topics].join(" "),
      ),
    },
  ]),
);

/** The best links first, in a different order on every visit. */
function shuffled(seed: number): Link[] {
  const bands = { high: 0, medium: 1, low: 2 };
  const key = (id: string) => {
    let hash = seed;
    for (let i = 0; i < id.length; i++) {
      hash = Math.imul(hash ^ id.charCodeAt(i), 0x9e3779b1);
      hash ^= hash >>> 15;
    }
    return hash >>> 0;
  };
  return ALL_RESOURCES.map((r) => ({ r, k: key(r.id) }))
    .sort((a, b) => bands[a.r.quality] - bands[b.r.quality] || a.k - b.k)
    .map(({ r }) => r);
}

export function useLinks() {
  const [category, setCategory] = useState(ALL.id);
  const [query, setQueryText] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [pick, setPick] = useState<Link | null>(null);
  // A fixed seed on the server, then a new one in the browser.
  const [seed, setSeed] = useState(1);

  useEffect(() => {
    setSeed(1 + Math.floor(Math.random() * 0x7fffffff));
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      setCategory(categoryOf(id) ? id : ALL.id);
      setShown(PAGE);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const sorted = useMemo(() => shuffled(seed), [seed]);
  const found = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const inCategory = sorted.filter(
      (r) => category === ALL.id || r.category === category,
    );
    if (words.length === 0) return inCategory;
    const matches = inCategory.filter((r) =>
      words.every((word) => INDEX.get(r.id)?.all.includes(word)),
    );
    const inTitle = (r: Link) =>
      words.every((word) => INDEX.get(r.id)?.title.includes(word)) ? 0 : 1;
    return matches.sort((a, b) => inTitle(a) - inTitle(b));
  }, [category, query, sorted]);

  const setQuery = (text: string) => {
    setQueryText(text);
    setShown(PAGE);
    setPick(null);
  };
  const choose = (id: string) => {
    setCategory(id);
    setShown(PAGE);
    setPick(null);
    const { pathname, search } = window.location;
    const hash = id === ALL.id ? "" : `#${id}`;
    window.history.replaceState(null, "", pathname + search + hash);
  };
  return {
    category,
    query,
    pick,
    count: found.length,
    links: found.slice(0, shown),
    more: shown < found.length,
    setQuery,
    choose,
    searchTopic: (topic: string) => {
      choose(ALL.id);
      setQuery(topicName(topic));
    },
    showMore: () => setShown((n) => n + PAGE),
    pickRandom: () => {
      const others = ALL_RESOURCES.filter((r) => r.id !== pick?.id);
      setPick(others[Math.floor(Math.random() * others.length)] ?? null);
    },
  };
}
