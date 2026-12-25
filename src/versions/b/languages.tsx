import type { CSSProperties } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { languages, type LanguageId, type Mistake } from "@/content/languages";
import { cn } from "@/lib/utils";
import {
  Heading,
  LinkRow,
  Page,
  PageTitle,
  Paragraphs,
  Section,
  Sheet,
} from "./page";
import { Turn } from "./route";

const NAMES = Object.fromEntries(
  languages.list.map(({ id, name }) => [id, name]),
) as Record<LanguageId, string>;

const labels = languages.mistakeLabels;

/** One cell. On phones each one carries its label, as there's no header row. */
function Cell({
  label,
  lang,
  className,
  children,
}: {
  label: string;
  lang?: string;
  className?: string;
  children: string;
}) {
  return (
    <td
      role="cell"
      lang={lang}
      className={cn(
        "flex gap-3 text-[17px] leading-[1.45] lg:table-cell lg:py-5 lg:pr-6 lg:align-baseline xl:pr-8",
        className,
      )}
    >
      <span
        aria-hidden
        lang="en"
        className="text-muted-foreground w-[92px] shrink-0 font-sans text-[15px] leading-[1.65] font-normal lg:hidden"
      >
        {label}
      </span>
      <span>{children}</span>
    </td>
  );
}

function MistakeRow({ mistake }: { mistake: Mistake }) {
  return (
    <tr role="row" className="block lg:table-row">
      <th
        role="rowheader"
        scope="row"
        lang={mistake.speaking}
        className="mb-2 block text-left font-serif text-[29px] leading-[1.15] font-bold tracking-[-0.015em] lg:mb-0 lg:table-cell lg:py-5 lg:pr-8 lg:align-baseline lg:text-[32px] xl:text-[42px]"
      >
        {mistake.said}
      </th>
      <Cell
        label={labels.meant}
        lang={mistake.speaking}
        className="font-serif lg:text-[21px] xl:text-[24px]"
      >
        {mistake.meant.join(" / ")}
      </Cell>
      <Cell label={labels.from}>
        {mistake.from.map((id) => NAMES[id]).join(" or ")}
      </Cell>
      <Cell label={labels.gloss} className="text-muted-foreground lg:pr-0">
        {mistake.gloss}
      </Cell>
    </tr>
  );
}

export default function Languages() {
  return (
    <Page className="soft-large">
      <Shell>
        <Navbar />
        <div className="px-gutter pt-4 lg:pt-14">
          <PageTitle className="-ml-[0.03em] text-[min(16.4vw,206px)] lg:text-[min(14.4vw,206px)]">
            {languages.title}
          </PageTitle>
          <div className="mt-10 grid gap-x-20 gap-y-5 lg:mt-20 lg:grid-cols-[6fr_5fr]">
            <Paragraphs text={languages.intro.slice(0, 1)} lead />
            <Paragraphs text={languages.intro.slice(1)} className="lg:pt-1.5" />
          </div>
        </div>
      </Shell>

      {/* The band makes one long U-turn around the list. */}
      <Section
        className="mt-14 lg:mt-20"
        style={{ "--turn": "var(--hairpin)" } as CSSProperties}
        stripes={
          <>
            <div className="absolute inset-x-0 top-0 bottom-1/2">
              <Turn from="right" to="var(--lane-hairpin)" at="0px" />
            </div>
            <div className="absolute inset-x-0 top-1/2 bottom-0">
              <Turn
                from="var(--lane-hairpin)"
                to="var(--lane-right)"
                going="right"
                at="calc(100% - var(--turn))"
              />
            </div>
          </>
        }
      >
        <div className="pt-[calc(var(--band)+2.5rem)] pb-[calc(var(--turn)+3rem)] pl-[calc(var(--band)+1.25rem-var(--gutter)+var(--hairpin-inset))] lg:pt-[calc(var(--band)+4rem)] lg:pb-[calc(var(--turn)+4rem)] lg:pl-[calc(var(--band)+5.5rem)]">
          <Heading>{languages.listTitle}</Heading>
          <ul className="mt-8 grid gap-x-16 gap-y-8 lg:mt-12 lg:grid-cols-2 lg:gap-y-10">
            {languages.list.map((language) => (
              <li key={language.id}>
                <h3 className="font-serif text-[26px] leading-[1.15] font-bold tracking-[-0.015em] lg:text-[30px] xl:text-[36px]">
                  {language.name}
                  {language.nativeName !== language.name && (
                    <span
                      lang={language.id}
                      className="text-muted-foreground font-normal max-sm:block max-sm:text-[21px] sm:ml-3 sm:text-[22px] xl:text-[28px]"
                    >
                      {language.nativeName}
                    </span>
                  )}
                </h3>
                <p className="text-muted-foreground mt-2 max-w-[430px] text-[17px] leading-[1.6] text-pretty">
                  {language.line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        className="pb-[calc(var(--turn)+2rem)] lg:pb-[calc(var(--turn)+3rem)]"
        stripes={
          <Turn
            from="var(--lane-right)"
            to="left"
            at="calc(100% - var(--band) - 2rem)"
          />
        }
      >
        <Sheet className="xl:p-20">
          <Heading className="text-[42px] lg:text-[72px]">
            {languages.mistakesTitle}
          </Heading>
          <Paragraphs
            text={[languages.mistakesIntro]}
            className="mt-5 max-w-[560px]"
          />
          <table role="table" className="mt-10 block w-full lg:mt-14 lg:table">
            <thead role="rowgroup" className="max-lg:sr-only">
              <tr role="row">
                {[labels.said, labels.meant, labels.from, labels.gloss].map(
                  (label) => (
                    <th
                      key={label}
                      role="columnheader"
                      scope="col"
                      className="text-muted-foreground pr-8 pb-3 text-left text-[15px] font-normal whitespace-nowrap"
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody
              role="rowgroup"
              className="block space-y-9 lg:table-row-group"
            >
              {languages.mistakes.map((mistake) => (
                <MistakeRow key={mistake.said} mistake={mistake} />
              ))}
            </tbody>
          </table>
        </Sheet>
      </Section>

      <Shell className="px-gutter pt-12 lg:pt-16 lg:pb-12">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-[6fr_5fr]">
          {languages.sections.map((section) => (
            <section key={section.title}>
              <Heading>{section.title}</Heading>
              <Paragraphs text={section.paragraphs} className="mt-5 lg:mt-7" />
            </section>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap items-end justify-between gap-x-10 gap-y-7 lg:mt-36">
          <p className="max-w-[13em] font-serif text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] text-balance lg:text-[56px] xl:text-[76px]">
            {languages.closing.text}
          </p>
          <LinkRow
            links={languages.closing.links}
            look="pill"
            className="lg:pb-3"
          />
        </div>
      </Shell>
    </Page>
  );
}
