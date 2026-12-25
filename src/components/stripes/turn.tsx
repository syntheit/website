import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Bend } from "./bend";
import { STRIPES } from "./tokens";

const EDGE = "calc(50% - 50vw)";
const PORT = "calc(100% - var(--port))";

/**
 * A corner of the line at the port. The horizontal side runs off the screen
 * unless `style` stops it. Brown stays on the left of every vertical.
 */
export function Turn({
  corner,
  className,
  style,
}: {
  corner: "tl" | "tr" | "bl" | "br";
  className?: string;
  style?: CSSProperties;
}) {
  const right = corner === "tr" || corner === "br";
  return (
    <Bend
      corner={corner}
      inner={right ? "brown" : "amber"}
      className={cn("absolute", className)}
      style={{
        ...(right
          ? { left: EDGE, right: PORT }
          : { left: "calc(var(--port) - var(--band))", right: EDGE }),
        ...style,
      }}
    />
  );
}

/** The line running straight down at the port, as tall as its parent. */
export function Straight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-y-0", className)}
      style={{ left: "calc(var(--port) - var(--band))" }}
    >
      {STRIPES.map((stripe, lane) => (
        <span
          key={stripe}
          className="absolute inset-y-0 w-(--stroke)"
          style={{
            left: `calc(${lane} * var(--pitch))`,
            background: `var(--stripe-${stripe})`,
          }}
        />
      ))}
    </div>
  );
}
