"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { button } from "@/components/ui/text-styles";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import "./gallery.css";
import { morph } from "./morph";
import { PexelsImage } from "./pexels-image";
import { cellSizes, cellStyle, type Spots } from "./photo-rows";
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
  const isOpen = useRef(false);
  const settle = useRef<number>(undefined);

  const open = useCallback(
    (index: number) => {
      const photo = photos[index];
      if (!photo || isOpen.current) return;
      isOpen.current = true;
      // On phones, closing steps back in history. That would scroll the page to
      // where it was, and not to the photo you ended on.
      window.clearTimeout(settle.current);
      window.history.scrollRestoration = "manual";
      morph(photo.id, "viewer", () => setStart(index));
    },
    [photos],
  );
  const close = useCallback(
    (index: number, byKeyboard: boolean) => {
      const photo = photos[index];
      if (!photo || !isOpen.current) return;
      isOpen.current = false;
      morph(photo.id, "page", () => setStart(null), !byKeyboard);
      settle.current = window.setTimeout(() => {
        window.history.scrollRestoration = "auto";
      }, 1000);
    },
    [photos],
  );

  const value = useMemo(() => ({ photos, open }), [photos, open]);
  return (
    <GalleryContext value={value}>
      {children}
      <Viewer photos={photos} start={start} onClose={close} />
    </GalleryContext>
  );
}

/** A die can go in front of the text. */
export function RandomPhoto() {
  const { photos, open } = useGallery();
  const last = useRef(-1);
  const pick = () => {
    const others = photos.map((_, i) => i).filter((i) => i !== last.current);
    last.current = others[Math.floor(Math.random() * others.length)] ?? 0;
    open(last.current);
  };
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      disabled={photos.length === 0}
      onClick={pick}
      className={cn(
        button,
        "bg-foreground text-card hover:bg-rust hover:border-rust cursor-pointer gap-2",
      )}
    >
      {content.random}
    </button>
  );
}

/** One photo in a row, always whole. */
export function Frame({
  photo,
  spots,
  caption,
  first = false,
}: {
  photo: Photo;
  spots: Spots;
  caption?: string;
  /** Loads right away. For what's on the first screen. */
  first?: boolean;
}) {
  const { photos, open } = useGallery();
  return (
    <figure className="photo-cell" style={cellStyle(spots)}>
      <button
        type="button"
        data-photo={photo.id}
        aria-haspopup="dialog"
        onClick={() => open(photos.findIndex((p) => p.id === photo.id))}
        className="bg-track block w-full cursor-pointer"
      >
        {/* Keeps its place if the photo never arrives. */}
        <PexelsImage
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          src={photo.image_url}
          alt={photo.description.trim() || content.viewPhoto}
          width={photo.width}
          height={photo.height}
          sizes={cellSizes(spots)}
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : undefined}
          className="block h-auto w-full"
        />
      </button>
      {caption && (
        <figcaption className="mt-2 text-[0.875rem] leading-[1.4] text-pretty">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
