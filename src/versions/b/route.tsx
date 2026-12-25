import type { CSSProperties } from "react";
import { Bend, STRIPES } from "@/components/stripes";
import { cn } from "@/lib/utils";

/** Left edge of the band, as a CSS length, or the side of the page. */
type Lane = "left" | "right" | (string & {});

interface TurnProps {
  /** Where the band comes in, at the top or from a side. */
  from: Lane;
  /** Where it goes out, at the bottom or through a side. */
  to: Lane;
  /** Top of the horizontal stretch. */
  at: string;
  /** Only needed when both ends are lanes. */
  going?: "left" | "right";
  className?: string;
}

/**
 * The band crossing one section: down a lane, across, and down another. Goes in
 * a full-width `relative` parent. The next section carries on with the same lane.
 */
export function Turn({ from, to, at, going, className }: TurnProps) {
  const left = going ? going === "left" : from === "right" || to === "left";
  const comesDown = from !== "left" && from !== "right";
  const goesDown = to !== "left" && to !== "right";
  // Halfway along the straight, where the two corners meet.
  const middle = `calc((${from} + ${to} + var(--band)) / 2)`;

  return (
    <>
      {comesDown && (
        <Bend
          corner={left ? "br" : "bl"}
          inner={left ? "brown" : "amber"}
          className={cn("soft-stripes", className)}
          style={{
            position: "absolute",
            top: -1,
            height: `calc(${at} + var(--band) + 1px)`,
            left: left ? (goesDown ? middle : 0) : from,
            right: left
              ? `calc(100% - ${from} - var(--band))`
              : goesDown
                ? `calc(100% - ${middle} - 1px)`
                : 0,
          }}
        />
      )}
      {goesDown && (
        <Bend
          corner={left ? "tl" : "tr"}
          inner={left ? "amber" : "brown"}
          className={cn("soft-stripes", className)}
          style={{
            position: "absolute",
            top: at,
            bottom: -1,
            left: left ? to : comesDown ? middle : 0,
            right: left
              ? comesDown
                ? `calc(100% - ${middle} - 1px)`
                : 0
              : `calc(100% - ${to} - var(--band))`,
          }}
        />
      )}
    </>
  );
}

/** The band going straight down through a section. */
export function Straight({
  lane,
  className,
  style,
}: {
  lane: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "soft-stripes pointer-events-none absolute -top-px -bottom-px flex justify-between",
        className,
      )}
      style={{ left: lane, width: "var(--band)", ...style }}
    >
      {STRIPES.map((stripe) => (
        <span
          key={stripe}
          style={{
            width: "var(--stroke)",
            background: `var(--stripe-${stripe})`,
          }}
        />
      ))}
    </div>
  );
}
