import type { CSSProperties } from "react";
import Image from "next/image";
import { Navbar } from "@/components/ui/navbar";
import { RandomPhotoButton } from "@/components/ui/random-photo-button";
import { Shell } from "@/components/ui/shell";
import { photos as content } from "@/content/photos";
import { getPhotos, type Photo } from "@/lib/photos";
import { Page, PageTitle } from "./page";
import { Turn } from "./route";

const ratio = (photo: Photo) => photo.width / photo.height;

/**
 * Upright photos go in pairs, next to each other, so everything ends up about
 * as wide as it's tall and rows fill without cropping or gaps at the end.
 */
function group(photos: Photo[]): Photo[][] {
  const groups: Photo[][] = [];
  let waiting: Photo[] | undefined;
  for (const photo of photos) {
    if (ratio(photo) >= 1) {
      groups.push([photo]);
    } else if (waiting) {
      waiting.push(photo);
      waiting = undefined;
    } else {
      waiting = [photo];
      groups.push(waiting);
    }
  }
  if (waiting) {
    const pair = groups.find((g) => g.length === 2);
    if (pair) {
      pair.push(...waiting);
      groups.splice(groups.indexOf(waiting), 1);
    }
  }
  return groups;
}

/** Rows of two and three by turns, never leaving one alone at the end. */
function rows<T>(items: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length;) {
    const left = items.length - i;
    let size = out.length % 2 === 0 ? 2 : 3;
    if (left - size === 1) size = size === 2 ? 3 : 2;
    out.push(items.slice(i, i + size));
    i += size;
  }
  return out;
}

/**
 * Widths in step with the photos' shapes, so everything on a line is equally
 * tall. Tablets fit two groups on a line, and the third gets one to itself.
 */
function spread(photos: Photo[]) {
  const total = photos.reduce((sum, photo) => sum + ratio(photo), 0);
  return {
    "--ratio": total,
    "--basis": `calc(${total} * 170px + ${photos.length - 1} * 1.25rem)`,
  } as CSSProperties;
}

function Figure({ photo, eager }: { photo: Photo; eager: boolean }) {
  const alt = photo.description.trim() || (photo.location ?? content.viewPhoto);
  return (
    <figure className="min-w-0 basis-0" style={{ flexGrow: ratio(photo) }}>
      <a
        href={photo.pexels_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-[14px] lg:rounded-[20px]"
      >
        <Image
          src={photo.image_url}
          alt={alt}
          width={photo.width}
          height={photo.height}
          loading={eager ? "eager" : "lazy"}
          sizes={
            ratio(photo) >= 1
              ? "(max-width: 1023px) 100vw, 50vw"
              : "(max-width: 1023px) 50vw, 25vw"
          }
          className="h-auto w-full"
        />
      </a>
      <figcaption className="text-muted-foreground mt-2.5 text-[14px] leading-[1.4] text-pretty lg:text-[15px]">
        {photo.location ?? photo.description}
      </figcaption>
    </figure>
  );
}

export default async function Photography() {
  const photos = await getPhotos();
  return (
    <Page className="soft-large">
      <section className="relative pb-6 lg:pb-9">
        <div className="absolute inset-x-0 top-0 -bottom-24">
          <Turn
            from="left"
            to="var(--lane-right)"
            at="calc(5.75rem + var(--title) * 0.86 - var(--band))"
          />
        </div>
        <Shell>
          <Navbar />
          <PageTitle className="px-gutter text-[length:var(--title)]">
            {content.title}
          </PageTitle>
          <div className="px-gutter mt-8 mr-[calc(var(--band)+2*var(--unit))] flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-9">
            <p className="text-[17px] leading-[1.6]">{content.intro}</p>
            <div className="[&_button]:min-h-11">
              <RandomPhotoButton photos={photos} />
            </div>
          </div>
        </Shell>
      </section>

      <Shell className="px-gutter space-y-7 lg:space-y-9">
        {rows(group(photos)).map((row, i) => (
          <div
            key={row[0]?.[0]?.id}
            className="flex flex-col gap-x-5 gap-y-7 md:flex-row md:flex-wrap"
          >
            {row.map((photosInGroup) => (
              <div
                key={photosInGroup[0]?.id}
                className="flex min-w-0 gap-3 md:grow-[var(--ratio)] md:basis-[var(--basis)] md:gap-5"
                style={spread(photosInGroup)}
              >
                {photosInGroup.map((photo) => (
                  <Figure key={photo.id} photo={photo} eager={i === 0} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </Shell>

      <section className="relative mt-14 h-[calc(2*var(--turn))] lg:mt-20">
        <div className="absolute inset-x-0 top-0 h-1/2">
          <Turn from="left" to="var(--lane-end)" at="0px" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2">
          <Turn
            from="var(--lane-end)"
            to="right"
            at="calc(100% - var(--band))"
          />
        </div>
        <a
          href={content.profile.href}
          target="_blank"
          rel="noopener noreferrer"
          className="decoration-rust hover:text-rust absolute right-[var(--edge)] bottom-[calc(var(--band)+0.5em)] left-[calc(var(--lane-end)+var(--band)+2*var(--unit))] font-serif text-[25px] leading-[1.25] font-bold tracking-[-0.015em] underline decoration-2 underline-offset-[0.18em] transition-colors sm:text-[36px] lg:text-[60px]"
        >
          {content.profile.label}
        </a>
      </section>
    </Page>
  );
}
