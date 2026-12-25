import type { CSSProperties } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { work } from "@/content/work";
import {
  Heading,
  LinkRow,
  Page,
  PageTitle,
  Paragraphs,
  Section,
  Sheet,
  TextLinkTo,
  item,
} from "./page";
import { Straight, Turn } from "./route";

const phones = item(work.projects, 0);
const retrospend = item(work.projects, 1);
const others = work.projects.slice(2);

function Job({
  when,
  place,
  role,
  line,
}: {
  when: string;
  place: string;
  role: string;
  line: string;
}) {
  return (
    <li className="grid gap-x-10 gap-y-1 lg:grid-cols-[230px_1fr]">
      <p className="text-muted-foreground text-[15px] lg:pt-2.5">{when}</p>
      <div>
        <h3 className="font-serif text-[24px] leading-[1.2] font-bold tracking-[-0.01em] text-balance lg:text-[30px]">
          {place}
        </h3>
        <p className="mt-1 text-[17px] font-medium">{role}</p>
        <p className="text-muted-foreground mt-0.5 text-[17px] leading-[1.6]">
          {line}
        </p>
      </div>
    </li>
  );
}

export default function Work() {
  const { education } = work;
  return (
    <Page>
      <section className="relative pb-14 lg:pb-24">
        <div
          className="absolute inset-0"
          style={{ "--turn": "var(--sweep)" } as CSSProperties}
        >
          <Turn
            from="right"
            to="var(--lane-sweep)"
            at="calc(100% - var(--sweep) - 1rem)"
          />
        </div>
        <Shell>
          <Navbar />
          <PageTitle className="px-gutter pt-2 text-[clamp(96px,32vw,220px)] lg:pt-16 lg:text-[min(18.5vw,270px)]">
            {work.title}
          </PageTitle>
        </Shell>
      </section>

      <Section
        id={phones.id}
        className="scroll-mt-8 pb-[calc(var(--turn)+3rem)] lg:pb-[calc(var(--band)+11rem)]"
        stripes={
          <>
            <Turn
              from="var(--lane-sweep)"
              to="right"
              at="calc(100% - var(--band) - 3rem)"
              className="lg:hidden"
            />
            <Turn
              from="var(--lane-sweep)"
              to="var(--lane-left)"
              going="left"
              at="calc(100% - var(--band) - 6rem)"
              className="max-lg:hidden"
            />
          </>
        }
      >
        <Sheet className="lg:p-20">
          <Heading className="max-w-[820px] text-[42px] lg:text-[84px]">
            {phones.title}
          </Heading>
          <div className="mt-7 grid gap-x-20 gap-y-5 lg:mt-14 lg:grid-cols-[6fr_5fr]">
            <Paragraphs text={phones.paragraphs.slice(0, 1)} lead />
            <Paragraphs
              text={phones.paragraphs.slice(1)}
              className="lg:row-span-2 lg:pt-1.5"
            />
            <LinkRow links={phones.links} className="max-lg:mt-3 lg:self-end" />
          </div>
        </Sheet>
      </Section>

      <Section
        id={retrospend.id}
        className="scroll-mt-8 pt-10 lg:pt-0"
        stripes={<Straight lane="var(--lane-left)" className="max-lg:hidden" />}
      >
        <div className="lg:pl-[calc(var(--band)+4*var(--unit))]">
          <Heading className="text-[42px] lg:text-[72px]">
            {retrospend.title}
          </Heading>
          <div className="mt-6 grid gap-x-20 gap-y-8 lg:mt-9 lg:grid-cols-2">
            <Paragraphs text={retrospend.paragraphs} lead />
            <ul className="text-muted-foreground marker:text-rust list-disc space-y-3 pl-5 text-[17px] leading-[1.6] text-pretty lg:pt-1.5">
              {retrospend.features.map((feature) => (
                <li key={feature} className="pl-1">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <LinkRow links={retrospend.links} className="mt-6 lg:mt-8" />
        </div>
      </Section>

      <Section
        className="pt-20 pb-[calc(var(--turn)+4rem)] lg:pt-28 lg:pb-[calc(var(--band)+12rem)]"
        stripes={
          <>
            <Turn
              from="left"
              to="var(--lane-right)"
              at="calc(100% - var(--turn) - 1rem)"
              className="lg:hidden"
            />
            <Turn
              from="var(--lane-left)"
              to="var(--lane-right)"
              going="right"
              at="calc(100% - var(--band) - 6rem)"
              className="max-lg:hidden"
            />
          </>
        }
      >
        <div className="space-y-20 lg:pl-[calc(var(--band)+4*var(--unit))]">
          {others.map((project) => (
            <div
              key={project.id}
              id={project.id}
              className="grid scroll-mt-8 gap-x-20 gap-y-5 lg:grid-cols-2"
            >
              <Heading>{project.title}</Heading>
              <div>
                <Paragraphs
                  text={[...project.paragraphs, ...project.features]}
                />
                {project.links.length > 0 && (
                  <LinkRow links={project.links} className="mt-5" />
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        className="pb-[calc(var(--band)+5rem)] lg:pb-[calc(var(--band)+8rem)]"
        stripes={
          <Turn
            from="var(--lane-right)"
            to="left"
            at="calc(100% - var(--band) - 1rem)"
          />
        }
      >
        <Sheet className="lg:mr-[calc(var(--band)+3*var(--unit))]">
          <Heading>{work.jobsTitle}</Heading>
          <ul className="mt-8 space-y-9 lg:mt-12 lg:space-y-11">
            {work.jobs.map((job) => (
              <Job key={job.place} {...job} />
            ))}
          </ul>
          <Heading className="mt-14 lg:mt-20">{work.educationTitle}</Heading>
          <ul className="mt-8 lg:mt-12">
            <Job {...education} role={education.subject} />
          </ul>
          <p className="mt-12 lg:mt-16 lg:pl-[270px]">
            <TextLinkTo link={work.more} />
          </p>
        </Sheet>
      </Section>
    </Page>
  );
}
