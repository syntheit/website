import type { Stripe } from "@/components/stripes";
import type { LanguageId } from "@/content/languages";
import { cn } from "@/lib/utils";

/**
 * Left to right. Languages that get into each other are neighbours, so their
 * strands can touch without crossing. English to Portuguese are in the order
 * of the four stripes.
 */
const LANES: { id: LanguageId; stripe: Stripe }[] = [
  { id: "uk", stripe: "orange" },
  { id: "ru", stripe: "burnt" },
  { id: "en", stripe: "brown" },
  { id: "es", stripe: "burnt" },
  { id: "fr", stripe: "orange" },
  { id: "pt", stripe: "amber" },
];

/** In the units of the desktop size: a 14px stroke. Phones draw it at half. */
const STROKE = 14;
const GAP = 36;
const WIDTH = (LANES.length - 1) * GAP + STROKE;
const TOUCH = 120;
/** Radius of the first strand when they all turn off the screen. */
const EXIT = 40;

const units = (n: number) => `calc(${n} * var(--u))`;
const laneX = (lane: number) => lane * GAP + STROKE / 2;

const svgClass = (stripe: Stripe) =>
  ({
    brown: "stroke-stripe-brown",
    burnt: "stroke-stripe-burnt",
    orange: "stroke-stripe-orange",
    amber: "stroke-stripe-amber",
  })[stripe];

function Straight({
  lane,
  top = "0px",
  cap = false,
}: {
  lane: number;
  top?: string;
  cap?: boolean;
}) {
  return (
    <span
      className={cn("absolute bottom-0", cap && "rounded-t-full")}
      style={{
        top,
        left: units(lane * GAP),
        width: units(STROKE),
        background: `var(--stripe-${LANES[lane]!.stripe})`,
      }}
    />
  );
}

/** One strand leaning over until it touches the next one, and back again. */
function Touch({ lane, towards }: { lane: number; towards: number }) {
  const shift = Math.sign(towards - lane) * (GAP - STROKE);
  const x = laneX(lane);
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${TOUCH}`}
      className={cn(
        "absolute top-0 left-0 w-full fill-none",
        svgClass(LANES[lane]!.stripe),
      )}
      strokeWidth={STROKE}
    >
      <path
        d={`M${x} 0V10C${x} 34 ${x + shift} 30 ${x + shift} 56V64C${x + shift} 90 ${x} 86 ${x} 110V${TOUCH}`}
      />
    </svg>
  );
}

/**
 * The strands beside one row of text. `running` have already started, `starts`
 * begins on this row, and in `touch` one language gets into another.
 */
export function Strands({
  running,
  starts,
  touch,
  className,
}: {
  running: readonly LanguageId[];
  starts?: LanguageId;
  touch?: { from: readonly LanguageId[]; into: LanguageId };
  className?: string;
}) {
  const into = LANES.findIndex(({ id }) => id === touch?.into);
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-y-0 left-0", className)}
      style={{ width: units(WIDTH) }}
    >
      {LANES.map(({ id }, lane) => {
        if (id === starts)
          return <Straight key={id} lane={lane} top="var(--start)" cap />;
        if (!running.includes(id)) return null;
        if (!touch?.from.includes(id)) return <Straight key={id} lane={lane} />;
        return (
          <span key={id}>
            <Touch lane={lane} towards={into} />
            <Straight lane={lane} top={units(TOUCH - 1)} />
          </span>
        );
      })}
    </div>
  );
}

/** All six turning left and off the screen together. */
export function StrandsExit({ className }: { className?: string }) {
  const height = EXIT + WIDTH;
  const centre = laneX(0) - EXIT;
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${height}`}
      className={cn(
        "pointer-events-none overflow-visible fill-none",
        className,
      )}
      style={{ width: units(WIDTH) }}
      strokeWidth={STROKE}
    >
      {LANES.map(({ id, stripe }, lane) => {
        const r = EXIT + lane * GAP;
        return (
          <path
            key={id}
            d={`M${laneX(lane)} -1V0A${r} ${r} 0 0 1 ${centre} ${r}H-1500`}
            className={svgClass(stripe)}
          />
        );
      })}
    </svg>
  );
}
