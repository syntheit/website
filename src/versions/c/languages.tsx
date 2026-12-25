import { Shell } from "@/components/ui/shell";
import { STRIPES, laneOffset } from "@/components/stripes";
import { languages, type LanguageId } from "@/content/languages";
import { cn } from "@/lib/utils";
import { Entry, Heading, Page, Prose, Section, TextLinks, Title } from "./page";
import { Band, OFF, STROKES, Wall } from "./stripes";

const NAMES = Object.fromEntries(
  languages.list.map(({ id, name }) => [id, name]),
) as Record<LanguageId, string>;

/** The straight band, below the corner of the other one. */
const CROSSING = 8.2;
const HERO = 11.2;

const FALLING = [
  [OFF, 1.85],
  [0, 1.85],
  [0, HERO],
] as const;
const ACROSS = [
  [OFF, CROSSING],
  [-OFF, CROSSING],
] as const;

/** Every other square of the crossing again, so the two bands weave. */
function Weave() {
  return STRIPES.flatMap((down, i) =>
    STRIPES.map((across, j) => {
      if ((i + j) % 2) return null;
      const x = -laneOffset(i, 100);
      const y = CROSSING * 100 - laneOffset(j, 100);
      return (
        <path
          key={down + across}
          className={STROKES[down]}
          d={`M${x} ${y - 50}V${y + 50}`}
        />
      );
    }),
  );
}

const COLUMNS =
  "lg:grid lg:grid-cols-[calc((100%-48px)*5/12)_3fr_2fr_2fr] lg:gap-x-12";

/** A table that stacks on phones. The roles survive the change of display. */
function Mistakes() {
  const { said, meant, gloss, from } = languages.mistakeLabels;
  return (
    <div
      role="table"
      className="mt-12 text-[18px] leading-[1.5] md:text-[20px] lg:mt-16"
    >
      <div
        role="row"
        className={cn(COLUMNS, "text-muted-foreground max-lg:sr-only")}
      >
        {[said, meant, gloss, from].map((label) => (
          <div key={label} role="columnheader">
            {label}
          </div>
        ))}
      </div>
      {languages.mistakes.map((mistake) => (
        <div
          key={mistake.said}
          role="row"
          className={cn(COLUMNS, "items-baseline max-lg:mb-11 lg:mt-7")}
        >
          <div
            role="cell"
            lang={mistake.speaking}
            className="font-serif text-[clamp(30px,3.2vw,46px)] leading-[1.15] font-black tracking-[-0.02em] max-lg:mb-3"
          >
            {mistake.said}
          </div>
          {[
            {
              label: meant,
              value: mistake.meant.join(" / "),
              lang: mistake.speaking,
            },
            { label: gloss, value: mistake.gloss },
            {
              label: from,
              value: mistake.from.map((id) => NAMES[id]).join(" or "),
            },
          ].map((cell) => (
            <div
              key={cell.label}
              role="cell"
              className="max-lg:grid max-lg:grid-cols-[116px_1fr]"
            >
              <span aria-hidden className="text-muted-foreground lg:hidden">
                {cell.label}
              </span>
              <span lang={cell.lang}>{cell.value}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function LanguagesPage() {
  return (
    <Page name="languages">
      <div className="relative lg:h-[calc(11.2*var(--p))]">
        <Shell className="px-gutter pt-2 pb-8 lg:pt-[3vw]">
          <Title className="max-lg:text-[clamp(46px,17vw,120px)] lg:text-[clamp(96px,11vw,176px)]">
            {languages.title}
          </Title>
        </Shell>
        <div className="relative h-[calc(11.2*var(--p))] lg:absolute lg:inset-0 lg:h-auto">
          <Wall className="top-0 left-[60%] lg:left-[calc(50%+20vw)]">
            <Band points={FALLING} />
            <Band points={ACROSS} />
            <Weave />
          </Wall>
        </div>
      </div>

      <div data-ground="orange" className="relative">
        <Shell className="px-gutter py-16 lg:py-24">
          <Prose
            paragraphs={languages.intro}
            className="max-w-[820px] text-[21px] leading-[1.5] md:text-[28px]"
          />
        </Shell>
      </div>

      <Shell className="px-gutter pt-20 lg:pt-32">
        <Heading>{languages.listTitle}</Heading>
        <ul className="mt-10 space-y-10 lg:mt-14">
          {languages.list.map((language) => (
            <Entry
              key={language.id}
              name={
                <>
                  {language.name}
                  {language.nativeName !== language.name && (
                    <span
                      lang={language.id}
                      className="text-muted-foreground ml-4 font-sans text-[18px] font-normal tracking-normal md:text-[20px]"
                    >
                      {language.nativeName}
                    </span>
                  )}
                </>
              }
            >
              <p>{language.line}</p>
            </Entry>
          ))}
        </ul>
      </Shell>

      <Shell className="px-gutter pt-24 lg:pt-40">
        <Heading>{languages.mistakesTitle}</Heading>
        <Prose paragraphs={[languages.mistakesIntro]} className="mt-7" />
        <Mistakes />
      </Shell>

      <Shell className="px-gutter space-y-20 pt-24 pb-20 lg:space-y-28 lg:pt-40 lg:pb-28">
        {languages.sections.map((section) => (
          <Section key={section.title} title={section.title}>
            <Prose paragraphs={section.paragraphs} />
          </Section>
        ))}
        <div>
          <p className="max-w-[640px] text-[21px] leading-[1.5] md:text-[28px]">
            {languages.closing.text}
          </p>
          <TextLinks links={languages.closing.links} className="mt-4" />
        </div>
      </Shell>
    </Page>
  );
}
