import Image from "next/image";
import { Straight, Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Page } from "@/components/ui/page";
import { h1, h2, prose, titleTop } from "@/components/ui/text-styles";
import { about, type Quote } from "@/content/about";
import type { TextSection } from "@/content/types";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { Navbar } from "./navbar";

function Section({
  section,
  className,
}: {
  section: TextSection;
  className?: string;
}) {
  return (
    <section className={cn("px-gutter relative lg:pr-0", className)}>
      <h2 className={cn(h2, "mb-5")}>{section.title}</h2>
      <div className={cn(prose, "max-w-[620px]")}>
        {section.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}

function QuoteFigure({ quote }: { quote: Quote }) {
  return (
    <figure>
      <blockquote className="font-serif text-[23px] leading-[1.35] font-medium text-balance lg:text-[25px]">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="max-lg:text-muted-foreground mt-3 text-[15px]">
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

/**
 * The line goes round the portrait and off to the left, then comes back in
 * over the quotes. On phones it comes back at the footer, because
 * there's no room to read beside it, and only looks in at the quotes' title.
 */
export default function AboutPage() {
  const [arrival, ...rest] = about.sections;
  return (
    <Page>
      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] md:pr-[calc(var(--clear)+var(--seam))]">
        <Turn
          corner="br"
          className="inset-y-0 row-start-1 row-end-4 md:row-end-5"
        />

        <Navbar className="col-span-full row-start-1 md:w-[calc(100%+var(--clear)+var(--seam))]" />
        <h1
          className={cn(
            h1,
            titleTop,
            "pl-gutter relative row-start-2 pb-7 max-md:col-span-full lg:pb-14",
          )}
        >
          {about.title}
        </h1>
        {/* The corner in the bend shares its centre, one stripe gap further in. */}
        <div className="relative col-span-full row-start-3 mr-[calc(var(--clear)+var(--seam))] mb-[calc(var(--band)+var(--seam))] aspect-square w-[min(280px,calc(100%-var(--gutter)-var(--clear)-var(--seam)))] justify-self-end overflow-hidden rounded-br-(--nest) md:col-span-1 md:col-start-2 md:row-start-2 md:mt-10 md:mr-0 md:aspect-[4/5] md:w-[176px] lg:row-end-4 lg:mt-0 lg:w-[320px] lg:self-end">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            sizes="320px"
            className="object-cover object-[72%_40%]"
            preload
          />
        </div>
        {arrival && (
          <Section
            section={arrival}
            className="col-span-full row-start-5 pt-12 md:max-lg:mr-[calc((var(--clear)+var(--seam))*-1)] lg:col-span-1 lg:row-start-3 lg:pt-0 lg:pr-12 lg:pb-[calc(var(--band)+4.5rem)]"
          />
        )}
      </div>

      <div className="grid gap-y-14 pt-14 pb-16 lg:grid-cols-[minmax(0,1fr)_min(34vw,460px)] lg:gap-x-16 lg:pt-20 lg:pr-[calc(var(--clear)+6px)] lg:pb-24">
        {rest.map((section) => (
          <Section
            key={section.title}
            section={section}
            className="lg:last:pl-0"
          />
        ))}
      </div>

      <section className="relative">
        <Turn corner="tr" className="inset-y-0 hidden lg:block" />
        {/* On phones it only comes in as far as the title, and so does the
            field: seven quotes on brown would be most of the page. */}
        <div className="pl-gutter relative py-[calc(var(--band)+2.25rem)] pr-(--clear) lg:hidden">
          <Turn corner="tr" className="top-0 bottom-1/2" />
          <Turn corner="br" className="top-[calc(50%-1px)] bottom-0" />
          <div
            className={cn(
              FIELDS.brown,
              "absolute inset-y-[calc(var(--band)+var(--seam))] right-[calc(var(--clear)+var(--seam))] left-0 rounded-r-(--nest)",
            )}
          />
          <h2 className={cn(h2, "text-card relative")}>{about.quotesTitle}</h2>
        </div>
        <div className="lg:pt-[calc(var(--band)+var(--seam))] lg:pr-[calc(var(--clear)+var(--seam))]">
          <div className="px-gutter lg:bg-foreground lg:text-card relative pt-12 pb-4 lg:-ml-(--bleed) lg:rounded-tr-(--nest) lg:pt-16 lg:pr-14 lg:pb-20 lg:pl-[calc(var(--gutter)+var(--bleed))]">
            <h2 className={cn(h2, "mb-12 max-lg:hidden")}>
              {about.quotesTitle}
            </h2>
            <div className="gap-x-16 max-lg:space-y-11 lg:grid lg:grid-cols-2">
              {[about.quotes.slice(0, 4), about.quotes.slice(4)].map(
                (column) => (
                  <div key={column[0]?.text} className="space-y-11">
                    {column.map((quote) => (
                      <QuoteFigure key={quote.text} quote={quote} />
                    ))}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="relative">
        <Straight className="hidden lg:block" />
        <div className="h-12 lg:hidden" />
        <Footer from="left" straightFromLg />
      </div>
    </Page>
  );
}
