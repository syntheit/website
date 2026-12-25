import {
  languages,
  type Language,
  type LanguageId,
  type Mistake,
} from "@/content/languages";
import { cn } from "@/lib/utils";
import type { Line } from "./lines";
import {
  Masthead,
  NextStop,
  RoutePage,
  SiteFooter,
  SmartLink,
  Spine,
  heading,
  pillLink,
  prose,
} from "./page";
import { Track } from "./track";

const HREF = "/languages";

/** Spanish has the page's own line. Russian shares Ukrainian's. */
const LINES: Record<LanguageId, Line> = {
  en: "brown",
  uk: "orange",
  ru: "orange",
  fr: "amber",
  es: "burnt",
  pt: "burnt",
};

/** How far along the page a line starts, by when the language came in. */
const STARTS: Record<Language["since"]["stage"], string> = {
  childhood: "[--start:0px]",
  "middle school": "[--start:7vw] xl:[--start:12rem]",
  adult: "[--start:14vw] xl:[--start:24rem]",
};

const NAMES = Object.fromEntries(
  languages.list.map(({ id, name }) => [id, name]),
) as Record<LanguageId, string>;

function LanguageRow({ language }: { language: Language }) {
  // It came out of Ukrainian, so its line does too.
  const branches = language.id === "ru";
  return (
    <li
      data-line={LINES[language.id]}
      className={cn(
        "relative pt-8 pb-[calc(var(--t)+0.9rem)] pl-[var(--start)] [--single:8px] md:pt-10 md:[--single:14px]",
        STARTS[language.since.stage],
      )}
    >
      <div
        className={cn(
          "pr-6 xl:flex xl:items-baseline xl:gap-6",
          branches && "pl-11 md:pl-24",
        )}
      >
        <h3 className="flex flex-wrap items-baseline gap-x-2.5 font-serif text-[30px] leading-[1.1] font-extrabold tracking-tight md:text-[40px]">
          {language.name}
          {language.nativeName !== language.name && (
            <span
              lang={language.id}
              className="text-muted-foreground font-sans text-[16px] font-normal tracking-normal md:text-[18px]"
            >
              {language.nativeName}
            </span>
          )}
        </h3>
        <p className="text-muted-foreground mt-1 text-[16px] leading-[1.5] md:text-[18px]">
          {language.line}
        </p>
      </div>
      <Track
        line={LINES[language.id]}
        shape={branches ? "bl" : "h"}
        className={cn(
          "bottom-0 left-[var(--start)] w-screen",
          branches
            ? "top-[calc(-1*var(--t))] ml-4 [--inside:14px] md:ml-10 md:[--inside:40px]"
            : "h-[var(--t)]",
        )}
      />
    </li>
  );
}

function MistakeRow({ mistake, first }: { mistake: Mistake; first: boolean }) {
  const labels = languages.mistakeLabels;
  // The labels are column headings on wide screens, so once is enough there.
  const label = cn(
    "text-muted-foreground text-[15px] md:mb-1.5",
    !first && "md:sr-only",
  );
  return (
    <li>
      <dl className="grid gap-x-8 gap-y-2 md:grid-cols-[1.25fr_1fr_1fr]">
        <div>
          <dt className={label}>{labels.said}</dt>
          <dd
            lang={mistake.speaking}
            className="font-serif text-[21px] leading-[1.25] font-bold md:text-[24px]"
          >
            {mistake.said}
          </dd>
        </div>
        <div className="max-md:flex max-md:gap-3">
          <dt className={cn(label, "max-md:w-[5.25rem] max-md:shrink-0")}>
            {labels.meant}
          </dt>
          <dd
            lang={mistake.speaking}
            className="text-[17px] md:pt-1 md:text-[18px]"
          >
            {mistake.meant.join(" / ")}
          </dd>
        </div>
        <div className="max-md:flex max-md:gap-3">
          <dt className={cn(label, "max-md:w-[5.25rem] max-md:shrink-0")}>
            {labels.gloss}
          </dt>
          <dd className="text-muted-foreground text-[17px] md:pt-1 md:text-[18px]">
            {mistake.gloss}
          </dd>
        </div>
      </dl>
    </li>
  );
}

/** Where another language gets in: its line runs into the one being spoken. */
function Junction({
  from,
  mistakes,
  first,
}: {
  from: LanguageId[];
  mistakes: Mistake[];
  first: boolean;
}) {
  const [main] = from;
  return (
    <section className="pt-9 pl-8 md:pt-12 md:pl-24">
      <h4>
        <span className="text-muted-foreground block text-[15px]">
          {languages.mistakeLabels.from}
        </span>
        <span className="relative block font-serif text-[26px] leading-[1.2] font-extrabold tracking-tight md:text-[34px]">
          {from.map((id) => NAMES[id]).join(" or ")}
          {main && (
            <Track
              line={LINES[main]}
              shape="tl"
              className="right-[calc(100%+0.25em)] left-[calc(var(--spine)-var(--text)-2rem)] h-[var(--turn)] [--inside:16px] md:left-[calc(var(--spine)-var(--text)-6rem)] md:[--inside:40px]"
              style={{ top: "calc(0.7em - var(--t) / 2)" }}
            />
          )}
        </span>
      </h4>
      <ul className="mt-5 space-y-7 md:mt-6 md:space-y-5">
        {mistakes.map((mistake, i) => (
          <MistakeRow
            key={mistake.said}
            mistake={mistake}
            first={first && i === 0}
          />
        ))}
      </ul>
    </section>
  );
}

/**
 * One language, with the others that got into it. `starts` is for a line that
 * comes off the name instead of already running past it.
 */
function Spoken({ id, starts = false }: { id: LanguageId; starts?: boolean }) {
  const mine = languages.mistakes.filter((m) => m.speaking === id);
  const causes = [...new Set(mine.map((m) => m.from.join()))].map((key) =>
    mine.filter((m) => m.from.join() === key),
  );
  return (
    <>
      <h3 className="relative font-serif text-[30px] leading-none font-extrabold tracking-tight md:text-[44px]">
        {NAMES[id]}
        <Track
          line={LINES[id]}
          shape={starts ? "tl" : "h"}
          className={cn(
            "right-[calc(100%+0.2em)]",
            starts
              ? "left-[calc(var(--spine)-var(--text))] h-[var(--turn)]"
              : "left-[calc(var(--spine)-var(--text)+1px)] h-[var(--t)]",
          )}
          style={{ top: "calc(0.6em - var(--t) / 2)" }}
        />
      </h3>
      {causes.map((group, i) => (
        <Junction
          key={group[0]?.said}
          from={group[0]?.from ?? []}
          mistakes={group}
          first={i === 0}
        />
      ))}
    </>
  );
}

export default function Languages() {
  return (
    <RoutePage href={HREF}>
      <Masthead href={HREF} title={languages.title} />

      <div className="relative">
        <Spine href={HREF} from="above" className="z-10" />
        <div className="pt-12 pr-6 pl-[var(--text)] md:pr-[var(--gutter)] xl:absolute xl:top-[-13.25rem] xl:left-[calc(100%-var(--stem)+3rem)] xl:p-0 xl:pr-[var(--gutter)]">
          <div className={cn(prose, "max-w-[38rem]")}>
            {languages.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <section className="pt-16 pl-[var(--text)] md:pt-24 xl:pt-32">
          <h2 className={cn(heading, "pr-6 md:mb-4")}>{languages.listTitle}</h2>
          <ul>
            {languages.list.map((language) => (
              <LanguageRow key={language.id} language={language} />
            ))}
          </ul>
        </section>

        <section className="pt-24 pr-6 pl-[var(--text)] md:pt-40 md:pr-[var(--gutter)]">
          <h2 className={cn(heading, "mb-5")}>{languages.mistakesTitle}</h2>
          <p className={cn(prose, "mb-14 max-w-[38rem] md:mb-20")}>
            {languages.mistakesIntro}
          </p>
          <div className="max-w-[62rem]">
            <Spoken id="es" />
          </div>
        </section>

        {/* Russian has its own line. It comes off the name and carries on. */}
        <div
          data-line={LINES.ru}
          className="relative ml-[48px] pt-20 pr-6 pb-20 pl-[var(--text)] [--spine:0px] md:ml-[calc(var(--gutter)+22px+56px)] md:pt-28 md:pb-24 xl:ml-[calc(var(--gutter)+22px+72px)]"
        >
          <Track
            line={LINES.ru}
            shape="bl"
            className="top-[calc(5rem+18px+var(--turn)-var(--t)/2-1px)] bottom-0 left-0 z-10 w-screen md:top-[calc(7rem+26px+var(--turn)-var(--t)/2-1px)]"
          />
          <div className="max-w-[62rem]">
            <Spoken id="ru" starts />
          </div>
        </div>

        <div className="grid gap-x-20 gap-y-14 pt-20 pr-6 pl-[var(--text)] md:gap-y-20 md:pt-28 md:pr-[var(--gutter)] xl:grid-cols-2">
          {languages.sections.map((section) => (
            <section key={section.title} className="max-w-[40rem]">
              <h2 className={cn(heading, "mb-5")}>{section.title}</h2>
              <div className={prose}>
                {section.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          ))}
          <div>
            <p className="text-[17px] leading-[1.7] md:text-[20px]">
              {languages.closing.text}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {languages.closing.links.map((link) => (
                <li key={link.href}>
                  <SmartLink link={link} className={pillLink} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <NextStop href={HREF} />
      <SiteFooter />
    </RoutePage>
  );
}
