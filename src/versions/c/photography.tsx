import Image from "next/image";
import { RandomPhotoButton } from "@/components/ui/random-photo-button";
import { Shell } from "@/components/ui/shell";
import { STRIPES } from "@/components/stripes";
import { photos as content } from "@/content/photos";
import { getPhotos, type Photo } from "@/lib/photos";
import { Page, TextLinks, Title } from "./page";
import { STROKES, Wall } from "./stripes";

/** The photo seen through the rings. */
const LENS = 34993337;

const ratio = (photo: Photo) => photo.width / photo.height;
const alt = (photo: Photo) =>
  photo.description.trim() || (photo.location ?? `Pexels photo ${photo.id}`);

/**
 * Pairs each portrait with the next one, so a phone gets full-width rows with
 * no gaps.
 */
function pairPortraits(photos: Photo[]): Photo[][] {
  const groups: Photo[][] = [];
  let open: Photo[] | undefined;
  for (const photo of photos) {
    if (ratio(photo) >= 1) {
      groups.push([photo]);
    } else if (open) {
      open.push(photo);
      open = undefined;
    } else {
      open = [photo];
      groups.push(open);
    }
  }
  return groups;
}

/** Two of those per row on wide screens. The last row takes three if it's odd. */
function toRows(groups: Photo[][]): Photo[][][] {
  const rows: Photo[][][] = [];
  for (let i = 0; i < groups.length; i += 2) rows.push(groups.slice(i, i + 2));
  const last = rows.at(-1);
  if (rows.length > 1 && last?.length === 1) {
    rows.pop();
    rows.at(-1)?.push(...last);
  }
  return rows;
}

function Picture({ photo }: { photo: Photo }) {
  return (
    <figure style={{ flex: `${ratio(photo)} 1 0` }} className="min-w-0">
      <a
        href={photo.pexels_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <Image
          src={photo.image_url}
          alt={alt(photo)}
          width={photo.width}
          height={photo.height}
          className="h-auto w-full"
          sizes={`(min-width: 48rem) ${Math.round(ratio(photo) * 34)}vw, ${ratio(photo) < 1 ? 50 : 100}vw`}
        />
      </a>
      <figcaption className="text-muted-foreground mt-2 text-[15px] leading-snug max-md:empty:hidden md:min-h-6 md:text-[16px]">
        {photo.location}
      </figcaption>
    </figure>
  );
}

export default async function PhotographyPage() {
  const photos = await getPhotos();
  const lens = photos.find(({ id }) => id === LENS) ?? photos[0];
  // Seen whole at the far end, so it doesn't show up twice at the top.
  const gallery = photos.filter((photo) => photo !== lens);
  if (lens) gallery.push(lens);
  return (
    <Page name="photography">
      <div className="relative lg:h-[calc(10.4*var(--p))]">
        <Shell className="px-gutter relative z-10 pt-2 lg:pt-[3vw]">
          <Title>{content.title}</Title>
          <p className="text-muted-foreground mt-6 max-w-[380px] text-[18px] leading-[1.6] md:text-[20px]">
            {content.intro}
          </p>
          <TextLinks links={[content.profile]} className="mt-2" />
          <div className="mt-4">
            <RandomPhotoButton photos={photos} />
          </div>
        </Shell>
        <div className="relative h-[calc(10.4*var(--p))] max-lg:mt-6 lg:absolute lg:inset-x-0 lg:top-0">
          <Wall className="top-[calc(6.45*var(--p))] left-[62%] lg:left-[calc(50%+27.5vw)]">
            {STRIPES.map((stripe, i) => (
              <circle
                key={stripe}
                className={STROKES[stripe]}
                r={(6 - i) * 100}
              />
            ))}
          </Wall>
          {lens && (
            <Image
              src={lens.image_url}
              alt=""
              width={lens.width}
              height={lens.height}
              priority
              className="absolute top-[calc(6.45*var(--p))] left-[62%] size-[calc(4.7*var(--p))] -translate-1/2 rounded-full object-cover lg:left-[calc(50%+27.5vw)]"
            />
          )}
        </div>
      </div>
      <div data-ground="brown" className="relative">
        <Shell className="px-gutter space-y-6 pt-10 pb-20 lg:space-y-8 lg:pt-20 lg:pb-28">
          {toRows(pairPortraits(gallery)).map((row, i) => (
            <div key={i} className="gap-4 max-md:space-y-6 md:flex">
              {row.map((pair, j) => (
                <div key={j} className="flex items-start gap-4 md:contents">
                  {pair.map((photo) => (
                    <Picture key={photo.id} photo={photo} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </Shell>
      </div>
    </Page>
  );
}
