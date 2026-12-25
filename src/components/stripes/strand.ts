import { INNER_RADIUS, SIZES, STRIPES, type StripeSize } from "./tokens";

/** SVG coordinates, y pointing down. */
export type Point = readonly [x: number, y: number];

function direction([ax, ay]: Point, [bx, by]: Point): Point {
  const length = Math.hypot(bx - ax, by - ay);
  if (length === 0) throw new Error("Strand has two identical points in a row");
  return [(bx - ax) / length, (by - ay) / length];
}

/** Unit normal on the right-hand side of travel. */
const normal = ([dx, dy]: Point): Point => [-dy, dx];

const fmt = (n: number) => String(Math.round(n * 1000) / 1000 || 0);
const xy = ([x, y]: Point) => `${fmt(x)} ${fmt(y)}`;

/**
 * The turn a strand makes at `p`. `offset` is the distance to the right of the
 * centreline and `radius` the centreline's own radius, so every offset shares
 * one centre.
 */
export function strandCorner(
  prev: Point,
  p: Point,
  next: Point,
  offset: number,
  radius: number,
) {
  const a = direction(prev, p);
  const b = direction(p, next);
  const [nax, nay] = normal(a);
  const [nbx, nby] = normal(b);
  const dot = a[0] * b[0] + a[1] * b[1];
  if (dot < -0.999) throw new Error("Strand doubles back on itself");
  const cross = a[0] * b[1] - a[1] * b[0];
  const turn = Math.abs(cross) < 1e-6 ? 0 : Math.sign(cross);

  const k = offset / (1 + dot);
  const vertex: Point = [p[0] + (nax + nbx) * k, p[1] + (nay + nby) * k];
  const r = radius - turn * offset;
  if (turn !== 0 && r <= 0) throw new Error("Strand radius is too small for its offset");

  const tangent = turn === 0 ? 0 : r * Math.tan(Math.acos(dot) / 2);
  const start: Point = [vertex[0] - a[0] * tangent, vertex[1] - a[1] * tangent];
  const end: Point = [vertex[0] + b[0] * tangent, vertex[1] + b[1] * tangent];
  const center: Point = [start[0] + nax * turn * r, start[1] + nay * turn * r];
  return { vertex, radius: r, turn, start, end, center };
}

/**
 * SVG path for one strand running `offset` to the right of the line through
 * `points`. Leave each segment longer than the corner tangents at its ends.
 */
export function strandPath(
  points: readonly Point[],
  offset: number,
  radius: number,
): string {
  const [first, second] = points;
  const last = points.at(-1);
  const beforeLast = points.at(-2);
  if (!first || !second || !last || !beforeLast) {
    throw new Error("Strand needs at least two points");
  }
  const shift = (p: Point, d: Point): Point => {
    const [nx, ny] = normal(d);
    return [p[0] + nx * offset, p[1] + ny * offset];
  };

  let d = `M${xy(shift(first, direction(first, second)))}`;
  points.forEach((p, i) => {
    const prev = points[i - 1];
    const next = points[i + 1];
    if (!prev || !next) return;
    const c = strandCorner(prev, p, next, offset, radius);
    d += `L${xy(c.start)}`;
    if (c.turn !== 0) {
      d += `A${fmt(c.radius)} ${fmt(c.radius)} 0 0 ${c.turn > 0 ? 1 : 0} ${xy(c.end)}`;
    }
  });
  return `${d}L${xy(shift(last, direction(beforeLast, last)))}`;
}

/** Offset of lane 0..lanes-1 from the centre of the band, rightmost first. */
export function laneOffset(lane: number, pitch: number, lanes = 4): number {
  return ((lanes - 1) / 2 - lane) * pitch;
}

/**
 * All four stripes along one centreline. Brown is on the right of travel, so a
 * path drawn downwards has it on the left of the screen, as beside Contact.
 */
export function bandPaths(points: readonly Point[], size: StripeSize = "m") {
  const { pitch, stroke } = SIZES[size];
  const radius = (INNER_RADIUS + (STRIPES.length - 1) / 2) * pitch;
  return STRIPES.map((stripe, lane) => ({
    stripe,
    stroke,
    d: strandPath(points, laneOffset(lane, pitch), radius),
  }));
}
