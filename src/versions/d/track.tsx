import type { CSSProperties } from "react";
import { STRIPES } from "@/components/stripes";
import { cn } from "@/lib/utils";
import type { Line } from "./lines";

interface Lane {
  color: string;
  inset: string;
  stroke: string;
}

const lane = (stripe: string, inset: string, stroke: string): Lane => ({
  color: `var(--stripe-${stripe})`,
  inset,
  stroke,
});

function lanesOf(line: Line, inner: "brown" | "amber"): Lane[] {
  if (line === "all") {
    const outsideIn = inner === "brown" ? [...STRIPES].reverse() : STRIPES;
    return outsideIn.map((stripe, i) =>
      lane(stripe, `calc(${i} * var(--pitch))`, "var(--stroke)"),
    );
  }
  // Amber disappears on tan, so on its own it runs between two brown edges.
  if (line === "amber") {
    return [
      lane("brown", "0px", "var(--t)"),
      lane("amber", "var(--edge)", "calc(var(--t) - 2 * var(--edge))"),
    ];
  }
  return [lane(line, "0px", "var(--t)")];
}

interface TrackProps {
  line: Line;
  /** The corner of the box the line runs around, or a straight run along its
   * left (v) or top (h) side. */
  shape: "tl" | "tr" | "bl" | "br" | "v" | "h";
  /** With all four lines, the one on the inside of the turn. */
  inner?: "brown" | "amber";
  className?: string;
  style?: CSSProperties;
}

/** A stretch of line. It fills its box, so place and size it with CSS. */
export function Track({
  line,
  shape,
  inner = "brown",
  className,
  style,
}: TrackProps) {
  return (
    <div
      aria-hidden
      data-line={line}
      data-shape={shape}
      className={cn("track pointer-events-none absolute", className)}
      style={style}
    >
      {lanesOf(line, inner).map(({ color, inset, stroke }) => (
        <span
          key={color}
          style={
            {
              "--inset": inset,
              "--lane": stroke,
              borderColor: color,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
