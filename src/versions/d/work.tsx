import { cn } from "@/lib/utils";
import { work, type Project } from "@/content/work";
import {
  Masthead,
  NextStop,
  RoutePage,
  SiteFooter,
  SmartLink,
  Spine,
  heading,
  prose,
  textLink,
} from "./page";
import { Track } from "./track";

const HREF = "/work";

/** On wide screens, text starts where the line comes down beside the nav. */
const columns =
  "pr-6 pl-[var(--text)] md:pr-[var(--gutter)] xl:grid xl:grid-cols-[calc(100%+var(--gutter)-var(--stem)+3.5rem)_minmax(0,1fr)]";

function ProjectSection({ project }: { project: Project }) {
  return (
    <section id={project.id} className={cn(columns, "scroll-mt-10")}>
      <h2 className={cn(heading, "mb-5 xl:pr-12")}>{project.title}</h2>
      <div>
        <div className={prose}>
          {project.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {project.features.length > 0 && (
          <ul className="text-muted-foreground marker:text-rust mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.6] md:text-[18px]">
            {project.features.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        )}
        {project.links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 md:gap-y-1">
            {project.links.map((link) => (
              <li key={link.href}>
                <SmartLink link={link} className={textLink} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function StopRow(row: {
  when: string;
  what: string;
  place: string;
  line: string;
}) {
  return (
    <li className={cn(columns, "relative")}>
      {/* The stop itself */}
      <Track
        line="brown"
        shape="h"
        className="top-[0.9rem] left-[calc(var(--spine)+var(--t)-1px)] h-[7px] w-3.5 [--single:5px] md:top-[1.05rem] md:w-9 md:[--single:9px] xl:left-[calc(100%-var(--stem)-1px)] xl:w-8"
      />
      <div className="relative xl:col-start-2">
        <h3 className="font-serif text-[25px] leading-[1.25] font-extrabold tracking-tight md:text-[32px]">
          {row.place}
        </h3>
        <p className="text-muted-foreground text-[16px] md:text-[17px] xl:absolute xl:top-1.5 xl:right-[calc(100%+6rem)] xl:w-max">
          {row.when}
        </p>
        <p className="mt-2 text-[17px] md:text-[18px] xl:mt-1">{row.what}</p>
        <p className="text-muted-foreground mt-0.5 text-[17px] leading-[1.6] md:text-[18px]">
          {row.line}
        </p>
      </div>
    </li>
  );
}

export default function Work() {
  const { education } = work;
  return (
    <RoutePage href={HREF}>
      <Masthead href={HREF} title={work.title} />

      <div className="relative pt-12 pb-16 md:pt-20 md:pb-32">
        <Spine href={HREF} from="above" className="xl:hidden" />
        <Track
          line="brown"
          shape="tl"
          className="top-[calc(-1*var(--t))] left-[var(--spine)] hidden h-1/2 w-[calc(var(--turn)+1px)] xl:block"
        />
        <Track
          line="brown"
          shape="bl"
          className="right-[calc(var(--stem)+var(--turn))] bottom-0 left-[var(--spine)] hidden h-3/5 xl:block"
        />
        <div className="space-y-16 md:space-y-28">
          {work.projects.map((project) => (
            <ProjectSection key={project.id} project={project} />
          ))}
        </div>
      </div>

      <div className="relative pt-2 xl:pt-20">
        <Spine href={HREF} className="xl:hidden" />
        <Track
          line="brown"
          shape="tr"
          className="top-[calc(-1*var(--t))] right-[var(--stem)] bottom-0 hidden w-[calc(var(--turn)+1px)] xl:block"
        />
        <section>
          <div className={columns}>
            <h2 className={cn(heading, "mb-10 xl:pr-24 xl:text-right")}>
              {work.jobsTitle}
            </h2>
          </div>
          <ul className="space-y-11 md:space-y-14">
            {work.jobs.map((job) => (
              <StopRow
                key={job.place}
                when={job.when}
                what={job.role}
                place={job.place}
                line={job.line}
              />
            ))}
          </ul>
        </section>
        <section className="pt-16 md:pt-24">
          <div className={columns}>
            <h2 className={cn(heading, "mb-10 xl:pr-24 xl:text-right")}>
              {work.educationTitle}
            </h2>
          </div>
          <ul>
            <StopRow
              when={education.when}
              what={education.subject}
              place={education.place}
              line={education.line}
            />
          </ul>
        </section>
        <div className={cn(columns, "pt-12 md:pt-16")}>
          <p className="xl:col-start-2">
            <SmartLink link={work.more} className={textLink} />
          </p>
        </div>
      </div>

      <NextStop href={HREF} from="stem" />
      <SiteFooter />
    </RoutePage>
  );
}
