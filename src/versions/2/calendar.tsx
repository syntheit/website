import { work } from "@/content/work";
import { cn } from "@/lib/utils";

/** Months counted from January of year 0, so they can be subtracted. */
const month = (date: string) => {
  const [year, m] = date.split("-").map(Number);
  return year! * 12 + m! - 1;
};

/**
 * The exact months where src/content only has them in words ("Summers of 2023
 * and 2024", "2022 to 2024"). They're from the résumé.
 */
const SUMMERS = [
  { start: "2023-05", end: "2023-08" },
  { start: "2024-06", end: "2024-08" },
];
const SCHOOL = { start: "2022-08", end: "2024-12" };

interface Stay {
  place: string;
  start: number;
  /** The last month, included. */
  end: number;
}

const now = new Date();
const TODAY = now.getFullYear() * 12 + now.getMonth();

const stays: Stay[] = work.jobs.flatMap(({ place, start, end }) =>
  (place === "GlobalFoundries" ? SUMMERS : [{ start, end }]).map((s) => ({
    place,
    start: month(s.start),
    end: s.end ? month(s.end) : TODAY,
  })),
);

/** Brown twice, four years apart. Burnt orange is kept for school. */
const COLOURS: Record<string, string> = {
  "New Reach": "bg-stripe-brown text-card",
  "Rensselaer Union": "bg-stripe-amber",
  GlobalFoundries: "bg-stripe-orange",
  UncommonX: "bg-stripe-brown text-card",
};

/** The part of a stay that falls in one year, as columns 1 to 13. */
const within = (year: number, { start, end }: Pick<Stay, "start" | "end">) => {
  const from = Math.max(start - year * 12, 0);
  const to = Math.min(end - year * 12, 11);
  return from <= to ? { from: from + 1, to: to + 2 } : undefined;
};

const firstYear = Math.floor(Math.min(...stays.map((s) => s.start)) / 12);
const lastYear = Math.floor(TODAY / 12);
const years = Array.from(
  { length: lastYear - firstYear + 1 },
  (_, i) => firstYear + i,
);

/** In the bar if it fits. GlobalFoundries is too long for a summer on a phone. */
function Name({ place, months }: { place: string; months: number }) {
  if (months < 3) return null;
  if (place === "GlobalFoundries") {
    return (
      <span
        className={
          months > 3
            ? "max-md:absolute max-md:left-full max-md:pl-1.5"
            : "max-lg:hidden"
        }
      >
        {place}
      </span>
    );
  }
  return <span className={cn(months < 6 && "max-xl:hidden")}>{place}</span>;
}

/**
 * Six years on a wall calendar: a row each, January to December, so two
 * summers line up, jobs that overlap sit on top of each other and time off is
 * just empty. School is the thin stripe under the rows. Everything in it is also in the list below, in words.
 */
export function Calendar({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "grid grid-cols-[2.3rem_minmax(0,1fr)] text-[0.75rem] font-medium [--bar:26px] md:grid-cols-[5rem_minmax(0,1fr)] md:text-[1.0625rem] md:[--bar:44px]",
        className,
      )}
    >
      <span />
      <div className="text-muted-foreground grid grid-cols-12 pb-2">
        {"JFMAMJJASOND".split("").map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </div>
      {years.map((year) => {
        const school = within(year, {
          start: month(SCHOOL.start),
          end: month(SCHOOL.end),
        });
        const pieces = stays.flatMap((stay) => {
          const columns = within(year, stay);
          return columns ? [{ ...stay, ...columns }] : [];
        });
        // Later start first, so what overlaps next year carries on from the top.
        pieces.sort((a, b) => b.start - a.start);
        const overlap = pieces.some((a) =>
          pieces.some((b) => a !== b && a.from < b.to && b.from < a.to),
        );
        return (
          <div key={year} className="contents">
            <span className="flex h-(--bar) items-center tabular-nums">
              {year}
            </span>
            <div className="mb-2 md:mb-3">
              <div
                className="grid grid-cols-12 gap-y-[3px] md:gap-y-[6px]"
                style={{ gridAutoRows: "var(--bar)" }}
              >
                {pieces.map((piece, i) => (
                  <span
                    key={piece.place}
                    className={cn(
                      "relative flex items-center pl-1.5 whitespace-nowrap md:pl-3",
                      COLOURS[piece.place],
                    )}
                    style={{
                      gridColumn: `${piece.from} / ${piece.to}`,
                      gridRow: overlap ? i + 1 : 1,
                    }}
                  >
                    <Name place={piece.place} months={piece.to - piece.from} />
                  </span>
                ))}
                {school && year === Number(SCHOOL.start.slice(0, 4)) && (
                  <span
                    className="flex items-end pb-0.5 pl-1.5 leading-none md:pb-1.5 md:pl-3"
                    style={{
                      gridColumn: `${school.from + 1} / 13`,
                      gridRow: 1,
                    }}
                  >
                    {work.educationTitle}
                  </span>
                )}
              </div>
              {school && (
                <span
                  className="bg-stripe-burnt mt-[3px] block h-[7px] md:mt-[6px] md:h-[14px]"
                  style={{
                    marginLeft: `${((school.from - 1) / 12) * 100}%`,
                    marginRight: `${((13 - school.to) / 12) * 100}%`,
                  }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
