"use client";

import { useEffect, useRef, useState } from "react";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";
import { CloseIcon, Panel } from "./panel";
import { PexelsImage } from "./pexels-image";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 22 22" className="size-[22px]">
      <path
        d={back ? "M14 3L6 11L14 19" : "M8 3L16 11L8 19"}
        stroke="currentColor"
        strokeWidth={3}
        fill="none"
      />
    </svg>
  );
}

const arrowButton =
  "flex size-11 cursor-pointer items-center justify-center disabled:cursor-default disabled:opacity-30";

function Slides({
  photos,
  start,
  onClose,
}: {
  photos: Photo[];
  start: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const track = useRef<HTMLUListElement>(null);
  const grab = useRef<{ x: number; at: number } | null>(null);
  const photo = photos[index];

  const step = (by: number) =>
    setIndex((i) => Math.min(Math.max(i + by, 0), photos.length - 1));

  // On the window, because focus starts on the dialog around all of this.
  useEffect(() => {
    const onKey = ({ key }: KeyboardEvent) => {
      if (key === "ArrowLeft") step(-1);
      if (key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /** Moves the row with the finger. Null lets it settle on a photo. */
  const drag = (x: number | null) => {
    const list = track.current;
    if (!list) return;
    list.style.setProperty("--drag", `${x ?? 0}px`);
    list.style.transitionDuration = x === null ? "" : "0ms";
  };

  return (
    <div className="flex h-full flex-col">
      <div className="px-gutter max-w-shell short:py-0! mx-auto flex w-full shrink-0 justify-end py-3 md:py-4">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="-mr-3 flex size-11 cursor-pointer items-center justify-center"
        >
          <CloseIcon />
        </button>
      </div>
      <div
        className="min-h-0 grow touch-pan-y touch-pinch-zoom overflow-hidden select-none"
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" || !event.isPrimary) return;
          grab.current = { x: event.clientX, at: event.timeStamp };
        }}
        onPointerMove={(event) => {
          if (!grab.current || !event.isPrimary) return;
          const x = event.clientX - grab.current.x;
          const atEnd = x > 0 ? index === 0 : index === photos.length - 1;
          drag(atEnd ? x / 4 : x);
        }}
        onPointerUp={(event) => {
          if (!grab.current || !event.isPrimary) return;
          const x = event.clientX - grab.current.x;
          const quick = event.timeStamp - grab.current.at < 300;
          grab.current = null;
          drag(null);
          if (Math.abs(x) > (quick ? 30 : 90)) step(x < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          grab.current = null;
          drag(null);
        }}
      >
        <ul
          ref={track}
          style={{
            transform: `translateX(calc(${index * -100}% + var(--drag, 0px)))`,
          }}
          className="flex h-full transition-transform duration-200 ease-out motion-reduce:transition-none"
        >
          {photos.map((item, i) => (
            <li
              key={item.id}
              aria-hidden={i !== index}
              className="flex w-full shrink-0 items-center justify-center md:px-16"
            >
              {/* The next one each way, so it's there when it slides in. */}
              {Math.abs(i - index) <= 1 && (
                <PexelsImage
                  photo={item}
                  sizes={`min(100vw, calc(80vh * ${(item.width / item.height).toFixed(3)}))`}
                  className="h-auto max-h-full w-auto max-w-full bg-transparent object-contain"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
      {photo && (
        <div className="px-gutter max-w-shell short:py-1! short:min-h-0 mx-auto flex min-h-[104px] w-full shrink-0 items-center justify-between gap-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
          <div className="min-w-0 text-[1rem] leading-[1.45]">
            <p aria-live="polite" className="text-pretty">
              {photo.location ?? photo.description}
            </p>
            <a
              href={photo.pexels_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-[0.9375rem] underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {content.viewPhoto}
            </a>
          </div>
          <div className="-mr-3 flex shrink-0">
            <button
              type="button"
              aria-label="Previous"
              disabled={index === 0}
              onClick={() => step(-1)}
              className={arrowButton}
            >
              <Arrow back />
            </button>
            <button
              type="button"
              aria-label="Next"
              disabled={index === photos.length - 1}
              onClick={() => step(1)}
              className={arrowButton}
            >
              <Arrow />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** One photo at a time, whole. Swipe, or use the arrow keys. */
export function PhotoViewer({
  photos,
  start,
  onClose,
}: {
  photos: Photo[];
  /** Which one to open on, or null when it's closed. */
  start: number | null;
  onClose: () => void;
}) {
  return (
    <Panel
      size="screen"
      label={content.title}
      isOpen={start !== null}
      onClose={onClose}
      className="bg-stripe-brown text-card"
    >
      {start !== null && (
        <Slides key={start} photos={photos} start={start} onClose={onClose} />
      )}
    </Panel>
  );
}
