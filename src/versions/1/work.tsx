import { Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { h1, h2, link, prose, titleTop } from "@/components/ui/text-styles";
import { work, type Project } from "@/content/work";
import { cn } from "@/lib/utils";
import { JobWall } from "./job-wall";
import { Navbar } from "./navbar";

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
    <ul className="max-w-[620px] space-y-3 text-[17px] leading-[1.5] font-medium text-pretty lg:max-w-[460px] lg:space-y-4 lg:text-[19px]">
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

/**
 * The line steps in between Retrospend's two halves, goes back out to the port
 * and runs down past the jobs. Below 1024px it turns off
 * under the title and comes back at the footer.
 */
export default function WorkPage() {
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

          <section className="relative pt-20 lg:pt-28">
            <h2
              className={cn(
                h2,
                "px-gutter mb-8 max-md:text-[min(32px,8.7vw)] lg:mb-10",
              )}
            >
              {work.jobsTitle}
            </h2>
            <JobWall />
            <p className="px-gutter pt-10 pb-14 lg:pb-2">
              <SmartLink link={work.more} className={link} />
            </p>
          </section>
          <Footer from="left" straightFromLg />
        </div>
      </div>
    </Page>
  );
}
