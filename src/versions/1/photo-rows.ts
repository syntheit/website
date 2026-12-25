import type { CSSProperties } from "react";
import { justify } from "@/components/photography/justify";

const TALL = 2 / 3;
const WIDE = 3 / 2;

/** What the ratios in a row should add up to, and the most they can. A wide name
 * would be a big empty block on anything larger than a tablet. */
const SCREENS = {
  md: { target: 2.2, max: 3.1, wideNames: true },
  lg: { target: 3.6, max: 4.4, wideNames: false },
};

/** Keeps the order unless moving a photo makes the rows a lot more even. */
const MOVED = 0.04;
/** And lets a name start a row when that costs nothing. */
const INSIDE = 0.01;

/** Where a cell goes at one screen size. */
export interface Spot {
  /** Its part of the row, and how many gaps the row has. */
  share: number;
  gaps: number;
  ratio: number;
  /** Moved to the end of its block. */
  last?: boolean;
}

type Item = { ratio: number } | "name";

function lay(ratios: number[], target: number, max: number) {
  const spots = justify(ratios, target, max).map(
    (spot, i): Spot & { first: boolean } => ({ ...spot, ratio: ratios[i]! }),
  );
  const cost = spots
    .filter((spot) => spot.first)
    .reduce((sum, s) => sum + Math.log(s.ratio / s.share / target) ** 2, 0);
  return { spots, cost };
}

/**
 * Splits a block into rows that all end at the same edge, with no photo cut.
 * A name is a tall cell or sometimes a wide one, and a lone place can have its
 * first photo at the end instead: whichever gives the most even rows.
 */
export function blockRows(items: Item[], screen: keyof typeof SCREENS): Spot[] {
  const { target, max, wideNames } = SCREENS[screen];
  const names = items.filter((item) => item === "name").length;
  let best = { spots: [] as Spot[], cost: Infinity };

  for (let shapes = 0; shapes < (wideNames ? 2 ** names : 1); shapes++) {
    let seen = 0;
    const ratios = items.map((item) =>
      item === "name" ? ((shapes >> seen++) & 1 ? WIDE : TALL) : item.ratio,
    );
    const plain = lay(ratios, target, max);
    plain.cost +=
      INSIDE *
      items.filter((item, i) => item === "name" && !plain.spots[i]!.first)
        .length;
    if (plain.cost < best.cost - 1e-6) best = plain;
    if (names > 1 || ratios.length < 3) continue;

    const [name, first, ...rest] = ratios;
    const { spots, cost } = lay([name!, ...rest, first!], target, max);
    if (cost + MOVED >= best.cost) continue;
    const moved = { ...spots.pop()!, last: true };
    best = { cost: cost + MOVED, spots: [spots[0]!, moved, ...spots.slice(1)] };
  }
  return best.spots;
}

/**
 * On a phone, wide photos get a row each and tall ones share it in pairs. The
 * name makes up the pair if one would be alone, and otherwise has its own row.
 */
export function phoneRows(ratios: number[]): Spot[] {
  const paired = ratios.filter((ratio) => ratio < 1).length % 2 === 1;
  if (paired) return lay([TALL, ...ratios], 1.4, 1.6).spots;
  return [{ share: 1, gaps: 0, ratio: 0 }, ...lay(ratios, 1.4, 1.6).spots];
}

export interface Spots {
  sm: Spot;
  md: Spot;
  lg: Spot;
}

/** Read by .photo-cell in gallery.css. */
export const cellStyle = (spots: Spots) =>
  Object.fromEntries(
    Object.entries(spots).flatMap(([screen, spot]: [string, Spot]) => [
      [`--${screen}`, spot.share],
      [`--${screen}-gaps`, spot.gaps],
      [`--${screen}-ratio`, spot.ratio || "auto"],
      [`--${screen}-order`, spot.last ? 1 : 0],
    ]),
  ) as CSSProperties;

/** For the browser to pick a photo's size. The gutters are 32 and 56px. */
export const cellSizes = ({ sm, md, lg }: Spots) => {
  const vw = (spot: Spot, gutters: number) =>
    `calc((100vw - ${gutters}px) * ${spot.share.toFixed(3)})`;
  return [
    `(min-width: 1400px) ${Math.round(1288 * lg.share)}px`,
    `(min-width: 1024px) ${vw(lg, 112)}`,
    `(min-width: 768px) ${vw(md, 112)}`,
    vw(sm, 64),
  ].join(", ");
};
