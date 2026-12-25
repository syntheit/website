"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { justify } from "@/components/photography/justify";
import { button, h1, prose, titleTop } from "@/components/ui/text-styles";
import { photos as content } from "@/content/photos";
import { SmartLink } from "@/components/ui/smart-link";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { PhotoViewer } from "./photo-viewer";
import { PexelsImage } from "./pexels-image";

interface Place {
  id: number;
  /** Columns and spacing. Phones have 6 columns, 768px up has 12. */
  at: string;
  /** Share of the screen's width, for the browser to pick a file. */
  vw: [phone: number, desktop: number];
  /** Touches the left of the screen on phones, so its caption moves in. */
  edge?: boolean;
  /** Edge to edge. */
  bleed?: boolean;
  /** Replaces the photo's own shape on the page. The viewer shows it whole. */
  crop?: string;
}

/**
 * The edit, in the order he moved: Troy and Maine, then Buenos Aires,
 * Montevideo, the south of Brazil, and the dry northwest of Argentina. It
 * opens on the footbridge because its tunnel is the site's own line, in neon.
 */
const EDIT: Place[][] = [
  [
    {
      id: 34993337,
      edge: true,
      at: "col-span-full",
      vw: [160, 100],
      bleed: true,
      crop: "aspect-[4/5] max-h-[78svh] md:aspect-[3/2] md:max-h-[92svh]",
    },
  ],
  [
    {
      id: 34993329,
      edge: true,
      at: "col-span-full md:col-[4/13]",
      vw: [100, 65],
    },
  ],
  [
    { id: 34993436, edge: true, at: "col-span-3 md:col-span-6", vw: [50, 45] },
    { id: 34993435, at: "col-span-3 md:col-span-6", vw: [50, 45] },
  ],
  [
    {
      id: 34993343,
      edge: true,
      at: "col-span-full md:col-[1/8]",
      vw: [100, 52],
    },
    {
      id: 35050970,
      at: "col-[3/7] max-md:mt-10 md:col-[9/13] md:self-end",
      vw: [66, 30],
    },
  ],
  [
    { id: 35034798, edge: true, at: "col-[1/5] md:col-[1/5]", vw: [66, 30] },
    {
      id: 35034810,
      edge: true,
      at: "col-span-full max-md:mt-10 md:col-[6/13] md:mt-40",
      vw: [100, 52],
    },
  ],
  [
    {
      id: 35063958,
      edge: true,
      at: "col-span-full",
      vw: [100, 100],
      bleed: true,
    },
  ],
  [
    {
      id: 35063959,
      edge: true,
      at: "col-span-full md:col-span-4",
      vw: [100, 30],
    },
    {
      id: 35034939,
      edge: true,
      at: "col-span-3 max-md:mt-10 md:col-span-4",
      vw: [50, 30],
    },
    { id: 35034819, at: "col-span-3 max-md:mt-10 md:col-span-4", vw: [50, 30] },
  ],
  [
    {
      id: 35034951,
      edge: true,
      at: "col-span-full md:col-[1/7]",
      vw: [100, 45],
    },
    {
      id: 35063954,
      edge: true,
      at: "col-[1/5] max-md:mt-10 md:col-[8/12] md:self-center",
      vw: [66, 30],
    },
  ],
  [
    {
      id: 35013205,
      edge: true,
      at: "col-span-full md:col-[1/8]",
      vw: [100, 52],
    },
    {
      id: 35013245,
      edge: true,
      at: "col-span-full max-md:mt-10 md:col-[9/13] md:self-end",
      vw: [100, 30],
    },
  ],
  [
    {
      id: 35013231,
      edge: true,
      at: "col-span-full",
      vw: [100, 100],
      bleed: true,
    },
  ],
  [
    {
      id: 35013247,
      crop: "md:aspect-[641/860]",
      at: "col-[2/7] md:col-[1/7] md:row-span-2",
      vw: [84, 45],
    },
    {
      id: 35013250,
      edge: true,
      at: "col-span-full max-md:mt-10 md:col-[7/13]",
      vw: [100, 45],
    },
    {
      id: 34993424,
      edge: true,
      at: "col-span-full mt-[3px] md:col-[7/13] md:mt-[6px]",
      vw: [100, 45],
    },
  ],
  [
    {
      id: 35064001,
      edge: true,
      at: "col-span-full",
      vw: [100, 100],
      bleed: true,
    },
  ],
];

function Tile({
  photo,
  vw,
  crop,
  bleed = false,
  eager = false,
  atEdge = false,
  onOpen,
}: Pick<Place, "vw" | "crop" | "bleed"> & {
  photo: Photo;
  /** Touches the left of the screen on phones, so the caption moves in. */
  atEdge?: boolean;
  eager?: boolean;
  onOpen: () => void;
}) {
  return (
    <figure>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onOpen}
        className="block w-full cursor-zoom-in focus-visible:-outline-offset-4!"
      >
        <PexelsImage
          photo={photo}
          eager={eager}
          sizes={`(min-width: 768px) min(${vw[1]}vw, ${bleed ? "2400px" : `${Math.round(vw[1] * 14)}px`}), ${vw[0]}vw`}
          className="h-auto w-full"
          crop={crop}
        />
      </button>
      {photo.location && (
        <figcaption
          className={cn(
            "text-muted-foreground mt-2.5 text-[0.9375rem] leading-[1.4] text-pretty",
            atEdge && "max-md:pl-gutter",
            bleed && "px-gutter max-w-shell mx-auto",
          )}
        >
          {photo.location}
        </figcaption>
      )}
    </figure>
  );
}

/** Photos added on Pexels since the edit was made, in even rows. */
function Rest({
  photos,
  onOpen,
}: {
  photos: Photo[];
  onOpen: (photo: Photo) => void;
}) {
  const ratios = photos.map((photo) => photo.width / photo.height);
  const small = justify(ratios, 1.4, 1.6);
  const large = justify(ratios, 2.2, 3);
  return (
    <ul className="px-gutter max-w-shell mx-auto flex flex-wrap gap-x-(--gap) gap-y-8">
      {photos.map((photo, i) => (
        <li
          key={photo.id}
          className="w-[calc((100%-var(--sg)*var(--gap))*var(--s)-0.05px)] md:w-[calc((100%-var(--lg)*var(--gap))*var(--l)-0.05px)]"
          style={
            {
              "--s": small[i]!.share,
              "--sg": small[i]!.gaps,
              "--l": large[i]!.share,
              "--lg": large[i]!.gaps,
            } as CSSProperties
          }
        >
          <Tile
            photo={photo}
            vw={[
              Math.ceil(small[i]!.share * 90),
              Math.ceil(large[i]!.share * 90),
            ]}
            onOpen={() => onOpen(photo)}
          />
        </li>
      ))}
    </ul>
  );
}

/** Small enough for both to fit on one line. */
const PHONE = "max-md:px-3.5 max-md:text-[0.8125rem]";

function Header({ onRandom }: { onRandom: () => void }) {
  return (
    <div
      className={cn(
        titleTop,
        "px-gutter relative pb-9 md:pb-12 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:pb-14",
      )}
    >
      <div>
        <h1 className={h1}>{content.title}</h1>
        <p className={cn(prose, "mt-4 max-w-[60vw] sm:max-w-none")}>
          {content.intro}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <SmartLink link={content.profile} className={cn(button, PHONE)} />
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onRandom}
          className={cn(button, PHONE, "cursor-pointer")}
        >
          {content.random}
        </button>
      </div>
    </div>
  );
}

/**
 * Everything on the page that opens the viewer. The photos come from a
 * collection on Pexels that can change without a deploy, so any of the edit
 * can be missing and anything new goes at the end.
 */
export function Gallery({ photos }: { photos: Photo[] }) {
  const { rows, rest, order } = useMemo(() => {
    const left = new Map(photos.map((photo) => [photo.id, photo]));
    const rows = EDIT.map((places) =>
      places.flatMap((place) => {
        const photo = left.get(place.id);
        left.delete(place.id);
        return photo ? [{ ...place, photo }] : [];
      }),
    ).filter((row) => row.length > 0);
    const rest = [...left.values()];
    return {
      rows,
      rest,
      order: [...rows.flat().map(({ photo }) => photo), ...rest],
    };
  }, [photos]);

  const [start, setStart] = useState<number | null>(null);
  const open = (photo: Photo) => setStart(order.indexOf(photo));

  return (
    <>
      <Header
        onRandom={() => {
          const photo = order[Math.floor(Math.random() * order.length)];
          if (photo) open(photo);
        }}
      />
      <div className="mx-[calc(50%-50vw)] space-y-12 [--gap:3px] md:space-y-28 md:[--gap:6px] lg:space-y-36">
        {rows.map((row, i) => (
          <ul
            key={row[0]!.id}
            className={cn(
              "grid grid-cols-6 grid-rows-[auto_1fr] gap-x-(--gap) md:grid-cols-12",
              !row[0]!.bleed && "md:px-gutter max-w-shell mx-auto",
            )}
          >
            {row.map(({ photo, id, at, vw, bleed, crop, edge }) => (
              <li key={id} className={at}>
                <Tile
                  photo={photo}
                  vw={vw}
                  bleed={bleed}
                  crop={crop}
                  eager={i === 0}
                  atEdge={edge}
                  onOpen={() => open(photo)}
                />
              </li>
            ))}
          </ul>
        ))}
        {rest.length > 0 && <Rest photos={rest} onOpen={open} />}
      </div>
      <PhotoViewer
        photos={order}
        start={start}
        onClose={() => setStart(null)}
      />
    </>
  );
}
