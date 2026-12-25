import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  bandPaths,
  laneOffset,
  strandCorner,
  strandPath,
  type Point,
} from "./strand";
import { INNER_RADIUS, SIZES, STRIPES } from "./tokens";

const PITCH = SIZES.m.pitch;
const RADIUS = (INNER_RADIUS + 1.5) * PITCH;
const OFFSETS = STRIPES.map((_, lane) => laneOffset(lane, PITCH));

const near = (a: number, b: number) =>
  assert.ok(Math.abs(a - b) < 1e-6, `${a} ≠ ${b}`);

const turns: Record<string, [Point, Point, Point]> = {
  "90° right": [[0, 0], [400, 0], [400, 400]],
  "90° left": [[0, 400], [400, 400], [400, 0]],
  "45° right": [[0, 0], [400, 0], [800, 400]],
  "135° left": [[0, 0], [800, 0], [400, -400]],
};

for (const [name, points] of Object.entries(turns)) {
  void test(`${name}: lanes are concentric and one pitch apart`, () => {
    const corners = OFFSETS.map((o) => strandCorner(...points, o, RADIUS));
    const [first] = corners;
    assert.ok(first);
    for (const c of corners) {
      near(c.center[0], first.center[0]);
      near(c.center[1], first.center[1]);
      near(Math.hypot(c.start[0] - c.center[0], c.start[1] - c.center[1]), c.radius);
      near(Math.hypot(c.end[0] - c.center[0], c.end[1] - c.center[1]), c.radius);
    }
    const radii = corners.map((c) => c.radius);
    near(Math.min(...radii), INNER_RADIUS * PITCH);
    radii.slice(1).forEach((r, i) => near(Math.abs(r - radii[i]!), PITCH));
  });
}

void test("brown is inside right turns, amber inside left turns", () => {
  const radii = (points: [Point, Point, Point]) =>
    OFFSETS.map((o) => strandCorner(...points, o, RADIUS).radius);
  assert.deepEqual(radii(turns["90° right"]!), [60, 80, 100, 120]);
  assert.deepEqual(radii(turns["90° left"]!), [120, 100, 80, 60]);
});

void test("each colour keeps its lane through an S-curve", () => {
  const starts = bandPaths([[200, 0], [200, 400], [600, 400], [600, 800]]).map(
    ({ stripe, d }) => ({
      stripe,
      from: Number(/^M(\S+)/.exec(d)?.[1]),
      to: Number(/L(\S+) \S+$/.exec(d)?.[1]),
    }),
  );
  assert.deepEqual(starts.map((s) => s.stripe), [...STRIPES]);
  // Travelling down, the right of travel is the smaller x.
  assert.deepEqual(starts.map((s) => s.from), [170, 190, 210, 230]);
  assert.deepEqual(starts.map((s) => s.to), [570, 590, 610, 630]);
});

void test("paths", () => {
  assert.equal(strandPath([[0, 0], [100, 0]], 10, 90), "M0 10L100 10");
  assert.equal(
    strandPath([[0, 0], [50, 0], [100, 0]], 10, 90),
    "M0 10L50 10L100 10",
  );
  assert.equal(
    strandPath([[0, 0], [400, 0], [400, 400]], 30, 90),
    "M0 30L310 30A60 60 0 0 1 370 90L370 400",
  );
  assert.throws(() => strandPath([[0, 0], [100, 0], [0, 0]], 0, 90));
});

void test("CSS sizes match SIZES", () => {
  const css = readFileSync(new URL("./stripes.css", import.meta.url), "utf8");
  for (const [size, { pitch, stroke }] of Object.entries(SIZES)) {
    const rule = new RegExp(
      `\\[data-stripe="${size}"\\] \\{\\s*--pitch: ${pitch}px;\\s*--stroke: ${stroke}px;`,
    );
    assert.match(css, rule);
  }
});
