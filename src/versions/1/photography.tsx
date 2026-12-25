import { Turn } from "@/components/stripes";
import { Footer } from "./footer";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { button, h1, prose, titleTop } from "@/components/ui/text-styles";
import { photos as content } from "@/content/photos";
import { getPhotos, type Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { Frame, Gallery, RandomPhoto } from "./gallery";
import { Navbar } from "./navbar";
import { detail, sortByPlace, type Place } from "./photo-places";
import { blockRows, cellStyle, phoneRows, type Spots } from "./photo-rows";

/** Runs to both edges of the screen, however wide it is. */
const bleed = { marginInline: "calc(50% - 50vw)" };

const ratio = (photo: Photo) => photo.width / photo.height;

/** The name of a place, in a block as tall as the photos in its row. */
function Name({ place, spots }: { place: Place; spots: Spots }) {
  return (
    <div className="photo-cell photo-name" style={cellStyle(spots)}>
      <div
        className={cn(
          FIELDS[place.color],
          "flex flex-col justify-between gap-1.5 p-[clamp(12px,8cqi,20px)] max-md:p-3",
        )}
      >
        <h2
          data-title
          className="font-serif text-[min(14cqi,2rem)] leading-[1.05] font-extrabold tracking-tight"
        >
          {place.name}
        </h2>
        {place.country && (
          <p className="text-[min(0.9375rem,12cqi)] leading-[1.4]">
            {place.country}
          </p>
        )}
      </div>
    </div>
  );
}

/** A place, or a few sharing their rows, starting with the name. */
function Block({ places, first }: { places: Place[]; first?: boolean }) {
  const shown = places.filter((place) => place.photos.length > 0);
  const items = shown.flatMap((place) => [
    "name" as const,
    ...place.photos.map((photo) => ({ ratio: ratio(photo) })),
  ]);
  const [md, lg] = (["md", "lg"] as const).map((screen) =>
    blockRows(items, screen),
  );
  return (
    <div className="photo-block gap-y-12 md:gap-y-6">
      {shown.map((place, n) => {
        const start = shown
          .slice(0, n)
          .reduce((sum, before) => sum + before.photos.length + 1, 0);
        const spots = phoneRows(place.photos.map(ratio)).map(
          (sm, i): Spots => ({
            sm,
            md: md![start + i]!,
            lg: lg![start + i]!,
          }),
        );
        return (
          <section key={place.name} className="photo-block photo-place gap-y-4">
            <Name place={place} spots={spots[0]!} />
            {place.photos.map((photo, i) => (
              <Frame
                key={photo.id}
                photo={photo}
                spots={spots[i + 1]!}
                caption={detail(place, photo)}
                first={first && i < 3}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}

/**
 * Rows of photos by place, in the order of a trip: the south of Brazil, the
 * north of Argentina, the cities on the river, and two nights in the US.
 */
export default async function PhotographyPage() {
  const { days, nights } = sortByPlace(await getPhotos());
  const photos = [...days, nights].flat().flatMap((place) => place.photos);

  return (
    <Page>
      <Gallery photos={photos}>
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

        <div className="px-gutter space-y-12 pb-16 md:space-y-14 md:pb-24">
          {days.map((places, i) => (
            <Block key={places[0]!.name} places={places} first={i === 0} />
          ))}
        </div>

        {nights.some((place) => place.photos.length > 0) && (
          <div
            data-field
            className={cn(FIELDS.brown, "rounded-tl-(--bend)")}
            style={bleed}
          >
            <div className="max-w-shell px-gutter mx-auto py-12 md:py-20">
              <Block places={nights} />
            </div>
          </div>
        )}
      </Gallery>

      <Footer from="right" />
    </Page>
  );
}
