import { Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { button, h1, prose, titleTop } from "@/components/ui/text-styles";
import { photos as content } from "@/content/photos";
import { getPhotos } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { Frame, Gallery, RandomPhoto } from "./gallery";
import { Navbar } from "./navbar";
import { ALL_PLACED, PHOTOS as P } from "./photo-ids";

const FULL = "calc(50% - 50vw)";
/** Runs to both edges of the screen, however wide it is. */
const bleed = { marginInline: FULL };
const GRID = "grid grid-cols-2 gap-x-1 md:grid-cols-12 md:gap-x-6 xl:gap-x-8";
/** A photo that reaches the edge of a phone: its caption lines up with the text. */
const EDGE = "max-md:px-gutter";

/**
 * In the order of a trip: the coast of Santa Catarina and up into the
 * mountains, then the dry north of Argentina, the cities on the river, and two
 * nights in the north-east of the US to end on. Photos added to the collection
 * later wait before the nights until they get a place here.
 */
export default async function PhotographyPage() {
  const all = await getPhotos();
  const placed = ALL_PLACED.flatMap((id) => all.find((p) => p.id === id) ?? []);
  const rest = all.filter((photo) => !ALL_PLACED.includes(photo.id));
  const nights = placed.splice(-2);

  return (
    <Page>
      <Gallery photos={[...placed, ...rest, ...nights]}>
        <div className="relative">
          <Turn
            corner="bl"
            className="top-0 h-[calc(5.4375rem+var(--band))] md:h-[calc(6.875rem+var(--band))]"
          />
          <Navbar />
          <div className={cn(titleTop, "px-gutter relative pb-9 md:pb-12")}>
            <h1 className={h1}>{content.title}</h1>
            <p className={cn(prose, "mt-4 max-w-[60vw] sm:max-w-none")}>
              {content.intro}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <SmartLink link={content.profile} className={button} />
              <RandomPhoto />
            </div>
          </div>
        </div>

        <div className="space-y-12 pb-20 md:space-y-32 md:pb-32">
          {/* A tall photo fills a phone and a wide one a desktop. */}
          <div
            className="md:pl-gutter space-y-12"
            style={{ marginRight: FULL }}
          >
            <Frame
              id={P.sunset}
              first
              sizes="(min-width: 768px) 1px, 100vw"
              className="md:hidden"
              captionClassName={EDGE}
            />
            <Frame id={P.corner} first sizes="100vw" captionClassName={EDGE} />
          </div>

          <div className={cn(GRID, "md:px-gutter items-end gap-y-12")}>
            <Frame
              id={P.bench}
              sizes="(min-width: 768px) 33vw, 62vw"
              className="max-md:pl-gutter max-md:order-2 max-md:col-span-2 max-md:w-[calc(62%+var(--gutter))] md:col-span-4"
            />
            <Frame
              id={P.ladder}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="col-span-2 md:col-span-6 md:col-start-7"
              captionClassName={EDGE}
            />
          </div>

          <div className="space-y-12 md:space-y-8">
            <div className={cn(GRID, "md:px-gutter gap-y-12")}>
              <Frame
                id={P.road}
                sizes="(min-width: 768px) 42vw, 100vw"
                className="col-span-2 md:col-span-5"
                captionClassName={EDGE}
              />
              <Frame
                id={P.cliff}
                sizes="(min-width: 768px) 42vw, 50vw"
                className="md:col-span-5"
                captionClassName="max-md:pl-gutter"
              />
              <Frame
                id={P.house}
                sizes="50vw"
                className="md:hidden"
                captionClassName="max-md:pl-2 max-md:pr-4"
              />
            </div>
            <div className={cn(GRID, "md:px-gutter gap-y-12")}>
              <Frame
                id={P.house}
                sizes="(min-width: 768px) 33vw, 1px"
                className="max-md:hidden md:col-span-4"
              />
              <Frame
                id={P.church}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="col-span-2 md:col-span-4"
                captionClassName={EDGE}
              />
              <Frame
                id={P.fields}
                sizes="(min-width: 768px) 33vw, 62vw"
                className="max-md:pr-gutter max-md:col-span-2 max-md:ml-auto max-md:w-[calc(62%+var(--gutter))] md:col-span-4"
              />
            </div>
          </div>

          <div
            data-field
            className={cn(FIELDS.orange, "rounded-tr-(--bend)")}
            style={bleed}
          >
            <div
              className={cn(
                GRID,
                "max-w-shell md:px-gutter mx-auto items-end gap-y-10 px-[calc(var(--gutter)-16px)] pt-16 pb-8 md:py-24",
              )}
            >
              <Frame
                id={P.salt}
                sizes="(min-width: 768px) 62vw, 92vw"
                className="col-span-2 md:col-span-8"
              />
              <Frame
                id={P.llamas}
                sizes="(min-width: 768px) 30vw, 62vw"
                className="max-md:col-span-2 max-md:w-[66%] md:col-span-4"
              />
            </div>
          </div>

          <div className="md:pr-gutter" style={{ marginLeft: FULL }}>
            <Frame
              id={P.redRock}
              sizes="100vw"
              captionClassName="px-gutter md:pl-[calc(var(--gutter)+var(--bleed))]"
            />
          </div>

          <div className="md:px-gutter grid grid-cols-1 gap-y-12 md:grid-cols-[615fr_657fr] md:gap-x-4">
            <Frame
              id={P.sunset}
              sizes="(min-width: 768px) 45vw, 1px"
              className="max-md:hidden"
            />
            <div className="flex flex-col gap-y-12 md:justify-between md:gap-y-4">
              <Frame
                id={P.plain}
                sizes="(min-width: 768px) 48vw, 100vw"
                captionClassName={EDGE}
              />
              <Frame
                id={P.fence}
                sizes="(min-width: 768px) 48vw, 84vw"
                className="max-md:px-gutter"
              />
            </div>
          </div>

          {/* Two streets under the same kind of trees, read as one picture. */}
          <div className="md:px-gutter grid grid-cols-2 gap-x-1 md:ml-auto md:max-w-[1130px] md:gap-x-(--seam)">
            <Frame
              id={P.bus}
              sizes="(min-width: 768px) 40vw, 50vw"
              captionClassName="max-md:pl-gutter"
            />
            <Frame
              id={P.autumn}
              sizes="(min-width: 768px) 40vw, 50vw"
              caption={false}
            />
          </div>

          <div className="md:px-gutter grid grid-cols-1 gap-y-12 md:grid-cols-[880fr_392fr] md:gap-x-4">
            <Frame
              id={P.workers}
              sizes="(min-width: 768px) 62vw, 100vw"
              captionClassName={EDGE}
            />
            <Frame
              id={P.steps}
              sizes="(min-width: 768px) 28vw, 62vw"
              className="max-md:pl-gutter max-md:w-[calc(62%+var(--gutter))]"
            />
          </div>

          <div className={cn(GRID, "md:px-gutter")}>
            <Frame
              id={P.seaLion}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="col-span-2 md:col-span-5 md:col-start-5"
              captionClassName={EDGE}
            />
          </div>

          {rest.length > 0 && (
            <div className="px-gutter grid grid-cols-1 items-end gap-8 md:grid-cols-2">
              {rest.map((photo) => (
                <Frame
                  key={photo.id}
                  id={photo.id}
                  sizes="(min-width: 768px) 46vw, 84vw"
                />
              ))}
            </div>
          )}

          <div
            data-field
            className={cn(FIELDS.brown, "rounded-tl-(--bend)")}
            style={bleed}
          >
            <div
              className={cn(
                GRID,
                "max-w-shell md:px-gutter mx-auto gap-y-10 px-[calc(var(--gutter)-16px)] pt-16 pb-10 md:gap-y-20 md:py-24",
              )}
            >
              <Frame
                id={P.lighthouse}
                sizes="(min-width: 768px) 60vw, 92vw"
                className="col-span-2 md:col-span-8"
              />
              <Frame
                id={P.tunnel}
                sizes="(min-width: 768px) 75vw, 92vw"
                className="col-span-2 md:col-span-10 md:col-start-3"
              />
            </div>
          </div>
        </div>
      </Gallery>

      <Footer from="right" />
    </Page>
  );
}
