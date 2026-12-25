import type { ReactNode, SVGProps } from "react";

/**
 * The drawings use the units of the line: a stripe is 14 wide, 6 apart, and
 * curves share a centre. Shown at their natural size (one unit to a pixel)
 * they match the stripes beside them on desktop, at half size on phones.
 *
 * `ground` is whatever they stand on, so gaps are really gaps. Set `--ground`
 * on anything that isn't the page's tan.
 */
export const ink = {
  brown: "var(--stripe-brown)",
  burnt: "var(--stripe-burnt)",
  orange: "var(--stripe-orange)",
  amber: "var(--draw-amber, var(--stripe-amber))",
  cream: "var(--card)",
  ground: "var(--ground, var(--background))",
} as const;

export type DrawingProps = Omit<
  SVGProps<SVGSVGElement>,
  "children" | "viewBox"
>;

export function Drawing({
  box: [width, height],
  children,
  ...props
}: DrawingProps & { box: readonly [number, number]; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Quarter, half or full rings around one centre, from the outside in. */
export function Rings({
  cx,
  cy,
  outer,
  colours,
}: {
  cx: number;
  cy: number;
  outer: number;
  colours: readonly string[];
}) {
  return colours.map((colour, i) => (
    <circle
      key={i}
      cx={cx}
      cy={cy}
      r={outer - 7 - i * 20}
      stroke={colour}
      strokeWidth={14}
    />
  ));
}
