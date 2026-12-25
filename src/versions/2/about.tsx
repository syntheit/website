import Image from "next/image";
import { Straight, Turn } from "@/components/stripes";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { Page } from "@/components/ui/page";
import { h1, h2, prose, titleTop } from "@/components/ui/text-styles";
import { about, type Quote } from "@/content/about";
import type { TextSection } from "@/content/types";
import { cn } from "@/lib/utils";
import { getPhotos, type Photo } from "@/lib/photos";
import { Bicycle, Coin, Mate } from "./drawings";
import { PexelsImage } from "./pexels-image";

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

/** A street in Buenos Aires, and some of the country he bought a car to see. */
const AUTUMN_STREET = 34993436;
const RED_ROCK = 35064001;

function Photograph({
  photo,
  sizes,
  className,
  crop,
}: {
  photo?: Photo;
  sizes: string;
  className?: string;
  crop?: string;
}) {
  if (!photo) return null;
  return (
    <figure className={className}>
      <PexelsImage
        photo={photo}
        sizes={sizes}
        className="h-auto w-full"
        crop={crop}
      />
      <figcaption className="text-muted-foreground max-lg:px-gutter mt-2.5 text-[0.9375rem]">
        {photo.location}
      </figcaption>
    </figure>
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
async function AboutPage() {
  const [arrival, day, cooking, around, watch, music] = about.sections;
  const photos = await getPhotos();
  const autumn = photos.find((photo) => photo.id === AUTUMN_STREET);
  const jujuy = photos.find((photo) => photo.id === RED_ROCK);
  return (
    <Page>
      <div className="relative grid grid-cols-[minmax(0,1fr)] [--gap:calc(var(--pitch)-var(--stroke))] xl:grid-cols-[minmax(0,1fr)_min(34vw,460px)] xl:gap-x-16 xl:pr-[calc(var(--clear)+var(--gap))]">
        <Turn corner="br" className="inset-y-0 row-start-1 row-end-4" />

        <Navbar className="col-span-full row-start-1 xl:w-[calc(100%+var(--clear)+var(--gap))]" />
        <h1
          className={cn(
            h1,
            titleTop,
            "pl-gutter relative col-start-1 row-start-2 pb-7 xl:pb-14",
          )}
        >
          {about.title}
        </h1>
        {/* The corner in the bend shares its centre, one stripe gap further in. */}
        <div className="relative col-start-1 row-start-3 mr-[calc(var(--clear)+var(--gap))] mb-[calc(var(--band)+var(--gap))] h-[180px] w-[min(170px,calc(100vw-var(--clear)-var(--gutter)-var(--gap)))] justify-self-end overflow-hidden rounded-br-[calc(var(--bend)-var(--band)-var(--gap))] md:row-start-2 md:mt-10 md:h-[190px] md:w-[168px] lg:h-[260px] lg:w-[240px] xl:col-start-2 xl:row-start-2 xl:row-end-4 xl:mr-0 xl:h-[370px] xl:w-[340px] xl:self-end">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            sizes="(min-width: 1280px) 330px, 240px"
            className="object-cover object-[72%_45%]"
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

      <div className="space-y-14 pt-14 pb-16 lg:space-y-28 lg:pt-28 lg:pb-28">
        <div className="lg:px-gutter grid gap-y-10 lg:grid-cols-12 lg:items-end">
          <Photograph
            photo={autumn}
            sizes="(min-width: 1024px) 620px, 100vw"
            className="max-lg:order-last lg:col-span-6"
            crop="aspect-[4/5]"
          />
          <div className="lg:col-[8/13]">
            {day && <Section section={day} className="lg:px-0" />}
            <Mate className="mt-10 ml-(--gutter) h-[170px] w-auto lg:mt-16 lg:mb-9 lg:ml-0 lg:h-[240px]" />
          </div>
        </div>

        <div className="lg:px-gutter grid gap-y-14 lg:grid-cols-12">
          {cooking && (
            <Section section={cooking} className="lg:col-span-5 lg:px-0" />
          )}
          {around && (
            <Section section={around} className="lg:col-[8/13] lg:px-0" />
          )}
          <Bicycle className="-mt-4 ml-(--gutter) h-auto w-[min(270px,66vw)] lg:order-last lg:col-[8/13] lg:mt-4 lg:ml-0 lg:w-full lg:max-w-[500px]" />
          <Photograph
            photo={jujuy}
            sizes="(min-width: 1024px) 860px, 100vw"
            className="lg:col-span-6 lg:mt-4"
            crop="lg:aspect-[17/10]"
          />
        </div>

        <div className="lg:px-gutter grid gap-y-14 lg:grid-cols-12">
          {watch && (
            <Section section={watch} className="lg:col-span-6 lg:px-0" />
          )}
          <Coin className="-mt-4 ml-(--gutter) h-auto w-[150px] lg:col-[8/13] lg:row-span-2 lg:row-start-1 lg:mt-0 lg:ml-0 lg:w-[270px] lg:self-center" />
          {music && (
            <Section section={music} className="lg:col-span-6 lg:px-0" />
          )}
        </div>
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

export default AboutPage;
