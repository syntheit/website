import assert from "node:assert/strict";
import { test } from "node:test";
import { resources } from "@/content/resources";
import { dayNumber, itemsOfDay } from "./daily";
import { ALL_RESOURCES } from "./resources";

const pool = resources.today.pool;
const urls = pool.flatMap(({ items }) => items);
const today = dayNumber(new Date("2026-12-25T15:00:00Z"));

void test("the day changes at midnight in Buenos Aires", () => {
  const before = dayNumber(new Date("2026-12-26T02:59:59Z"));
  const after = dayNumber(new Date("2026-12-26T03:00:00Z"));
  assert.equal(before, today);
  assert.equal(after, today + 1);
});

void test("days count up by one across months, years and leap days", () => {
  for (const start of [
    "2026-12-31",
    "2027-02-28",
    "2028-02-28",
    "2028-02-29",
  ]) {
    const noon = new Date(`${start}T15:00:00Z`);
    const next = new Date(noon.getTime() + 86_400_000);
    assert.equal(dayNumber(next), dayNumber(noon) + 1, start);
  }
});

void test("five different links, and the same ones all day", () => {
  const morning = itemsOfDay(dayNumber(new Date("2026-12-25T03:00:00Z")), pool);
  const night = itemsOfDay(dayNumber(new Date("2026-12-26T02:59:59Z")), pool);
  assert.deepEqual(morning, night);
  assert.equal(new Set(morning).size, 5);
});

void test("no link comes back within two weeks", () => {
  const lastSeen = new Map<string, number>();
  for (let day = today; day < today + 1000; day++) {
    for (const url of itemsOfDay(day, pool)) {
      const last = lastSeen.get(url);
      assert.ok(last === undefined || day - last > 14, `${url} on day ${day}`);
      lastSeen.set(url, day);
    }
  }
  assert.equal(lastSeen.size, urls.length, "every link gets its turn");
});

void test("at most two a day are from Wikipedia", () => {
  for (let day = today; day < today + 200; day++) {
    const wiki = itemsOfDay(day, pool).filter((u) => u.includes("wikipedia"));
    assert.equal(wiki.length, 2);
  }
});

void test("every link in the pool is one of his, once", () => {
  const known = new Set([
    ...ALL_RESOURCES.map((r) => r.url),
    ...resources.picks.map((p) => p.href),
  ]);
  for (const url of urls) assert.ok(known.has(url), url);
  assert.equal(new Set(urls).size, urls.length);
  for (const { href } of resources.picks) assert.ok(urls.includes(href), href);
});
