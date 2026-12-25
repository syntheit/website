import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { resources } from "@/content/resources";
import { FIELDS, type FieldColor } from "./fields";
import { DRAWINGS } from "./resources-drawings";
import { ALL, CATEGORIES, type Category } from "./resources-links";

/** Two to a row on phones, below the one with everything. */
const ROWS: Category[][] = [];
CATEGORIES.forEach((category, i) =>
  (ROWS[Math.ceil(i / 2)] ??= []).push(category),
);

/** The colours of FIELDS, for the edge that joins a band to its list. */
const EDGES: Record<FieldColor, string> = {
  brown: "var(--foreground)",
  burnt: "var(--field-burnt)",
  orange: "var(--stripe-orange)",
  amber: "var(--stripe-amber)",
  cream: "var(--card)",
};

interface WallProps {
  chosen: Category;
  onChoose: (id: string) => void;
}

function Band({
  category,
  chosen,
  onChoose,
}: WallProps & { category: Category }) {
  const { id, name, count, color } = category;
  const isChosen = id === chosen.id;
  const Drawing = DRAWINGS[id];
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      // Everything is the start, so it has nothing to open.
      data-open={(isChosen && Drawing !== undefined) || undefined}
      onClick={() => onChoose(id)}
      className={cn(FIELDS[color], "band outline-offset-[-5px]!")}
    >
      <span className="band-label">
        <span className="band-name" data-title>
          {name}
        </span>
        <span className="text-[0.9375rem]">{count}</span>
      </span>
      {Drawing && (
        <Drawing
          data-drawing={id}
          preserveAspectRatio="xMaxYMax meet"
          className="band-drawing"
        />
      )}
    </button>
  );
}

/**
 * Every category as a band of the same height. The chosen one opens like a
 * drawer, with something in it, and the others make room.
 */
export function Wall(props: WallProps) {
  return (
    <div
      role="group"
      aria-label={resources.title}
      data-field
      data-open={props.chosen !== ALL || undefined}
      style={{ "--edge": EDGES[props.chosen.color] } as CSSProperties}
      className="wall"
    >
      {CATEGORIES.map((category) => (
        <Band key={category.id} category={category} {...props} />
      ))}
    </div>
  );
}

export function PhoneWall(props: WallProps) {
  return (
    <div
      role="group"
      aria-label={resources.title}
      data-field
      className="mt-(--seam) lg:hidden"
    >
      {ROWS.map((row) => (
        <div key={row[0]?.id} className="band-row">
          {row.map((category) => (
            <Band key={category.id} category={category} {...props} />
          ))}
        </div>
      ))}
    </div>
  );
}
