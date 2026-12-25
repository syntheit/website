"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { thumbnailSrc } from "./morph";
import { PexelsImage } from "./pexels-image";
import { Popup, PopupClose } from "./popup";

const step =
  "flex size-12 cursor-pointer items-center justify-center border-[1.5px] border-current rounded-full transition-colors hover:bg-card hover:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-30";

/** The small version from the page, until the big one is there. */
const showSmall = (id: number) => (box: HTMLElement | null) => {
  const src = box && thumbnailSrc(id);
  if (src) box.style.backgroundImage = `url("${src}")`;
};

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
  /** Gets the photo it was on. */
  onClose: (index: number, byKeyboard: boolean) => void;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const index = useRef(0);
  /** On its way to a photo by itself, not by a finger. */
  const moving = useRef(false);
  const byKeyboard = useRef(false);
  const [current, setCurrent] = useState(0);
  const isOpen = start !== null;
  const close = () => onClose(index.current, byKeyboard.current);

  const show = (next: number, smooth = false) => {
    const element = strip.current;
    if (!element || next < 0 || next >= photos.length) return;
    index.current = next;
    setCurrent(next);
    moving.current =
      smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({
      left: next * element.clientWidth,
      behavior: moving.current ? "smooth" : "instant",
    });
  };

  useEffect(() => {
    if (start === null) return;
    show(start);
    byKeyboard.current = false;
    // Turning the phone changes the width of every slide.
    const onResize = () => show(index.current);
    const onKey = (e: KeyboardEvent) => {
      byKeyboard.current = true;
      if (e.key === "Escape") {
        // The browser would close it before the photo can move back.
        e.preventDefault();
        close();
        return;
      }
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!by) return;
      e.preventDefault();
      show(index.current + by, true);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on opening
  }, [start]);

  const onScroll = (element: HTMLElement) => {
    const at = element.scrollLeft / element.clientWidth;
    const next = Math.round(at);
    if (moving.current) {
      if (Math.abs(at - index.current) < 0.02) moving.current = false;
      return;
    }
    if (!isOpen || next === index.current) return;
    index.current = next;
    setCurrent(next);
  };
  const byHand = () => {
    moving.current = false;
  };

  const photo = photos[current];

  return (
    <Popup
      open={isOpen}
      onClose={close}
      label={content.title}
      className={cn(FIELDS.brown, "h-full")}
    >
      <div
        className="viewer"
        onPointerDown={() => {
          byKeyboard.current = false;
        }}
      >
        <div className="viewer-close">
          <PopupClose label={labels.close} onClose={close} />
        </div>

        <div
          ref={strip}
          tabIndex={-1}
          onScroll={(e) => onScroll(e.currentTarget)}
          onTouchStart={byHand}
          onWheel={byHand}
          className="viewer-strip"
        >
          {photos.map((item, i) => (
            <div key={item.id} inert={i !== current} className="viewer-slide">
              {isOpen && Math.abs(i - current) <= 1 && (
                <div
                  ref={showSmall(item.id)}
                  data-slide={item.id}
                  className="viewer-photo"
                  style={{ "--photo": item.width / item.height } as object}
                >
                  <PexelsImage
                    src={item.image_url}
                    alt={item.description.trim() || content.viewPhoto}
                    fill
                    loading="eager"
                    sizes={`min(100vw, ${Math.round((item.width / item.height) * 90)}vh)`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div aria-live="polite" className="viewer-text">
          {photo?.location && (
            <p className="text-[1.0625rem] leading-[1.35] font-semibold">
              {photo.location}
            </p>
          )}
          <p className="text-[0.9375rem] leading-[1.45] text-pretty">
            {photo?.description}
          </p>
        </div>

        {photo && (
          <a
            href={photo.pexels_url}
            target="_blank"
            rel="noopener noreferrer"
            className="viewer-link min-h-11 items-center text-[0.9375rem] font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {content.viewPhoto}
          </a>
        )}

        <button
          type="button"
          aria-label={labels.previous}
          aria-disabled={current === 0}
          onClick={() => show(index.current - 1, true)}
          className={cn(step, "viewer-previous")}
        >
          <ChevronLeft aria-hidden className="size-6" />
        </button>
        <button
          type="button"
          aria-label={labels.next}
          aria-disabled={current === photos.length - 1}
          onClick={() => show(index.current + 1, true)}
          className={cn(step, "viewer-next")}
        >
          <ChevronRight aria-hidden className="size-6" />
        </button>
      </div>
    </Popup>
  );
}
