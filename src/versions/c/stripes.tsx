import type { CSSProperties, ReactNode } from "react";
import {
  INNER_RADIUS,
  STRIPES,
  laneOffset,
  strandPath,
  type Point,
  type Stripe,
} from "@/components/stripes";
import { cn } from "@/lib/utils";

/** SVG units in one pitch. Everything passed in is measured in pitches. */
const UNIT = 100;
const WEIGHT = 70;

/** Distance from the middle of the band to its outer edge, in pitches. */
export const HALF_BAND = 1.85;

/** Far enough to be off any screen. */
export const OFF = 60;

export const STROKES: Record<Stripe, string> = {
  brown: "stroke-stripe-brown",
  burnt: "stroke-stripe-burnt",
  orange: "stroke-stripe-orange",
  amber: "stroke-stripe-amber",
};

/**
 * A drawing measured in pitches, with its origin at the top left of the
 * element. It paints outside its own box, so place the origin with CSS and let
 * the page crop the rest.
 */
export function Wall({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${UNIT} ${UNIT}`}
      className={cn(
        "pointer-events-none absolute size-(--p) overflow-visible",
        className,
      )}
      style={style}
    >
      <g fill="none" strokeWidth={WEIGHT}>
        {children}
      </g>
    </svg>
  );
}

/** One stripe along `points`, `offset` pitches to the right of travel. */
export function Strand({
  stripe,
  points,
  offset = 0,
  radius = INNER_RADIUS,
}: {
  stripe: Stripe;
  points: readonly Point[];
  offset?: number;
  radius?: number;
}) {
  const scaled = points.map(([x, y]): Point => [x * UNIT, y * UNIT]);
  return (
    <path
      className={STROKES[stripe]}
      d={strandPath(scaled, offset * UNIT, radius * UNIT)}
    />
  );
}

/** All four stripes along one centreline, brown on the right of travel. */
export function Band({ points }: { points: readonly Point[] }) {
  return STRIPES.map((stripe, lane) => (
    <Strand
      key={stripe}
      stripe={stripe}
      points={points}
      offset={laneOffset(lane, 1)}
      radius={INNER_RADIUS + 1.5}
    />
  ));
}
