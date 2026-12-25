import type { CSSProperties, ReactNode } from "react";
import { work, type Job } from "@/content/work";
import { cn } from "@/lib/utils";
import { FIELDS, type FieldColor } from "./fields";
import "./job-wall.css";

/** In the order of `work.jobs`: the four stripes. */
const COLORS: FieldColor[] = ["burnt", "brown", "orange", "amber"];

/**
 * The months behind dates the content only has in words: two summers, not the
 * year between them, and college from the autumn of 2022 until the move in
 * December 2024.
 */
const SUMMERS: Record<string, [string, string][]> = {
  GlobalFoundries: [
    ["2024-05", "2024-08"],
    ["2023-05", "2023-08"],
  ],
};
const SCHOOL: [string, string] = ["2022-09", "2024-12"];

const monthOf = (date: string) => {
  const [year = 0, month = 1] = date.split("-").map(Number);
  return year * 12 + month - 1;
};
const thisMonth = () => monthOf(new Date().toISOString().slice(0, 7));

/** One row a month, this month on top. */
const rows = (now: number, start: number, end: number) =>
  `${now - end + 1} / ${now - start + 2}`;

function Details({ role, when, line }: Pick<Job, "role" | "when" | "line">) {
  return (
    <div className="text-[15px] leading-[1.4] text-pretty md:text-[16px]">
      <p className="flex flex-wrap gap-x-3 font-medium">
        <span>{role}</span>
        <span className="font-normal">{when}</span>
      </p>
      <p className="mt-0.5">{line}</p>
    </div>
  );
}

const PLACE =
  "font-serif text-[20px] leading-[1.15] font-extrabold tracking-tight text-balance md:text-[24px] xl:text-[28px]";

/**
 * Time from the bottom up, drawn to scale: the height of a field is how long it
 * lasted, and what happened at once overlaps. School lies under everything
 * else. The months with nothing in them stay empty.
 */
export function JobWall() {
  const now = thisMonth();
  const first = monthOf(work.jobs.at(-1)!.start);
  const years: number[] = [];
  for (let y = Math.floor(now / 12); y >= Math.floor(first / 12); y--) {
    years.push(y);
  }
  const { education } = work;
  const school: [number, number] = [monthOf(SCHOOL[0]), monthOf(SCHOOL[1])];

  const field = (
    key: string,
    color: FieldColor,
    [start, end]: [string, string | null],
    className: string,
    children: ReactNode,
  ) => (
    <div
      key={key}
      className={cn(FIELDS[color], className)}
      style={{ gridRow: rows(now, monthOf(start), end ? monthOf(end) : now) }}
    >
      {children}
    </div>
  );

  return (
    <div className="job-wall">
      {years.map((year) => (
        <div
          key={year}
          aria-hidden
          className={cn("job-wall-year", year === years.at(-1) && "first")}
          style={{
            gridRow: rows(
              now,
              Math.max(first, year * 12),
              Math.min(now, year * 12 + 11),
            ),
          }}
        >
          <span>{year}</span>
        </div>
      ))}

      <ol className="contents">
        {work.jobs.map((job, i) => {
          const color = COLORS[i % COLORS.length]!;
          const text = (
            <div className="job-wall-text">
              <h3 className={PLACE}>{job.place}</h3>
              <Details {...job} />
            </div>
          );
          const summers = SUMMERS[job.place];
          if (summers) {
            const [latest, ...earlier] = summers;
            return (
              <li key={job.place} className="contents">
                {latest &&
                  field(
                    "latest",
                    color,
                    latest,
                    "job-wall-summer latest",
                    <p aria-hidden className={PLACE}>
                      {job.place}
                    </p>,
                  )}
                {earlier.map((months) =>
                  field(months[0], color, months, "job-wall-summer", text),
                )}
              </li>
            );
          }
          const alone =
            monthOf(job.start) > monthOf(SCHOOL[1]) ||
            (job.end !== null && monthOf(job.end) < monthOf(SCHOOL[0]));
          return (
            <li key={job.place} className="contents">
              {field(
                job.place,
                color,
                [job.start, job.end],
                alone ? "job-wall-alone" : "job-wall-beside",
                text,
              )}
            </li>
          );
        })}
      </ol>

      <section className="contents">
        <div
          className={cn(FIELDS.cream, "job-wall-school")}
          style={{ gridRow: rows(now, ...school) }}
        />
        <div
          className="job-wall-school-text"
          style={
            {
              // The year without a summer job in it, if there's no column free.
              "--between": rows(now, monthOf("2023-09"), monthOf("2024-04")),
              "--school": rows(now, ...school),
            } as CSSProperties
          }
        >
          <h2 className={PLACE}>{work.educationTitle}</h2>
          <h3 className="mt-0.5 mb-1 font-serif text-[18px] leading-[1.15] font-bold md:text-[20px]">
            {education.place}
          </h3>
          <Details {...education} role={education.subject} />
        </div>
      </section>
    </div>
  );
}
