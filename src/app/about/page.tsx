import Image from "next/image";
import { Straight, Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Page } from "@/components/ui/page";
import { h1, h2, prose, titleTop } from "@/components/ui/text-styles";
import { about, aboutMeta, type Quote } from "@/content/about";
import type { TextSection } from "@/content/types";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";
import { versioned } from "@/versions";

export const metadata = pageMetadata(aboutMeta);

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
    <figure className="pb-11">
      <blockquote className="font-serif text-[1.4375rem] leading-[1.35] font-medium text-pretty lg:text-[1.5625rem]">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="text-muted-foreground mt-3 text-[0.9375rem]">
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
function AboutPage() {
  const [arrival, ...rest] = about.sections;
  return (
    <Page>
      <div className="relative grid [--gap:calc(var(--pitch)-var(--stroke))] xl:grid-cols-[minmax(0,1fr)_min(34vw,460px)] xl:gap-x-16 xl:pr-[calc(var(--clear)+var(--gap))]">
        <Turn corner="br" className="inset-y-0 row-start-1 row-end-4" />

        <Navbar className="col-span-full row-start-1 xl:w-[calc(100%+var(--clear)+var(--gap))]" />
        <h1
          className={cn(
            h1,
            titleTop,
            "pl-gutter relative row-start-2 pb-7 xl:pb-14",
          )}
        >
          {about.title}
        </h1>
        {/* The corner in the bend shares its centre, one stripe gap further in. */}
        <div className="ml-gutter short:aspect-[8/5] relative row-start-3 mr-[calc(var(--clear)+var(--gap))] mb-[calc(var(--band)+var(--gap))] aspect-[4/5] overflow-hidden rounded-br-[calc(var(--bend)-var(--band)-var(--gap))] md:aspect-square lg:aspect-[8/5] xl:col-start-2 xl:row-start-2 xl:row-end-4 xl:mx-0 xl:mt-4 xl:aspect-auto">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            sizes="(min-width: 1280px) 460px, (min-width: 1024px) 720px, 420px"
            className="object-cover object-[72%_40%] lg:object-[72%_55%]"
            preload
          />
        </div>
        {arrival && (
          <Section
            section={arrival}
            className="row-start-4 pt-12 xl:row-start-3 xl:pt-0 xl:pb-[calc(var(--band)+4.5rem)]"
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

      <section className="relative pb-6 lg:pb-0">
        <Turn corner="tr" className="inset-y-0 hidden lg:block" />
        {/* On phones it only comes in as far as the title. */}
        <div className="pl-gutter relative py-[calc(var(--band)+2rem)] pr-(--clear) lg:pt-[calc(var(--band)+4.5rem)] lg:pb-12">
          <Turn corner="tr" className="top-0 bottom-1/2 lg:hidden" />
          <Turn
            corner="br"
            className="top-[calc(50%-1px)] bottom-0 lg:hidden"
          />
          <h2 className={cn(h2, "relative")}>{about.quotesTitle}</h2>
        </div>
        <div className="px-gutter pt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_min(34vw,460px)] lg:gap-x-16 lg:pt-0 lg:pr-[calc(var(--clear)+6px)]">
          {[about.quotes.slice(0, 4), about.quotes.slice(4)].map((column) => (
            <div key={column[0]?.text} className="lg:pr-8">
              {column.map((quote) => (
                <QuoteFigure key={quote.text} quote={quote} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="relative">
        <Straight className="hidden lg:block" />
        <Footer from="left" straightFromLg />
      </div>
    </Page>
  );
}

export default versioned("about", AboutPage);
