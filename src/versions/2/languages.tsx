import { Strands, StrandsExit } from "@/components/languages/strands";
import { Fragment } from "react";
import { Turn } from "@/components/stripes";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { Film } from "./drawings";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { button, h1, h2, prose, titleTop } from "@/components/ui/text-styles";
import { languages, type Language } from "@/content/languages";
import type { TextSection } from "@/content/types";
import { cn } from "@/lib/utils";

const ALL = languages.list.map(({ id }) => id);

/** Leaves room for the strands on the left of every row. */
const ROW =
  "relative pl-[calc(194*var(--u)+18px)] md:pl-[calc(194*var(--u)+64px)]";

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
          <h3 className="font-serif text-[1.625rem] leading-[1.2] font-bold md:text-[2rem]">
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
 * starting on the row where the language came in.
 */
function LanguagesPage() {
  return (
    <Page>
      <div className="relative">
        <Turn corner="bl" className="top-0 h-[124px] md:h-[184px]" />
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

        <div className={cn(ROW, "h-6 md:h-16")}>
          <Strands running={ALL} />
        </div>

        <div className="relative">
          <StrandsExit className="lg:absolute" />
          <div className="space-y-14 pt-12 pl-4 md:pl-0 lg:pt-24 lg:pl-[calc(194*var(--u)+64px)]">
            {languages.sections.map((section) => (
              <Fragment key={section.title}>
                {section === languages.sections.at(-1) ? (
                  <div className="items-end gap-x-16 gap-y-8 max-xl:space-y-8 xl:grid xl:grid-cols-[minmax(0,620px)_minmax(0,1fr)]">
                    <Section section={section} />
                    <Film className="h-auto w-full max-w-[340px]" />
                  </div>
                ) : (
                  <Section section={section} />
                )}
              </Fragment>
            ))}
            <div>
              <p className="mb-6 text-[1.1875rem] leading-[1.6] font-medium text-balance">
                {languages.closing.text}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {languages.closing.links.map((item) => (
                  <SmartLink key={item.href} link={item} className={button} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-16">
        <Footer from="left" />
      </div>
    </Page>
  );
}

export default LanguagesPage;
