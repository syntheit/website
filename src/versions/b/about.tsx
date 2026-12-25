import type { CSSProperties } from "react";
import Image from "next/image";
import { Bend } from "@/components/stripes";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { about, type Quote } from "@/content/about";
import { cn } from "@/lib/utils";
import {
  Heading,
  Page,
  PageTitle,
  Paragraphs,
  Section,
  Sheet,
  item,
} from "./page";
import { Straight, Turn } from "./route";

const story = item(about.sections, 0);
const days = item(about.sections, 1);
const others = about.sections.slice(2);
const firstQuote = item(about.quotes, 0);
const quotes = about.quotes.slice(1);

/** In from the left, over the portrait, and down the right-hand lane. */
function Arch() {
  return (
    <>
      <Bend
        corner="tl"
        className="soft-stripes !absolute top-0 left-[var(--arch-left)] h-[var(--turn)]"
        style={{ width: "calc(var(--turn) + 1px)" }}
      />
      <Bend
        corner="tr"
        className="soft-stripes !absolute top-0 -bottom-px w-[var(--turn)]"
        style={{ left: "calc(var(--arch-left) + var(--turn))" }}
      />
      <Bend
        corner="br"
        inner="amber"
        className="soft-stripes !absolute top-[calc(var(--turn)-1px)] bottom-0 left-0"
        style={
          {
            right: "calc(100% - var(--arch-left) - var(--band))",
            "--bend": "calc(6 * var(--unit) + var(--stroke) / 2)",
          } as CSSProperties
        }
      />
    </>
  );
}

function QuoteBlock({ quote, large }: { quote: Quote; large?: boolean }) {
  return (
    <figure className="break-inside-avoid">
      <blockquote
        className={cn(
          "font-serif text-balance",
          large
            ? "text-[31px] leading-[1.15] font-bold tracking-[-0.015em] lg:text-[58px] lg:leading-[1.08]"
            : "text-[21px] leading-[1.4] lg:text-[24px]",
        )}
      >
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption
        className={cn(
          "text-muted-foreground text-[15px]",
          large ? "mt-5 lg:mt-7" : "mt-2",
        )}
      >
        {quote.attributed && "Attributed to "}
        {quote.author}
        {quote.source && (
          <>
            , <cite>{quote.source}</cite>
          </>
        )}
      </figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <Page className="soft-large">
      <section>
        <Shell className="z-10">
          <Navbar />
        </Shell>
        <div className="relative">
          <PageTitle className="max-lg:px-gutter relative z-10 pt-2 pb-8 text-[clamp(100px,31vw,190px)] lg:absolute lg:bottom-[calc(var(--band)+0.12em)] lg:left-[var(--edge)] lg:p-0 lg:text-[min(13.8vw,200px)]">
            {about.title}
          </PageTitle>
          <div className="soft-arch relative">
            <Arch />
            <Shell className="px-gutter flex justify-end">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                width={820}
                height={1050}
                priority
                sizes="(max-width: 1023px) 320px, 410px"
                className="relative mt-[var(--around)] mr-[calc(var(--around)+var(--unit))] h-[var(--photo-height)] w-[var(--photo)] rounded-t-full object-cover object-[62%_50%]"
              />
            </Shell>
          </div>
        </div>
      </section>

      <Section
        className="pt-12 lg:py-24"
        stripes={<Straight lane="var(--lane-right)" />}
      >
        <Sheet className="grid gap-x-10 gap-y-6 lg:grid-cols-[4fr_6fr] lg:rounded-none lg:bg-transparent lg:p-0 lg:pr-[calc(var(--band)+3*var(--unit))]">
          <Heading>{story.title}</Heading>
          <Paragraphs text={story.paragraphs} lead />
        </Sheet>
      </Section>

      <Section
        className="pb-[calc(var(--band)+6rem)] max-lg:pt-14 lg:pb-[calc(var(--band)+11rem)]"
        stripes={
          <>
            <Turn
              from="var(--lane-right)"
              to="left"
              at="calc(100% - var(--band) - 3rem)"
              className="lg:hidden"
            />
            <Turn
              from="var(--lane-right)"
              to="var(--lane-left)"
              going="left"
              at="calc(100% - var(--band) - 6rem)"
              className="max-lg:hidden"
            />
          </>
        }
      >
        <Sheet className="lg:ml-[17%]">
          <Heading className="text-[40px] lg:text-[72px]">{days.title}</Heading>
          <div className="mt-6 grid gap-x-14 gap-y-5 lg:mt-10 lg:grid-cols-2">
            <Paragraphs text={days.paragraphs.slice(0, 1)} lead />
            <Paragraphs text={days.paragraphs.slice(1)} className="lg:pt-1.5" />
          </div>
        </Sheet>
      </Section>

      <Section
        className="pt-4 pb-[calc(var(--band)+7rem)] lg:pt-4 lg:pb-28"
        stripes={
          <>
            <Turn
              from="right"
              to="var(--lane-left)"
              at="calc(100% - var(--turn) - 1px)"
              className="lg:hidden"
            />
            <Straight lane="var(--lane-left)" className="max-lg:hidden" />
          </>
        }
      >
        <div className="space-y-14 lg:pl-[calc(var(--band)+3*var(--unit))]">
          {others.map((section) => (
            <div
              key={section.title}
              className="grid gap-x-10 gap-y-4 lg:grid-cols-[4fr_6fr]"
            >
              <Heading>{section.title}</Heading>
              <Paragraphs text={section.paragraphs} lead />
            </div>
          ))}
        </div>
      </Section>

      <Section
        className="pb-[calc(var(--turn)+1rem)]"
        stripes={
          <Turn
            from="var(--lane-left)"
            to="right"
            at="calc(100% - var(--band) - 1rem)"
          />
        }
      >
        <Sheet className="lg:p-20">
          <Heading className="lg:text-[36px]">{about.quotesTitle}</Heading>
          <div className="mt-8 max-w-[1000px] lg:mt-14">
            <QuoteBlock quote={firstQuote} large />
          </div>
          <div className="mt-12 grid gap-x-20 gap-y-10 lg:mt-24 lg:grid-cols-2 lg:gap-y-14">
            {quotes.map((quote) => (
              <QuoteBlock key={quote.text} quote={quote} />
            ))}
          </div>
        </Sheet>
      </Section>
    </Page>
  );
}
