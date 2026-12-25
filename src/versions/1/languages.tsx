import { Strands, StrandsExit } from "@/components/languages/strands";
import { Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { h1, prose, titleTop } from "@/components/ui/text-styles";
import {
  languages,
  type Language,
  type LanguageId,
  type Mistake,
} from "@/content/languages";
import type { TextSection } from "@/content/types";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { Navbar } from "./navbar";
import { h2 } from "./text-styles";

const ALL = languages.list.map(({ id }) => id);
const NAMES = Object.fromEntries(
  languages.list.map(({ id, name }) => [id, name]),
) as Record<LanguageId, string>;

/** Leaves room for the strands on the left of every row. */
const ROW =
  "relative pl-[calc(194*var(--u)+18px)] md:pl-[calc(194*var(--u)+64px)]";
const MISTAKE_COLUMNS =
  "xl:grid xl:grid-cols-[1.5fr_1.2fr_0.8fr_1.1fr] xl:gap-x-8";

function LanguageRow({
  language,
  index,
}: {
  language: Language;
  index: number;
}) {
  const { id, name, nativeName, line, since } = language;
  const before = languages.list[index - 1];
  const laterInLife = before && before.since.stage !== since.stage;
  return (
    <li
      className={cn(
        ROW,
        "pb-9 md:pb-10",
        laterInLife
          ? "pt-16 [--start:4.6rem] md:pt-24 md:[--start:6.5rem]"
          : "[--start:0.6rem] md:[--start:0.5rem]",
      )}
    >
      <Strands running={ALL.slice(0, index)} starts={id} />
      <div className="items-baseline gap-x-8 lg:grid lg:grid-cols-[230px_1fr]">
        <div>
          <h3 className="font-serif text-[min(1.625rem,9.5vw)] leading-[1.2] font-bold [overflow-wrap:anywhere] md:text-[2rem]">
            {name}
          </h3>
          {nativeName !== name && (
            <div lang={id} className="text-muted-foreground mt-0.5 text-[1rem]">
              {nativeName}
            </div>
          )}
        </div>
        <p className="text-muted-foreground mt-2 max-w-[560px] text-[1.0625rem] leading-[1.6] text-pretty lg:mt-0">
          {line}
        </p>
      </div>
    </li>
  );
}

function MistakeRow({ mistake }: { mistake: Mistake }) {
  const labels = languages.mistakeLabels;
  const rows = [
    {
      label: labels.meant,
      value: mistake.meant.join(" / "),
      lang: mistake.speaking,
    },
    {
      label: labels.from,
      value: mistake.from.map((id) => NAMES[id]).join(" or "),
    },
    { label: labels.gloss, value: mistake.gloss },
  ];
  return (
    <li className={cn(ROW, "pt-[17px] pb-8 md:pt-[41px] md:pb-14")}>
      <Strands
        running={ALL}
        touch={{ from: mistake.from, into: mistake.speaking }}
      />
      <dl
        className={cn(
          MISTAKE_COLUMNS,
          "items-baseline space-y-2 text-[1rem] leading-[1.5] xl:space-y-0",
        )}
      >
        <div>
          <dt className="sr-only">{labels.said}</dt>
          <dd
            lang={mistake.speaking}
            className="font-serif text-[min(1.375rem,8.5vw)] leading-[1.2] font-bold [overflow-wrap:anywhere] md:text-[1.75rem]"
          >
            {mistake.said}
          </dd>
        </div>
        {rows.map((row) => (
          <div key={row.label} className="md:flex md:gap-4 xl:block">
            <dt className="text-muted-foreground text-[0.875rem] md:w-24 md:shrink-0 md:text-[1rem] xl:sr-only">
              {row.label}
            </dt>
            <dd lang={row.lang}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

function Section({ section }: { section: TextSection }) {
  return (
    <section>
      <h2 className={cn(h2, "mb-5")}>{section.title}</h2>
      <div className={cn(prose, "max-w-[620px]")}>
        {section.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}

/**
 * The line steps out of the way and the languages take over: a strand each,
 * starting on the row where the language came in, and leaning into another
 * one on the row where it caused a mistake.
 */
export default function LanguagesPage() {
  const labels = languages.mistakeLabels;
  return (
    <Page>
      <div className="relative">
        <Turn
          corner="bl"
          className="top-0 h-[calc(5.4375rem+var(--band))] md:h-[calc(6.875rem+var(--band))]"
        />
        <Navbar />
        <div
          className={cn(
            titleTop,
            "px-gutter relative lg:grid lg:grid-cols-[1fr_minmax(0,620px)] lg:gap-16",
          )}
        >
          <h1 className={cn(h1, "mb-7")}>{languages.title}</h1>
          <div className={cn(prose, "max-w-[620px] lg:pt-16")}>
            {languages.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="md:pr-gutter relative pt-16 pr-6 pl-(--rail) [--u:0.5px] md:[--u:1px] lg:pt-28">
        <h2 className={cn(h2, ROW, "pb-9 md:pb-12")}>{languages.listTitle}</h2>
        <ol>
          {languages.list.map((language, i) => (
            <LanguageRow key={language.id} language={language} index={i} />
          ))}
        </ol>

        <section>
          <div className={cn(ROW, "pt-14 pb-6 md:pt-24 md:pb-8")}>
            <Strands running={ALL} />
            <h2 className={cn(h2, "mb-5")}>{languages.mistakesTitle}</h2>
            <p className={cn(prose, "max-w-[620px]")}>
              {languages.mistakesIntro}
            </p>
            <div
              aria-hidden
              className={cn(
                MISTAKE_COLUMNS,
                "text-muted-foreground mt-14 hidden text-[1rem]",
              )}
            >
              <span>{labels.said}</span>
              <span>{labels.meant}</span>
              <span>{labels.from}</span>
              <span>{labels.gloss}</span>
            </div>
          </div>
          <ul>
            {languages.mistakes.map((mistake) => (
              <MistakeRow key={mistake.said} mistake={mistake} />
            ))}
          </ul>
          <div className={cn(ROW, "h-6 md:h-16")}>
            <Strands running={ALL} />
          </div>
        </section>

        <div className="relative">
          <StrandsExit className="lg:absolute" />
          <div className="space-y-14 pt-12 pl-4 md:pl-0 lg:pt-24 lg:pl-[calc(194*var(--u)+64px)]">
            {languages.sections.map((section) => (
              <Section key={section.title} section={section} />
            ))}
          </div>
        </div>
      </div>

      {/* The colour of Contact, resting on the line where it comes back in. */}
      <div
        data-field
        className={cn(
          FIELDS.burnt,
          "px-gutter relative mt-20 mr-[calc(100%-var(--port))] mb-(--seam) -ml-(--bleed) rounded-tr-(--bend) py-12 lg:mt-28 lg:py-16 lg:pl-[calc(var(--bleed)+var(--rail)+258px)]",
        )}
      >
        <p className="max-w-[760px] font-serif text-[min(1.875rem,9vw)] leading-[1.15] font-extrabold tracking-tight text-balance lg:text-[2.75rem]">
          {languages.closing.text}
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 text-[1.1875rem] lg:text-[min(1.375rem,8.5vw)]">
          {languages.closing.links.map((item) => (
            <SmartLink
              key={item.href}
              link={item}
              className="flex min-h-11 items-center font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
            />
          ))}
        </div>
      </div>
      <div>
        <Footer from="left" />
      </div>
    </Page>
  );
}
