import { strandPath, Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { h1, h2, link, prose, titleTop } from "@/components/ui/text-styles";
import { work, workMeta, type Job, type Project } from "@/content/work";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";
import { versioned } from "@/versions";

export const metadata = pageMetadata(workMeta);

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
    <ul className="max-w-[620px] space-y-3 text-[1.0625rem] leading-[1.5] font-medium text-pretty lg:max-w-[460px] lg:space-y-4 lg:text-[1.1875rem]">
      {project.features.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

function ProjectSection({ project }: { project: Project }) {
  const { title, paragraphs, features } = project;
  const half = paragraphs.length > 2 ? Math.ceil(paragraphs.length / 2) : 0;
  return (
    <section id={project.id} className="scroll-mt-8">
      <h2 className={cn(h2, "mb-5 lg:mb-6")}>{title}</h2>
      {half > 0 ? (
        <div className="grid gap-x-14 gap-y-4 lg:grid-cols-2">
          <Paragraphs texts={paragraphs.slice(0, half)} />
          <Paragraphs texts={paragraphs.slice(half)} />
        </div>
      ) : (
        <Paragraphs texts={paragraphs} />
      )}
      {features.length > 0 && (
        <div className="mt-6">
          <Features project={project} />
        </div>
      )}
      <Links project={project} />
    </section>
  );
}

/** The project the line steps in for, with its features in the bend. */
function ProjectInBend({ project }: { project: Project }) {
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
      <div className="lg:pl-gutter lg:pr-10 xl:pr-14">
        <h2 className={cn(h2, "mb-5 lg:mb-6")}>{project.title}</h2>
        <Paragraphs texts={project.paragraphs} />
        <div className="mt-6 lg:hidden">
          <Features project={project} />
        </div>
        <Links project={project} />
      </div>
      <div className="pr-gutter relative hidden pt-16 pb-16 pl-[calc(var(--band)+4rem)] lg:block xl:pl-[calc(var(--band)+5rem)]">
        <Features project={project} />
      </div>
    </section>
  );
}

/** A stop: the strand turns off towards the job and ends in a round cap. */
function Stop({ direction }: { direction: "down" | "right" }) {
  const down = direction === "down";
  return (
    <svg
      aria-hidden
      viewBox={down ? "0 0 74 100" : "0 0 74 74"}
      className={cn(
        "stroke-stripe-brown absolute fill-none",
        down
          ? "top-0 left-0 hidden h-[100px] w-[74px] lg:block"
          : "top-0 left-0 size-(--stop) lg:hidden",
      )}
      strokeWidth={14}
      strokeLinecap="round"
    >
      <path
        d={
          down
            ? strandPath(
                [
                  [74, 7],
                  [7, 7],
                  [7, 92],
                ],
                0,
                60,
              )
            : strandPath(
                [
                  [7, 0],
                  [7, 60],
                  [66, 60],
                ],
                0,
                46,
              )
        }
      />
    </svg>
  );
}

function JobText({
  role,
  place,
  when,
  line,
}: Pick<Job, "role" | "place" | "when" | "line">) {
  return (
    <>
      <h3 className="font-serif text-[1.4375rem] leading-[1.2] font-bold lg:text-[1.25rem] xl:text-[1.4375rem]">
        {place}
      </h3>
      <p className="mt-1.5 text-[1rem] font-medium">{role}</p>
      <p className="text-muted-foreground mt-0.5 text-[0.9375rem]">{when}</p>
      <p className="text-muted-foreground mt-2.5 text-[1rem] leading-[1.6] text-pretty">
        {line}
      </p>
    </>
  );
}

/**
 * The jobs hang off one brown strand. On desktop it branches off the line
 * itself, so the job I still have is the stop closest to it, and it runs back
 * to where the first one started. On phones it comes down from the left edge.
 */
function Jobs() {
  return (
    <section className="relative [--stop:calc(var(--pitch)*3.7)] lg:pr-(--clear)">
      <h2 className={cn(h2, "px-gutter relative mb-6 lg:mb-16")}>
        {work.jobsTitle}
      </h2>
      <div className="lg:pl-gutter relative">
        <div
          aria-hidden
          className="border-stripe-brown absolute top-[calc(-67px+14px)] -right-(--stroke) left-[calc(var(--gutter)+67px)] hidden h-[67px] rounded-br-[67px] border-r-14 border-b-14 lg:block"
        />
        <svg
          aria-hidden
          viewBox="0 0 74 74"
          className="stroke-stripe-brown absolute top-0 left-[calc(var(--gutter)+var(--stroke)-var(--stop))] size-(--stop) overflow-visible fill-none lg:hidden"
          strokeWidth={14}
        >
          <path
            d={strandPath(
              [
                [-500, 14],
                [67, 14],
                [67, 74],
              ],
              0,
              46,
            )}
          />
        </svg>
        <ol className="pt-(--stop) lg:flex lg:flex-row-reverse lg:pt-0">
          {work.jobs.map((job, i) => (
            <li
              key={job.place}
              className="ml-gutter pr-gutter relative pb-10 pl-[calc(var(--stop)+19px)] last:pb-0 lg:ml-0 lg:min-w-0 lg:flex-1 lg:pt-[116px] lg:pr-4 lg:pl-0 xl:pr-5"
            >
              {i < work.jobs.length - 1 && (
                <span
                  aria-hidden
                  className="bg-stripe-brown absolute inset-y-0 left-0 w-(--stroke) lg:hidden"
                />
              )}
              <Stop direction="right" />
              <Stop direction="down" />
              <div className="relative pt-[17px] md:pt-[47px] lg:pt-0">
                <JobText {...job} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * The line steps in between Retrospend's two halves, goes back out to the port
 * and lets the jobs strand off on its way down. Below 1024px it turns off
 * under the title and comes back at the footer.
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
            {first && <ProjectSection project={first} />}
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

export default versioned("work", WorkPage);
