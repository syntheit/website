"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { PexelsImage } from "./pexels-image";
import { Popup, PopupClose } from "./popup";

/**
 * The photos side by side in a strip that snaps, so swiping is the browser's
 * own. Only the one on screen and its neighbours are loaded.
 */
export function Viewer({
  photos,
  start,
  onClose,
}: {
  photos: Photo[];
  /** The photo to open with, or null when closed. */
  start: number | null;
  onClose: () => void;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const index = useRef(0);
  const [current, setCurrent] = useState(0);
  const isOpen = start !== null;

  const show = (next: number) => {
    const element = strip.current;
    if (!element || next < 0 || next >= photos.length) return;
    index.current = next;
    setCurrent(next);
    element.scrollTo({ left: next * element.clientWidth, behavior: "instant" });
  };

  useEffect(() => {
    if (start === null) return;
    show(start);
    // Turning the phone changes the width of every slide.
    const onResize = () => show(index.current);
    const onKey = (e: KeyboardEvent) => {
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!by) return;
      e.preventDefault();
      show(index.current + by);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on opening
  }, [start]);

  const photo = photos[current];
  const step = "flex size-11 cursor-pointer items-center justify-center";

  return (
    <Popup
      open={isOpen}
      onClose={onClose}
      label={content.title}
      className={cn(FIELDS.brown, "h-full")}
    >
      <div className="flex h-full flex-col">
        <div className="px-gutter short:pt-3 flex shrink-0 items-start justify-between gap-6 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-3">
          <p
            aria-live="polite"
            className="min-h-[2.8em] text-[1rem] leading-[1.4]"
          >
            {photo?.location && (
              <span className="block font-medium">{photo.location}</span>
            )}
            {photo?.description}
          </p>
          <PopupClose label={labels.close} onClose={onClose} />
        </div>
        <div
          ref={strip}
          tabIndex={-1}
          onScroll={(e) => {
            const { scrollLeft, clientWidth } = e.currentTarget;
            const next = Math.round(scrollLeft / clientWidth);
            if (!isOpen || next === index.current) return;
            index.current = next;
            setCurrent(next);
          }}
          className="flex min-h-0 grow snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain"
        >
          {photos.map((item, i) => (
            <div
              key={item.id}
              inert={i !== current}
              className="relative w-full shrink-0 snap-center snap-always"
            >
              {isOpen && Math.abs(i - current) <= 1 && (
                <PexelsImage
                  src={item.image_url}
                  alt={item.description.trim() || content.viewPhoto}
                  fill
                  loading="eager"
                  sizes={`min(100vw, ${Math.round((item.width / item.height) * 85)}vh)`}
                  className="object-contain"
                />
              )}
            </div>
          ))}
        </div>
        <div className="px-gutter flex shrink-0 items-center justify-between gap-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
          {photo && (
            <a
              href={photo.pexels_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center text-[1rem] font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {content.viewPhoto}
            </a>
          )}
          <div className="-mr-2.5 flex gap-2">
            <button
              type="button"
              aria-label={labels.previous}
              aria-disabled={current === 0}
              onClick={() => show(index.current - 1)}
              className={cn(step, "aria-disabled:opacity-35")}
            >
              <ChevronLeft aria-hidden className="size-7" />
            </button>
            <button
              type="button"
              aria-label={labels.next}
              aria-disabled={current === photos.length - 1}
              onClick={() => show(index.current + 1)}
              className={cn(step, "aria-disabled:opacity-35")}
            >
              <ChevronRight aria-hidden className="size-7" />
            </button>
          </div>
        </div>
      </div>
    </Popup>
  );
}
