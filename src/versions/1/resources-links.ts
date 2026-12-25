"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ALL_RESOURCES, type EnrichedResource } from "@/lib/resources";
import type { FieldColor } from "./fields";

export type Link = EnrichedResource;
export interface Category {
  id: string;
  name: string;
  count: number;
  color: FieldColor;
}

const PAGE = 16;

/** The start: every category and nothing searched for. */
export const ALL: Category = {
  id: "all",
  name: "All Resources",
  count: ALL_RESOURCES.length,
  color: "cream",
};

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

/** Everything, then the biggest first. */
export const CATEGORIES: Category[] = [
  ALL,
  ...Object.entries(NAMES)
    .map(([id, name]) => ({
      id,
      name,
      count: ALL_RESOURCES.filter((r) => r.category === id).length,
    }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count)
    .map((category, i) => ({ ...category, color: COLORS[i % COLORS.length]! })),
];

export const categoryOf = (id: string) =>
  CATEGORIES.find((c) => c.id === id) ?? ALL;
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

/** What the page shows, and what its address says: ?category=travel&q=trains */
interface View {
  category: string;
  query: string;
}
const START: View = { category: ALL.id, query: "" };

function viewInUrl(): View {
  const { search, hash } = window.location;
  const params = new URLSearchParams(search);
  // Older links look like #travel.
  const id = params.get("category") ?? hash.slice(1);
  return { category: categoryOf(id).id, query: params.get("q") ?? "" };
}

function urlOf({ category, query }: View): string {
  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  if (category === ALL.id) params.delete("category");
  else params.set("category", category);
  if (query.trim() === "") params.delete("q");
  else params.set("q", query);
  return params.size > 0 ? `${pathname}?${params}` : pathname;
}

/**
 * The view, kept in the address so that back, reload and shared links work.
 * Typing updates one history entry, a moment later: Safari allows 100 changes
 * in 30 seconds.
 */
function useView(onUrl: () => void) {
  const [view, setBoth] = useState<View & { before?: string }>(START);
  /** Remembers the category before this one, to animate from. */
  const setView = useCallback(
    (next: View) =>
      setBoth((now) => ({
        ...next,
        before: next.category === now.category ? now.before : now.category,
      })),
    [],
  );
  // The part of the address this hook has already dealt with.
  const seen = useRef("");
  const pending = useRef<ReturnType<typeof setTimeout>>(undefined);

  const write = (next: View, how: "pushState" | "replaceState") => {
    clearTimeout(pending.current);
    pending.current = undefined;
    window.history[how](null, "", urlOf(next));
    seen.current = window.location.search;
  };

  const change = (next: View, typing = false) => {
    setView(next);
    if (typing && view.query !== "" && next.query !== "") {
      clearTimeout(pending.current);
      pending.current = setTimeout(() => write(next, "replaceState"), 300);
      return;
    }
    if (pending.current !== undefined) write(view, "replaceState");
    if (next.category !== view.category || next.query !== view.query) {
      write(next, "pushState");
    }
  };

  /** For when something else changed the address: back, or a link to here. */
  const readUrl = useCallback(() => {
    if (window.location.search === seen.current && !window.location.hash) {
      return;
    }
    clearTimeout(pending.current);
    pending.current = undefined;
    const next = viewInUrl();
    if (window.location.hash) {
      window.history.replaceState(null, "", urlOf(next));
    }
    seen.current = window.location.search;
    setView(next);
    onUrl();
  }, [onUrl, setView]);

  useEffect(() => () => clearTimeout(pending.current), []);
  return { view, change, readUrl };
}

/**
 * Next reports every change of the address here. It's a component because it
 * needs a Suspense around it, which would keep the page out of the static HTML.
 */
export function UrlListener({ onChange }: { onChange: () => void }) {
  const params = useSearchParams();
  useEffect(onChange, [params, onChange]);
  return null;
}

export function useLinks() {
  const [shown, setShown] = useState(PAGE);
  const [pick, setPick] = useState<Link | null>(null);
  // A fixed seed on the server, then a new one in the browser.
  const [seed, setSeed] = useState(1);
  useEffect(() => setSeed(1 + Math.floor(Math.random() * 0x7fffffff)), []);

  const startOver = useCallback(() => {
    setShown(PAGE);
    setPick(null);
  }, []);
  const { view, change, readUrl } = useView(startOver);
  const { category, query } = view;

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

  const go = (next: View, typing?: boolean) => {
    change(next, typing);
    startOver();
  };

  return {
    category: categoryOf(category),
    /** The one before it, unless it's still the first. */
    before: view.before === undefined ? undefined : categoryOf(view.before),
    query: query.trim(),
    text: query,
    pick,
    count: found.length,
    links: found.slice(0, shown),
    more: shown < found.length,
    readUrl,
    setQuery: (text: string) => go({ category, query: text }, true),
    choose: (id: string) => go({ category: id, query }),
    searchTopic: (topic: string) =>
      go({ category: ALL.id, query: topicName(topic) }),
    reset: () => go(START),
    showMore: () => setShown((n) => n + PAGE),
    pickRandom: () => {
      const others = ALL_RESOURCES.filter((r) => r.id !== pick?.id);
      setPick(others[Math.floor(Math.random() * others.length)] ?? null);
    },
    clearPick: () => setPick(null),
  };
}
