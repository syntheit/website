"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { button } from "@/components/ui/text-styles";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { PexelsImage } from "./pexels-image";
import { Viewer } from "./viewer";

const GalleryContext = createContext<{
  photos: Photo[];
  open: (index: number) => void;
} | null>(null);

const useGallery = () => {
  const gallery = useContext(GalleryContext);
  if (!gallery) throw new Error("Used outside Gallery");
  return gallery;
};

/** Holds the photos in order and the viewer that shows them whole. */
export function Gallery({
  photos,
  children,
}: {
  photos: Photo[];
  children: ReactNode;
}) {
  const [start, setStart] = useState<number | null>(null);

  const close = useCallback(() => setStart(null), []);
  const value = useMemo(() => ({ photos, open: setStart }), [photos]);
  return (
    <GalleryContext value={value}>
      {children}
      <Viewer photos={photos} start={start} onClose={close} />
    </GalleryContext>
  );
}

export function RandomPhoto() {
  const { photos, open } = useGallery();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      disabled={photos.length === 0}
      onClick={() => open(Math.floor(Math.random() * photos.length))}
      className={cn(
        button,
        "bg-foreground text-card hover:bg-rust hover:border-rust cursor-pointer",
      )}
    >
      {content.random}
    </button>
  );
}

/** One photo on the page, always whole. Nothing if it left the collection. */
export function Frame({
  id,
  sizes,
  first = false,
  caption = true,
  className,
  captionClassName,
}: {
  id: number;
  sizes: string;
  /** Loads right away. For what's on the first screen. */
  first?: boolean;
  caption?: boolean;
  className?: string;
  captionClassName?: string;
}) {
  const { photos, open } = useGallery();
  const index = photos.findIndex((photo) => photo.id === id);
  const photo = photos[index];
  if (!photo) return null;
  return (
    <figure className={cn("min-w-0", className)}>
      <button
        type="button"
        data-photo={id}
        aria-haspopup="dialog"
        onClick={() => open(index)}
        className="bg-track block w-full cursor-pointer"
      >
        {/* Keeps its place if the photo never arrives. */}
        <PexelsImage
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          src={photo.image_url}
          alt={photo.description.trim() || content.viewPhoto}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : undefined}
          className="block h-auto w-full"
        />
      </button>
      {caption && (
        <figcaption
          className={cn(
            "mt-2.5 text-[0.9375rem] leading-[1.45] text-pretty",
            captionClassName,
          )}
        >
          {photo.location ?? photo.description}
        </figcaption>
      )}
    </figure>
  );
}
