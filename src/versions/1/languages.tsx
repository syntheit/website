import type { CSSProperties } from "react";
import { Turn } from "@/components/stripes";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { h1, prose, titleTop } from "@/components/ui/text-styles";
import { languages, type Language } from "@/content/languages";
import type { TextSection } from "@/content/types";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { BUNDLE, Strands, StrandsExit } from "./strands";
import { h2 } from "./text-styles";

/** How far a lane reaches out of the bundle, towards its language's name. */
const LEAD = "2.2 * var(--pitch)";
/** Leaves room for the lanes on the left of every row. */
const ROW =
  "relative pl-[calc(var(--lanes)+12px)] md:pl-[calc(var(--lanes)+28px)]";

function LanguageRow({
  language,
  index,
}: {
  language: Language;
  index: number;
}) {
  const { id, name, nativeName, line, since } = language;
  const before = languages.list[index - 1];
  // The gaps are the years between: childhood, middle school, moving here.
  const laterInLife = before && before.since.stage !== since.stage;
  return (
    <li
      className={cn(
        ROW,
        // Where the middle of the name's letters is, for its lane.
        "pb-8 [--name:min(2.125rem,9.5vw)] md:pb-12 md:[--name:3.25rem]",
        laterInLife
          ? "pt-14 [--start:calc(3.5rem+var(--name)*0.62)] md:pt-24 md:[--start:calc(6rem+var(--name)*0.62)]"
          : "[--start:calc(var(--name)*0.62)]",
      )}
    >
      <Strands starts={id} className="w-(--lanes)" />
      <div className="items-baseline gap-x-10 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h3 className="font-serif text-(length:--name) leading-[1.1] font-extrabold tracking-tight [overflow-wrap:anywhere]">
            {name}
          </h3>
          {nativeName !== name && (
            <div
              lang={id}
              className="text-muted-foreground mt-1 text-[1rem] md:text-[1.1875rem]"
            >
              {nativeName}
            </div>
          )}
        </div>
        <p className="mt-2.5 max-w-[540px] text-[1.0625rem] leading-[1.55] text-pretty md:text-[1.1875rem] lg:mt-0">
          {line}
        </p>
      </div>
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
 * The line steps out of the way and the languages take over: each one comes in
 * beside its name and joins the ones before it, until all six run together.
 */
export default function LanguagesPage() {
  return (
    <Page>
      <div
        className="contents"
        style={{ "--lanes": `calc(${BUNDLE} + ${LEAD})` } as CSSProperties}
      >
        <div className="relative">
          <Turn
            corner="bl"
            className="top-0 h-[calc(5.4375rem+var(--band))] md:h-[calc(6.875rem+var(--band))]"
          />
          <Navbar />
          <div
            className={cn(
              titleTop,
              "px-gutter relative lg:grid lg:grid-cols-[auto_minmax(0,620px)] lg:justify-between lg:gap-16",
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

        <div className="md:pr-gutter relative pt-16 pr-6 pl-(--rail) lg:pt-28">
          <h2 className={cn(h2, ROW, "pb-9 md:pb-14")}>
            {languages.listTitle}
          </h2>
          <ol>
            {languages.list.map((language, i) => (
              <LanguageRow key={language.id} language={language} index={i} />
            ))}
          </ol>
          <div
            className={cn(
              ROW,
              "grid gap-x-10 gap-y-12 pt-14 md:pt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]",
            )}
          >
            <Strands className="w-(--lanes)" />
            {languages.sections.map((section) => (
              <Section key={section.title} section={section} />
            ))}
          </div>
          <div className="relative h-[calc(9*var(--pitch))]">
            <StrandsExit className="inset-y-0" />
          </div>
        </div>

        {/* The colour of Contact, resting on the line where it comes back in. */}
        <div
          data-field
          className={cn(
            FIELDS.burnt,
            "px-gutter relative mt-16 mr-[calc(100%-var(--port))] mb-(--seam) -ml-(--bleed) rounded-tr-(--bend) py-12 lg:mt-20 lg:py-16 lg:pl-[calc(var(--bleed)+var(--rail)+var(--lanes)+28px)]",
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
      </div>
    </Page>
  );
}
