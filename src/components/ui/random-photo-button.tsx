"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";

interface Props {
  photos: Photo[];
}

function pickRandom(photos: Photo[], excludeId?: number): Photo | null {
  if (photos.length === 0) return null;
  if (photos.length === 1) return photos[0] ?? null;
  // Avoid immediately repeating the previously shown photo so "Another"
  // always changes something.
  const pool =
    excludeId !== undefined ? photos.filter((p) => p.id !== excludeId) : photos;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? null;
}

export function RandomPhotoButton({ photos }: Props) {
  const [current, setCurrent] = useState<Photo | null>(null);

  function open() {
    setCurrent(pickRandom(photos));
  }

  function reroll() {
    setCurrent((prev) => pickRandom(photos, prev?.id));
  }

  function close() {
    setCurrent(null);
  }

  const caption = current?.location ?? current?.description ?? "";

  return (
    <>
      <button
        onClick={open}
        disabled={photos.length === 0}
        className="bg-foreground border-foreground hover:bg-rust hover:border-rust min-h-11 cursor-pointer rounded-full border-[1.5px] px-5 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {content.random}
      </button>

      <Modal
        isOpen={current !== null}
        onClose={close}
        label={content.random}
        maxWidth="max-w-3xl"
        stripe
      >
        {current && (
          <div className="flex flex-col gap-4">
            <div className="bg-foreground/6 relative mx-auto w-fit max-w-full overflow-hidden rounded-xl">
              {/* All of it has to fit on the screen, so tall ones get narrower. */}
              <Image
                key={current.id}
                src={current.image_url}
                alt={
                  current.description?.trim()
                    ? current.description
                    : (current.location ?? `Pexels photo ${current.id}`)
                }
                width={current.width}
                height={current.height}
                className="short:max-h-[calc(90dvh-11rem)] mx-auto block h-auto max-h-[min(65dvh,calc(90dvh-16rem))] w-auto max-w-full"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0 flex-1">
                {caption && (
                  <p className="text-foreground font-serif text-[0.9375rem] leading-snug">
                    {caption}
                  </p>
                )}
                <a
                  href={current.pexels_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rust -mb-3 inline-block py-3.5 font-mono text-[0.75rem] hover:underline"
                >
                  {content.viewPhoto}
                </a>
              </div>
              <button
                onClick={reroll}
                className="bg-foreground border-foreground hover:bg-rust hover:border-rust min-h-11 shrink-0 cursor-pointer rounded-full border-[1.5px] px-4 py-2 text-[0.8125rem] font-medium text-white transition-colors"
              >
                {content.another}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
