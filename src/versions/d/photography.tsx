import Image from "next/image";
import { RandomPhotoButton } from "@/components/ui/random-photo-button";
import { photos as content } from "@/content/photos";
import { getPhotos, type Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import {
  Masthead,
  NextStop,
  RoutePage,
  SiteFooter,
  SmartLink,
  Spine,
  pillLink,
} from "./page";

const HREF = "/photography";

const ratio = (photo: Photo) => photo.width / photo.height;

/** Wide photos that follow each row of three, over and over. */
const EXTRAS = [2, 1, 2, 0];

/**
 * Full rows only, so the gallery ends in a straight line. Upright photos go in
 * pairs, which also keeps them side by side on a phone.
 */
function toRows(photos: Photo[]): Photo[][] {
  const wide = photos.filter((p) => ratio(p) >= 1);
  const tall = photos.filter((p) => ratio(p) < 1);
  const rows: Photo[][] = [];
  for (let i = 0; tall.length > 0; i++) {
    const pair = tall.splice(0, 2);
    const beside = wide.splice(0, 1);
    rows.push(i % 2 === 0 ? [...pair, ...beside] : [...beside, ...pair]);
    rows.push(wide.splice(0, EXTRAS[i % EXTRAS.length]));
  }
  while (wide.length > 0) rows.push(wide.splice(0, 2));
  return rows.filter((row) => row.length > 0);
}

function PhotoFigure({
  photo,
  alone,
  eager,
}: {
  photo: Photo;
  alone: boolean;
  eager: boolean;
}) {
  const text = photo.description?.trim();
  return (
    <figure
      className={
        ratio(photo) < 1
          ? "min-w-0 basis-[calc(50%-4px)] md:basis-0"
          : "min-w-0 basis-full md:basis-0"
      }
      style={{ flexGrow: ratio(photo) }}
    >
      <a
        href={photo.pexels_url}
        target="_blank"
        rel="noopener noreferrer"
        title={content.viewPhoto}
        className="block"
      >
        <Image
          src={photo.image_url}
          alt={text ? text : (photo.location ?? `Pexels photo ${photo.id}`)}
          width={photo.width}
          height={photo.height}
          loading={eager ? "eager" : "lazy"}
          className={cn(
            "bg-card block h-auto w-full",
            // On its own it would be taller than the window.
            alone && "md:max-h-[88svh] md:object-cover",
          )}
          sizes={
            alone
              ? "100vw"
              : ratio(photo) < 1
                ? "(min-width: 48rem) 25vw, 50vw"
                : "(min-width: 48rem) 50vw, 100vw"
          }
        />
      </a>
      {photo.location && (
        <figcaption className="text-muted-foreground mt-2 pr-3 text-[14px] leading-snug md:text-[15px]">
          {photo.location}
        </figcaption>
      )}
    </figure>
  );
}

export default async function Photography() {
  const photos = await getPhotos();
  const rows = toRows(photos);
  return (
    <RoutePage href={HREF}>
      <Masthead href={HREF} title={content.title} />

      <div className="relative">
        <Spine href={HREF} from="above" />
        <div className="pt-8 pr-6 pl-[var(--text)] md:pt-12 md:pr-[var(--gutter)] xl:absolute xl:top-[-10.5rem] xl:left-[calc(100%-var(--stem)+2.5rem)] xl:p-0 xl:pr-[var(--gutter)]">
          <p className="text-muted-foreground text-[17px] leading-[1.6] md:text-[18px]">
            {content.intro}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5 max-md:*:px-3.5 max-md:*:text-[13px] [&>button]:h-11">
            <SmartLink link={content.profile} className={pillLink} />
            <RandomPhotoButton photos={photos} />
          </div>
        </div>

        {/* From the line to the edge of the screen */}
        <div className="mr-[calc(50%-50vw)] space-y-6 pt-8 pl-[var(--text)] md:space-y-9 md:pt-12">
          {rows.map((row, i) => (
            <div
              key={row[0]?.id}
              className="flex flex-wrap gap-x-2 gap-y-6 md:flex-nowrap md:gap-x-4"
            >
              {row.map((photo) => (
                <PhotoFigure
                  key={photo.id}
                  photo={photo}
                  alone={row.length === 1}
                  eager={i < 2}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <NextStop href={HREF} />
      <SiteFooter />
    </RoutePage>
  );
}
