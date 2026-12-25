import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { STRIPES, type Ink, type StripeSize } from "./tokens";

interface BendProps {
  /** Which corner of the box the stripes run around. */
  corner: "tl" | "tr" | "bl" | "br";
  /** "auto" is s on phones and m from 768px. */
  size?: StripeSize | "auto";
  /** The stripe on the inside of the turn. Alternate it on S-curves so each
   * colour stays in its lane. */
  inner?: "brown" | "amber";
  /** Overrides the site-wide ink. */
  ink?: Ink;
  className?: string;
  style?: CSSProperties;
}

/** One 90° turn of the four stripes. Fills its box, so size it with CSS. */
export function Bend({
  corner,
  size = "auto",
  inner = "brown",
  ink,
  className,
  style,
}: BendProps) {
  const outsideIn = inner === "brown" ? [...STRIPES].reverse() : STRIPES;
  return (
    <div
      aria-hidden
      data-corner={corner}
      data-stripe={size}
      data-ink={ink}
      className={cn("bend pointer-events-none relative", className)}
      style={style}
    >
      {outsideIn.map((stripe, lane) => (
        <span
          key={stripe}
          style={
            {
              "--lane": lane,
              borderColor: `var(--stripe-${stripe})`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
