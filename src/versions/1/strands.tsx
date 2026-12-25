import type { Stripe } from "@/components/stripes";
import { languages, type LanguageId } from "@/content/languages";
import { cn } from "@/lib/utils";

const COLOURS: Stripe[] = [
  "brown",
  "burnt",
  "orange",
  "amber",
  "brown",
  "burnt",
];

/** One lane each, left to right in the order I learned them. */
const LANES = languages.list.map(({ id }, i) => ({
  id,
  colour: `var(--stripe-${COLOURS[i % COLOURS.length]})`,
  left: `calc(${i} * var(--pitch))`,
}));

/** The width of all the lanes together, as many stripes as languages. */
export const BUNDLE = `calc(${LANES.length - 1} * var(--pitch) + var(--stroke))`;

/**
 * The lanes beside one row of text. The languages before `starts` run straight
 * past, and `starts` comes in from the row's name and turns down beside them.
 * Without it they all run past.
 */
export function Strands({
  starts,
  className,
}: {
  starts?: LanguageId;
  className?: string;
}) {
  const last = starts
    ? LANES.findIndex(({ id }) => id === starts)
    : LANES.length;
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-y-0 left-0", className)}
    >
      {LANES.slice(0, last + 1).map(({ id, colour, left }) => (
        <span
          key={id}
          className="absolute -bottom-px"
          style={
            id === starts
              ? {
                  left,
                  right: 0,
                  top: "calc(var(--start) - var(--stroke) / 2)",
                  borderColor: colour,
                  borderStyle: "solid",
                  borderWidth: "var(--stroke) 0 0 var(--stroke)",
                  borderTopLeftRadius: "calc(3 * var(--pitch))",
                }
              : { left, top: 0, width: "var(--stroke)", background: colour }
          }
        />
      ))}
    </div>
  );
}

/** All of them turning left together and off the screen. */
export function StrandsExit({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{ left: "-50vw", width: `calc(50vw + ${BUNDLE})` }}
    >
      {LANES.map(({ id, colour }, i) => {
        const inset = `calc(${LANES.length - 1 - i} * var(--pitch))`;
        return (
          <span
            key={id}
            className="absolute top-0 left-0 border-solid"
            style={{
              right: inset,
              bottom: inset,
              borderColor: colour,
              borderWidth: "0 var(--stroke) var(--stroke) 0",
              borderBottomRightRadius: `calc(${i + 3} * var(--pitch))`,
            }}
          />
        );
      })}
    </div>
  );
}
