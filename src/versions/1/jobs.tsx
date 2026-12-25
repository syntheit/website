import type { CSSProperties } from "react";

import { work, type Job } from "@/content/work";
import { cn } from "@/lib/utils";
import { FIELDS, type FieldColor } from "./fields";
import "./jobs.css";
import { h2 } from "./text-styles";

/** In the order of `work.jobs`: the four stripes. */
const COLORS: FieldColor[] = ["burnt", "brown", "orange", "amber"];

type Months = [start: string, end: string | null];
/**
 * The months behind dates the content only has in words: two summers, not the
 * year between them, and college from the autumn of 2022 until the move in
 * December 2024.
 */
const SUMMERS: Record<string, Months[]> = {
  GlobalFoundries: [
    ["2023-05", "2023-08"],
    ["2024-05", "2024-08"],
  ],
};
const SCHOOL: Months = ["2022-09", "2024-12"];

const monthOf = (date: string) => {
  const [year = 0, month = 1] = date.split("-").map(Number);
  return year * 12 + month - 1;
};

/** Every month from the first job to now, left to right. */
function timeScale() {
  const now = monthOf(new Date().toISOString().slice(0, 7));
  const first = Math.min(...work.jobs.map((job) => monthOf(job.start)));
  const total = now - first + 1;
  const place = (start: number, end: number) =>
    ({
      left: `${((start - first) / total) * 100}%`,
      width: `${((end - start + 1) / total) * 100}%`,
    }) satisfies CSSProperties;

  const years: { year: number; style: CSSProperties }[] = [];
  for (let y = Math.floor(first / 12); y <= Math.floor(now / 12); y++) {
    const start = Math.max(first, y * 12);
    years.push({ year: y, style: place(start, Math.min(now, y * 12 + 11)) });
  }
  const bar = ([start, end]: Months) =>
    place(monthOf(start), end ? monthOf(end) : now);
  return { years, bar };
}
type Scale = ReturnType<typeof timeScale>;

function Row({
  scale,
  color,
  months,
  place,
  role,
  when,
  line,
}: Pick<Job, "place" | "role" | "when" | "line"> & {
  scale: Scale;
  color: FieldColor;
  months: Months[];
}) {
  return (
    <div className="job-row">
      <div>
        <h3 className="font-serif text-[min(1.3125rem,8vw)] leading-[1.2] font-bold text-balance md:text-[1.4375rem]">
          {place}
        </h3>
        <p className="mt-1 flex flex-wrap gap-x-3 text-[1rem] leading-[1.5]">
          <span className="font-medium">{role}</span>
          <span className="text-muted-foreground">{when}</span>
        </p>
        <p className="text-muted-foreground text-[1rem] leading-[1.5] text-pretty">
          {line}
        </p>
      </div>
      <div aria-hidden className="job-track">
        {scale.years.map(({ year, style }) => (
          <span key={year} className="job-year" style={style} />
        ))}
        {months.map((stretch) => (
          <span
            key={stretch[0]}
            className={cn("job-bar", FIELDS[color])}
            style={scale.bar(stretch)}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * One bar a job on the same stretch of time, drawn to scale, so what happened
 * at once lines up and the gaps show. School follows on the same scale.
 */
export function Jobs() {
  const scale = timeScale();
  const { education } = work;
  return (
    <>
      <h2 className={cn(h2, "max-md:text-[min(2rem,8.7vw)]")}>
        {work.jobsTitle}
      </h2>
      <div aria-hidden className="job-row pt-7">
        <div className="max-lg:hidden" />
        <div data-title className="job-years">
          {scale.years.map(({ year, style }) => (
            <span key={year} style={style}>
              {year}
            </span>
          ))}
        </div>
      </div>
      <ol>
        {work.jobs.map((job, i) => (
          <li key={job.place}>
            <Row
              {...job}
              scale={scale}
              color={COLORS[i % COLORS.length]!}
              months={SUMMERS[job.place] ?? [[job.start, job.end]]}
            />
          </li>
        ))}
      </ol>
      <h2 className={cn(h2, "pt-14 pb-2")}>{work.educationTitle}</h2>
      <Row
        {...education}
        role={education.subject}
        scale={scale}
        color="cream"
        months={[SCHOOL]}
      />
    </>
  );
}
