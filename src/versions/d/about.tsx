import Image from "next/image";
import { about, type Quote } from "@/content/about";
import { cn } from "@/lib/utils";
import {
  Masthead,
  NextStop,
  RoutePage,
  SiteFooter,
  Spine,
  heading,
  prose,
} from "./page";
import { Track } from "./track";

const HREF = "/about";

function QuoteFigure({ quote, first }: { quote: Quote; first: boolean }) {
  return (
    <figure className={cn(first && "xl:col-span-2")}>
      <blockquote
        className={cn(
          "font-serif leading-[1.3] font-semibold text-balance",
          first
            ? "text-[25px] md:text-[36px] md:leading-[1.18]"
            : "text-[20px] md:text-[23px]",
        )}
      >
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="text-muted-foreground mt-3 text-[15px]">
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
    <RoutePage href={HREF}>
      <Masthead href={HREF} title={about.title} />

      <div className="relative pt-12 pb-16 pl-[var(--text)] md:pt-20 md:pb-28 xl:pb-[calc(var(--t)+5rem)]">
        <Spine href={HREF} from="above" className="xl:hidden" />
        <Track
          line="all"
          shape="tl"
          inner="amber"
          className="top-[calc(-1*var(--t))] left-[var(--spine)] hidden h-1/2 w-[calc(var(--turn)+1px)] xl:block"
        />
        <Track
          line="all"
          shape="bl"
          inner="amber"
          className="right-[calc(var(--gutter)+var(--turn))] bottom-0 left-[var(--spine)] hidden h-3/5 xl:block"
        />
        <div className="pr-6 md:pr-[var(--gutter)] xl:grid xl:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] xl:gap-x-16">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            width={1040}
            height={1040}
            sizes="(min-width: 80rem) 760px, 80vw"
            priority
            className="mb-10 aspect-square w-full max-w-[26rem] object-cover xl:col-start-2 xl:row-start-1 xl:-mt-60 xl:mb-0 xl:aspect-auto xl:h-[calc(100%+15rem)] xl:max-w-none xl:object-[60%_50%]"
          />
          {about.sections.map((section) => (
            <section
              key={section.title}
              className="mt-12 first-of-type:mt-0 md:mt-20"
            >
              <h2 className={cn(heading, "mb-5")}>{section.title}</h2>
              <div className={prose}>
                {section.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="relative pt-4 pr-6 pl-[var(--text)] md:pr-[var(--gutter)] xl:pt-24 xl:pr-[calc(var(--gutter)+var(--t)+6rem)] xl:pl-[var(--gutter)]">
        <Spine href={HREF} className="xl:hidden" />
        <Track
          line="all"
          shape="tr"
          className="top-[calc(-1*var(--t))] right-[var(--gutter)] bottom-0 hidden w-[calc(var(--turn)+1px)] xl:block"
        />
        <h2 className={cn(heading, "mb-10 md:mb-14")}>{about.quotesTitle}</h2>
        <div className="grid gap-x-16 gap-y-10 md:gap-y-14 xl:grid-cols-2">
          {about.quotes.map((quote, i) => (
            <QuoteFigure key={quote.text} quote={quote} first={i === 0} />
          ))}
        </div>
      </section>

      <NextStop href={HREF} from="right" />
      <SiteFooter />
    </RoutePage>
  );
}
