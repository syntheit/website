import Image from "next/image";
import { Shell } from "@/components/ui/shell";
import { about, type Quote } from "@/content/about";
import { Heading, Page, Prose, Section, Title } from "./page";
import { Band, OFF, Wall } from "./stripes";

/** In from the right, down, and out to the left. */
const JOURNEY = [
  [OFF, 1.85],
  [0, 1.85],
  [0, 10.85],
  [-OFF, 10.85],
] as const;

function Credit({ quote }: { quote: Quote }) {
  return (
    <figcaption className="text-muted-foreground mt-3 text-[16px] md:text-[18px]">
      {quote.attributed && "Attributed to "}
      {quote.author}
      {quote.source && (
        <>
          , <cite>{quote.source}</cite>
        </>
      )}
    </figcaption>
  );
}

export default function AboutPage() {
  return (
    <Page name="about">
      <div className="relative [--x:36%] lg:h-[calc(12.7*var(--p))] lg:[--x:calc(50%+9.5vw)]">
        <Shell className="px-gutter pt-2 pb-8 lg:pt-[3vw]">
          <Title>{about.title}</Title>
        </Shell>
        <div className="relative h-[calc(12.7*var(--p))] lg:absolute lg:inset-0">
          <Wall className="top-0 left-(--x)">
            <Band points={JOURNEY} />
          </Wall>
          <div className="absolute top-[calc(4*var(--p))] right-0 bottom-0 left-[calc(var(--x)+2.15*var(--p))] overflow-hidden rounded-tl-[calc(2.35*var(--p))]">
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              fill
              priority
              sizes="(min-width: 64rem) 50vw, 60vw"
              className="object-cover object-[42%_50%]"
            />
          </div>
        </div>
      </div>

      <Shell className="px-gutter space-y-20 pt-20 lg:space-y-28 lg:pt-32">
        {about.sections.map((section) => (
          <Section key={section.title} title={section.title}>
            <Prose paragraphs={section.paragraphs} />
          </Section>
        ))}
      </Shell>

      <section data-ground="brown" className="mt-24 lg:mt-40">
        <Shell className="px-gutter py-20 lg:py-32">
          <Heading>{about.quotesTitle}</Heading>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-2 lg:gap-y-16">
            {about.quotes.map((quote) => (
              <figure
                key={quote.text}
                className="text-[24px] first:mb-4 first:text-[34px] lg:text-[28px] lg:first:col-span-2 lg:first:max-w-[1080px] lg:first:text-[60px]"
              >
                <blockquote className="font-serif leading-[1.25] font-medium text-pretty">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <Credit quote={quote} />
              </figure>
            ))}
          </div>
        </Shell>
      </section>
    </Page>
  );
}
