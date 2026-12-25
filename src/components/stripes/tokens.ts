export const STRIPES = ["brown", "burnt", "orange", "amber"] as const;
export type Stripe = (typeof STRIPES)[number];

export type Ink = "full" | "faded";

/** Ink for the whole site, set on <body>. */
export const SITE_INK: Ink = "faded";

/** Mirrored in stripes.css for the CSS side. */
export const SIZES = {
  s: { stroke: 7, pitch: 10 },
  m: { stroke: 14, pitch: 20 },
  l: { stroke: 31, pitch: 44 },
} as const;
export type StripeSize = keyof typeof SIZES;

/** Centreline radius of the innermost stripe in a corner, in pitches. */
export const INNER_RADIUS = 3;
