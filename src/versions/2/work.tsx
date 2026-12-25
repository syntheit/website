import Image from "next/image";
import type { ComponentType } from "react";
import { Turn } from "@/components/stripes";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { h1, h2, link, prose, titleTop } from "@/components/ui/text-styles";
import { work, type Job, type Project } from "@/content/work";
import { cn } from "@/lib/utils";
import { Calendar } from "./calendar";
import {
  ClubBoard,
  Lock,
  Mac,
  Phone,
  Wafer,
  type DrawingProps,
} from "./drawings";
import people from "./retrospend-people.webp";

/** All the people and amounts in it are made up. */
const PEOPLE_ALT =
  "Part of Retrospend's People screen with demo data: three friends, each with one balance made up of two or three currencies.";

const BEFORE_PORT_BEND = "calc(100% - var(--port) + var(--bend))";
const AFTER_STEP_BEND = "calc(var(--step) + var(--bend))";

function Paragraphs({
  texts,
  className,
}: {
  texts: string[];
  className?: string;
}) {
  return (
    <div className={cn(prose, "max-w-[620px]", className)}>
      {texts.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

function Links({ project }: { project: Project }) {
  if (project.links.length === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-x-7 lg:mt-6">
      {project.links.map((item) => (
        <SmartLink key={item.href} link={item} className={link} />
      ))}
    </div>
  );
}

function Features({ project }: { project: Project }) {
  return (
    <ul className="max-w-[620px] space-y-3 text-[1.0625rem] leading-[1.5] font-medium text-pretty">
      {project.features.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

function ProjectSection({ project }: { project: Project }) {
  return (
    <section id={project.id} className="scroll-mt-8">
      <h2 className={cn(h2, "mb-5 lg:mb-6")}>{project.title}</h2>
      <Paragraphs texts={project.paragraphs} />
      {project.features.length > 0 && (
        <div className="mt-6">
          <Features project={project} />
        </div>
      )}
      <Links project={project} />
    </section>
  );
}

/** The phone stands beside the text; on a phone it lies down above it. */
function PhonesSection({ project }: { project: Project }) {
  return (
    <section id={project.id} className="relative scroll-mt-8">
      <h2 className={cn(h2, "mb-5 lg:mb-6")}>{project.title}</h2>
      <Phone
        lying
        className="mt-7 mb-7 h-auto w-full max-w-[420px] lg:hidden"
      />
      <div className="lg:max-w-[calc(100%-14rem)] xl:max-w-[600px]">
        <Paragraphs texts={project.paragraphs} />
        <Links project={project} />
      </div>
      <Phone className="absolute right-0 bottom-2 hidden h-auto w-[176px] lg:block xl:w-[256px]" />
    </section>
  );
}

/** The project the line steps in for, with a piece of the app in the bend. */
function ProjectInBend({ project }: { project: Project }) {
  const screenshot = (className: string) => (
    <Image
      src={people}
      alt={PEOPLE_ALT}
      sizes="(min-width: 1024px) 460px, (min-width: 480px) 420px, 85vw"
      className={cn("h-auto w-full", className)}
    />
  );
  return (
    <section
      id={project.id}
      className="px-gutter relative scroll-mt-8 lg:grid lg:grid-cols-[var(--step)_1fr] lg:px-0"
    >
      <Turn
        corner="tl"
        className="top-[calc(var(--band)*-1)] bottom-1/2 hidden lg:block"
        style={{ left: "var(--step)", right: BEFORE_PORT_BEND }}
      />
      <Turn
        corner="bl"
        className="top-[calc(50%-1px)] bottom-[calc(var(--band)*-1)] hidden lg:block"
        style={{ left: "var(--step)", right: BEFORE_PORT_BEND }}
      />
      <div className="lg:pl-gutter lg:pr-10 lg:pb-4 xl:pr-14">
        <h2 className={cn(h2, "mb-5 lg:mb-6")}>{project.title}</h2>
        <Paragraphs texts={project.paragraphs} />
        <div className="mt-6">
          <Features project={project} />
        </div>
        {screenshot("mt-8 max-w-[420px] lg:hidden")}
        <Links project={project} />
      </div>
      <div className="pr-gutter relative hidden items-center py-14 pl-[calc(var(--band)+3rem)] lg:flex xl:pl-[calc(var(--band)+4.5rem)]">
        {screenshot("max-w-[min(100%,460px)]")}
      </div>
    </section>
  );
}

function JobText({
  role,
  place,
  when,
  line,
}: Pick<Job, "role" | "place" | "when" | "line">) {
  return (
    <div>
      <h3 className="font-serif text-[min(1.5rem,calc(6.8vw-0.25rem))] leading-[1.15] font-bold text-balance [overflow-wrap:anywhere] lg:text-[1.75rem]">
        {place}
      </h3>
      <p className="mt-1.5 text-[1rem] font-medium lg:text-[1.0625rem]">
        {role}
      </p>
      <p className="text-muted-foreground mt-0.5 text-[1rem]">{when}</p>
      <p className="text-muted-foreground mt-2 max-w-[460px] text-[1rem] leading-[1.55] text-pretty lg:text-[1.0625rem]">
        {line}
      </p>
    </div>
  );
}

/** What was made there, or for UncommonX where he was at the time. */
const DRAWINGS: Record<
  string,
  { Drawing: ComponentType<DrawingProps>; height: string }
> = {
  "New Reach": { Drawing: Mac, height: "lg:h-[172px]" },
  "Rensselaer Union": { Drawing: ClubBoard, height: "lg:h-[180px]" },
  GlobalFoundries: { Drawing: Wafer, height: "lg:h-[200px]" },
  UncommonX: { Drawing: Lock, height: "lg:h-[212px]" },
};

/**
 * Thought about: rings like a tree's, one per year (pretty, and unreadable on
 * a phone), blocks as tall as the job was long with the drawing inside (four
 * months leaves no room for words), and this: a calendar for when, and under
 * it one drawing per job for what.
 */
function Jobs() {
  return (
    <section className="px-gutter relative lg:pr-[calc(var(--clear)+3rem)]">
      <h2 className={cn(h2, "mb-6 lg:mb-8")}>{work.jobsTitle}</h2>
      <Calendar />
      <ol className="mt-12 grid gap-x-14 gap-y-11 lg:mt-20 lg:grid-cols-2 lg:gap-y-20">
        {work.jobs.map((job) => {
          const { Drawing, height } = DRAWINGS[job.place] ?? {};
          return (
            <li
              key={job.place}
              className="grid grid-cols-[min(26vw,104px)_minmax(0,1fr)] gap-x-[min(4.5vw,24px)] md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-10 lg:block"
            >
              {Drawing && (
                <div className="flex lg:mb-6 lg:h-[212px] lg:items-end">
                  <Drawing
                    className={cn(
                      "h-auto max-h-[212px] w-full self-start lg:w-auto lg:self-end",
                      height,
                    )}
                  />
                </div>
              )}
              <JobText {...job} />
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/**
 * The line steps in between Retrospend's two halves, goes back out to the port
 * and carries on to the footer. Below 1024px it turns off under the title and
 * comes back at the footer.
 */
function WorkPage() {
  const { education, more } = work;
  const [first, second, ...rest] = work.projects;
  return (
    <Page>
      <div className="[--step:37%]">
        <div className="relative lg:pb-[calc(var(--band)+4.5rem)]">
          <Turn
            corner="br"
            className="inset-y-0 hidden lg:block"
            style={{ left: AFTER_STEP_BEND }}
          />
          <div className="relative pb-[calc(var(--band)+2.25rem)] lg:pb-14">
            <Turn corner="br" className="inset-y-0 lg:hidden" />
            <Navbar />
            <h1 className={cn(h1, titleTop, "px-gutter relative")}>
              {work.title}
            </h1>
          </div>
          <div className="px-gutter relative pt-14 lg:pt-0 lg:pr-[calc(var(--clear)+3rem)]">
            {first && <PhonesSection project={first} />}
          </div>
        </div>

        <div className="pt-16 lg:pt-0">
          {second && <ProjectInBend project={second} />}
        </div>

        <div className="relative">
          <Turn
            corner="tr"
            className="inset-y-0 hidden lg:block"
            style={{ left: AFTER_STEP_BEND }}
          />
          <div className="px-gutter relative space-y-16 pt-16 lg:pt-[calc(var(--band)+3.5rem)] lg:pr-[calc(var(--clear)+3rem)]">
            {rest.map((project) => (
              <ProjectSection key={project.id} project={project} />
            ))}
          </div>

          <div className="pt-20 lg:pt-28">
            <Jobs />
          </div>

          <section className="px-gutter relative pt-16 pb-16 lg:pt-24 lg:pr-[calc(var(--clear)+3rem)] lg:pb-4">
            <h2 className={cn(h2, "mb-6")}>{work.educationTitle}</h2>
            <JobText
              place={education.place}
              role={education.subject}
              when={education.when}
              line={education.line}
            />
            <p className="mt-8">
              <SmartLink link={more} className={link} />
            </p>
          </section>
          <Footer from="left" straightFromLg />
        </div>
      </div>
    </Page>
  );
}

export default WorkPage;
