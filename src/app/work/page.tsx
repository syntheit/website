import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { StripeDivider } from "@/components/ui/stripe-divider";
import type { TextLink } from "@/content/types";
import { work, workMeta } from "@/content/work";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";

export const metadata = pageMetadata(workMeta);

function ExternalLink({ link }: { link: TextLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-rust hover:text-foreground text-[14px] font-medium underline underline-offset-4 transition-colors"
    >
      {link.label}
    </a>
  );
}

function Row({
  when,
  title,
  place,
  line,
}: {
  when: string;
  title: string;
  place: string;
  line: string;
}) {
  return (
    <li className="border-border grid gap-x-8 gap-y-1 border-b py-5 last:border-b-0 sm:grid-cols-[190px_1fr]">
      <div className="text-muted-foreground text-[13px] sm:pt-1">{when}</div>
      <div>
        <h3 className="font-serif text-[18px] font-bold">{place}</h3>
        <p className="text-rust text-[14px]">{title}</p>
        <p className="text-muted-foreground mt-1 text-[14px] leading-[1.6]">
          {line}
        </p>
      </div>
    </li>
  );
}

function WorkPage() {
  const { education, more } = work;
  return (
    <main className="bg-background min-h-screen overflow-x-clip">
      <Shell>
        <Navbar />

        <div className="px-gutter pt-16 pb-16">
          <div className="mx-auto max-w-[680px]">
            <h1 className="mb-12 font-serif text-[52px] leading-[1.1] font-black">
              {work.title}
            </h1>

            <div className="space-y-14">
              {work.projects.map((project) => (
                <section
                  key={project.id}
                  id={project.id}
                  className="scroll-mt-8"
                >
                  <h2 className="mb-4 font-serif text-[28px] font-extrabold tracking-tight">
                    {project.title}
                  </h2>
                  <div className="text-muted-foreground space-y-4 text-[16px] leading-[1.75]">
                    {project.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                    {project.features.length > 0 && (
                      <ul className="marker:text-rust list-disc space-y-1 pl-5">
                        {project.features.map((text) => (
                          <li key={text}>{text}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {project.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                      {project.links.map((link) => (
                        <ExternalLink key={link.href} link={link} />
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>

        <StripeDivider />

        <div className="px-gutter py-16">
          <div className="mx-auto max-w-[680px]">
            <h2 className="mb-3 font-serif text-[28px] font-extrabold tracking-tight">
              {work.jobsTitle}
            </h2>
            <ul>
              {work.jobs.map((job) => (
                <Row
                  key={job.place}
                  when={job.when}
                  title={job.role}
                  place={job.place}
                  line={job.line}
                />
              ))}
            </ul>

            <h2 className="mt-12 mb-3 font-serif text-[28px] font-extrabold tracking-tight">
              {work.educationTitle}
            </h2>
            <ul>
              <Row
                when={education.when}
                title={education.subject}
                place={education.place}
                line={education.line}
              />
            </ul>

            <p className="mt-10">
              <ExternalLink link={more} />
            </p>
          </div>
        </div>

        <StripeDivider reversed />

        <Footer />
      </Shell>
    </main>
  );
}

export default versioned("work", WorkPage);
