import Image from "next/image";
import { Straight, Turn } from "@/components/stripes";
import { Page } from "@/components/ui/page";
import { h1, prose, titleTop } from "@/components/ui/text-styles";
import { about, type Quote } from "@/content/about";
import type { TextSection } from "@/content/types";
import { getPhotos, type Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { Bicycle, Coin, Mate } from "./drawings";
import { FIELDS } from "./fields";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { PexelsImage } from "./pexels-image";
import { PHOTOS } from "./photo-ids";
import { h2 } from "./text-styles";

const SIZES = {
  small: {
    title: "mb-3 font-serif text-[1.4375rem] leading-[1.2] font-bold",
    text: "space-y-3 text-[1rem] leading-[1.6] text-pretty max-w-[480px]",
  },
  normal: { title: cn(h2, "mb-5"), text: cn(prose, "max-w-[620px]") },
  large: {
    title: cn(
      h1,
      "mb-6 text-[min(2.75rem,10.8vw)] leading-[1.05] md:text-[2.75rem] lg:text-[3.25rem] xl:text-[4rem]",
    ),
    text: "space-y-5 text-[1.1875rem] leading-[1.6] text-pretty max-w-[640px] lg:text-[1.375rem] lg:leading-[1.55]",
  },
};

function Section({
  section,
  size = "normal",
  className,
}: {
  section?: TextSection;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  if (!section) return null;
  const { title, text } = SIZES[size];
  return (
    <section className={className}>
      <h2 data-grows={size === "small" || undefined} className={title}>
        {section.title}
      </h2>
      <div className={text}>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

function QuoteFigure({ quote }: { quote: Quote }) {
  return (
    <figure>
      <blockquote className="font-serif text-[1.4375rem] leading-[1.35] font-medium text-balance lg:text-[1.5625rem]">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="max-lg:text-muted-foreground mt-3 text-[0.9375rem]">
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

/** One of the photos from the photos page, whole. */
function Picture({
  photo,
  sizes,
  className,
  captionClassName,
}: {
  photo?: Photo;
  sizes: string;
  className?: string;
  captionClassName?: string;
}) {
  if (!photo) return null;
  return (
    <figure className={className}>
      <PexelsImage
        src={photo.image_url}
        alt={photo.description}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className="bg-track block h-auto w-full"
      />
      <figcaption className={cn("mt-2.5 text-[0.9375rem]", captionClassName)}>
        {photo.location}
      </figcaption>
    </figure>
  );
}

/**
 * The line goes round the portrait and off to the left, then comes back in
 * over the quotes. On phones it comes back at the footer, because
 * there's no room to read beside it, and only looks in at the quotes' title.
 */
export default async function AboutPage() {
  const [arrival, daily, cooking, around, watching, ...rest] = about.sections;
  const photos = await getPhotos();
  const find = (id: number) => photos.find((photo) => photo.id === id);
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
            className="px-gutter relative col-span-full row-start-5 pt-12 md:max-lg:mr-[calc((var(--clear)+var(--seam))*-1)] lg:col-span-1 lg:row-start-3 lg:pt-0 lg:pr-12 lg:pb-[calc(var(--band)+4.5rem)]"
          />
        )}
      </div>

      <div className="lg:pr-[calc(var(--clear)+var(--seam))]">
        <div className="grid grid-cols-1 gap-y-14 pt-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-14 md:pt-20">
          <Picture
            photo={find(PHOTOS.bus)}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="md:-ml-(--bleed)"
            captionClassName="pl-gutter md:pl-[calc(var(--gutter)+var(--bleed))]"
          />
          <div className="max-md:px-gutter max-lg:md:pr-gutter space-y-12 md:space-y-14">
            <Section section={daily} />
            <Mate className="h-[150px] w-auto md:h-[176px]" />
            <Section
              section={cooking}
              size="small"
              className="text-muted-foreground [&_h2]:text-foreground"
            />
          </div>
        </div>

        <div className="px-gutter grid grid-cols-1 items-end gap-x-14 gap-y-12 pt-16 md:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:pt-28 lg:pr-0">
          <div>
            <Bicycle className="mb-10 h-auto w-[min(260px,70%)] lg:mb-14 lg:w-[400px]" />
            <Section section={around} size="large" />
          </div>
          <Picture
            photo={find(PHOTOS.autumn)}
            sizes="(min-width: 768px) 28vw, 62vw"
            className="max-md:ml-auto max-md:w-[70%]"
          />
        </div>

        <Picture
          photo={find(PHOTOS.redRock)}
          sizes="100vw"
          className="pt-16 md:pt-20 lg:-ml-(--bleed) lg:pt-28"
          captionClassName="pl-gutter lg:pl-[calc(var(--gutter)+var(--bleed))]"
        />

        {/* What's on the screen and the speakers, on one field. Sections added
            to the text later join the right-hand column. */}
        <div
          className={cn(
            FIELDS.amber,
            "px-gutter mt-14 grid grid-cols-1 gap-x-16 gap-y-12 rounded-br-(--bend) pt-12 pb-20 md:mt-20 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:-ml-(--bleed) lg:pt-16 lg:pr-14 lg:pl-[calc(var(--gutter)+var(--bleed))]",
          )}
        >
          {/* The coin from the film's paragraph, on the edge. */}
          <div className="relative">
            <Coin className="absolute -top-[6.5rem] right-0 h-auto w-[104px] [--draw-amber:var(--card)] md:-right-8 xl:-top-[8.25rem] xl:right-0 xl:w-[148px]" />
            <Section section={watching} className="[&_p]:text-foreground" />
          </div>
          <div className="space-y-12 md:pt-1.5">
            {rest.map((section) => (
              <Section key={section.title} section={section} size="small" />
            ))}
          </div>
        </div>
      </div>

      <div className="h-16 lg:h-24" />

      <section className="relative">
        <Turn corner="tr" className="inset-y-0 hidden lg:block" />
        {/* On phones it only comes in as far as the title, and so does the
            field: seven quotes on brown would be most of the page. */}
        <div className="relative py-[calc(var(--band)+var(--seam))] pr-[calc(var(--clear)+var(--seam))] lg:hidden">
          <Turn corner="tr" className="top-0 bottom-1/2" />
          <Turn corner="br" className="top-[calc(50%-1px)] bottom-0" />
          <h2
            className={cn(
              h2,
              FIELDS.brown,
              "pl-gutter relative rounded-r-(--nest) py-8 pr-2",
            )}
          >
            {about.quotesTitle}
          </h2>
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
