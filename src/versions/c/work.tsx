import type { Point } from "@/components/stripes";
import { Shell } from "@/components/ui/shell";
import { work, type Project } from "@/content/work";
import { Entry, Heading, Page, Prose, Section, TextLinks, Title } from "./page";
import { Band, OFF, Wall } from "./stripes";

/*
 * The phone this site runs on, showing the home page through a cracked screen.
 * Drawn in hundredths of a pitch from the middle of the top edge.
 */
const SCREEN = { x: -409, y: 21, width: 818, height: 1700, rx: 94 };
const HOME_BAND: Point[] = [
  [2.2, -OFF],
  [2.2, 7.2],
  [-OFF, 7.2],
];

/** Where it hit the floor. Three cracks run from here across the glass. */
const IMPACT = "430 500";
const CRACKS = ["-1600 -2060", "-5000 -480", "-4400 3000"] as const;
/** The pieces between the cracks, each turned a little out of place. */
const SHARDS = [
  { id: "top", edge: `L${CRACKS[0]}H3000V500`, turn: 5 },
  { id: "upper", edge: `L${CRACKS[0]}L${CRACKS[1]}`, turn: 2.2 },
  { id: "lower", edge: `L${CRACKS[1]}L${CRACKS[2]}`, turn: 0 },
  { id: "bottom", edge: `L${CRACKS[2]}V4000H3000V500`, turn: -2.8 },
];

function Phone() {
  return (
    <>
      <clipPath id="screen">
        <rect {...SCREEN} />
      </clipPath>
      <g clipPath="url(#screen)">
        <rect {...SCREEN} className="fill-stripe-brown" />
        {SHARDS.map(({ id, edge, turn }) => (
          <g key={id} transform={`rotate(${turn} ${IMPACT})`}>
            <clipPath id={id}>
              <path d={`M${IMPACT}${edge}Z`} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
              <rect
                x={-900}
                y={-400}
                width={1800}
                height={2600}
                className="fill-background"
              />
              <Band points={HOME_BAND} />
            </g>
            {/* Covers the pale line the clip leaves where brown meets brown. */}
            <path
              className="stroke-stripe-brown"
              strokeWidth={3}
              d={`M${IMPACT}${edge}Z`}
            />
          </g>
        ))}
      </g>
      <circle cy={102} r={28} className="fill-stripe-brown" />
      <rect {...SCREEN} className="stroke-stripe-brown" strokeWidth={46} />
    </>
  );
}

function ProjectText({ project }: { project: Project }) {
  return (
    <>
      <Prose paragraphs={project.paragraphs} />
      {project.features.length > 0 && (
        <ul className="mt-8 max-w-[640px] space-y-3 text-[18px] leading-[1.5] font-medium md:text-[20px]">
          {project.features.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
      {project.links.length > 0 && (
        <TextLinks links={project.links} className="mt-6 max-w-[640px]" />
      )}
    </>
  );
}

export default function WorkPage() {
  const [phones, ...projects] = work.projects;
  const { education, more } = work;
  return (
    <Page name="work">
      <div className="relative h-[calc(10*var(--p)+20vw)] lg:h-[calc(9.8*var(--p))]">
        <Shell className="px-gutter pt-2 lg:pt-[3vw]">
          <Title>{work.title}</Title>
        </Shell>
        <Wall className="top-[calc(20vw+1*var(--p))] left-[64%] rotate-[14deg] lg:top-[calc(0.6*var(--p))] lg:left-[calc(50%+26vw)]">
          <Phone />
        </Wall>
      </div>

      {phones && (
        <div data-ground="brown" className="relative">
          <Shell className="px-gutter py-20 lg:py-32">
            <Section id={phones.id} title={phones.title}>
              <ProjectText project={phones} />
            </Section>
          </Shell>
        </div>
      )}

      <Shell className="px-gutter space-y-24 pt-24 lg:space-y-36 lg:pt-36">
        {projects.map((project) => (
          <Section key={project.id} id={project.id} title={project.title}>
            <ProjectText project={project} />
          </Section>
        ))}
        <section>
          <Heading>{work.jobsTitle}</Heading>
          <ul className="mt-10 space-y-11 lg:mt-14">
            {work.jobs.map((job) => (
              <Entry key={job.place} name={job.place}>
                <p className="text-foreground font-medium">{job.role}</p>
                <p>{job.when}</p>
                <p>{job.line}</p>
              </Entry>
            ))}
          </ul>
        </section>
        <section className="pb-20 lg:pb-28">
          <Heading>{work.educationTitle}</Heading>
          <ul className="mt-10 lg:mt-14">
            <Entry name={education.place}>
              <p className="text-foreground font-medium">{education.subject}</p>
              <p>{education.when}</p>
              <p>{education.line}</p>
            </Entry>
          </ul>
          <TextLinks links={[more]} className="mt-12" />
        </section>
      </Shell>
    </Page>
  );
}
