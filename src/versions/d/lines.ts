import type { Stripe } from "@/components/stripes";
import { nav } from "@/content/site";

/** One stripe, or all four running together. */
export type Line = Stripe | "all";

/** `width` is the room each nav item gets, so a page knows where its line is. */
const ROUTES: Record<string, { line: Line; width: number }> = {
  "/about": { line: "all", width: 88 },
  "/work": { line: "brown", width: 82 },
  "/languages": { line: "burnt", width: 119 },
  "/world": { line: "orange", width: 86 },
  "/photography": { line: "orange", width: 92 },
  "/resources": { line: "amber", width: 100 },
};

/** Space in a nav item before its label. The line hangs there. */
export const NAV_LEAD = 20;
/** From the right of the shell to the right of the nav: Contact and the band. */
export const NAV_RIGHT = 280;
/** From a page's line to the label it passes. */
const LABEL_GAP = 8;

export const stops = nav.map((item) => {
  const route = ROUTES[item.href];
  if (!route) throw new Error(`No line for ${item.href}`);
  return { ...item, ...route };
});
export type Stop = (typeof stops)[number];

export function stopAt(href: string): Stop {
  const stop = stops.find((s) => s.href === href);
  if (!stop) throw new Error(`No line for ${href}`);
  return stop;
}

/** The page after this one. The last leads back to the first. */
export function stopAfter(href: string): Stop {
  const next = stops[(stops.indexOf(stopAt(href)) + 1) % stops.length];
  return next ?? stopAt(href);
}

/** Right edge of the page's line, measured from the right of the shell. */
export function stemInset(href: string): number {
  const after = stops.slice(stops.indexOf(stopAt(href)));
  const width = after.reduce((sum, stop) => sum + stop.width, 0);
  return NAV_RIGHT + width - NAV_LEAD + LABEL_GAP;
}
