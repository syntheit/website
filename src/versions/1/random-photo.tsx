"use client";

import Image from "next/image";
import { useState } from "react";
import { button } from "@/components/ui/text-styles";
import { photos as content } from "@/content/photos";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { Sheet, SheetClose } from "./sheet";

function another(photos: Photo[], last: Photo | null): Photo | null {
  const pool = photos.length > 1 ? photos.filter((p) => p !== last) : photos;
  return pool[Math.floor(Math.random() * pool.length)] ?? null;
}

export function RandomPhoto({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState(false);
  // Stays set while the sheet slides out.
  const [photo, setPhoto] = useState<Photo | null>(null);
  const next = () => setPhoto((last) => another(photos, last));
  const caption = photo?.location ?? photo?.description;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        disabled={photos.length === 0}
        onClick={() => {
          next();
          setOpen(true);
        }}
        className={cn(
          button,
          "bg-foreground text-card hover:bg-rust hover:border-rust cursor-pointer",
        )}
      >
        {content.random}
      </button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        label={content.random}
        className="sm:w-fit"
      >
        <div className={cn(FIELDS.brown, "flex grow flex-col")}>
          <div className="flex min-h-[72px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
            <p className="font-serif text-[20px] leading-tight font-bold">
              {caption}
            </p>
            <SheetClose label={labels.close} onClose={() => setOpen(false)} />
          </div>
          {photo && (
            <Image
              key={photo.id}
              loading="eager"
              src={photo.image_url}
              alt={photo.description.trim() || content.viewPhoto}
              width={photo.width}
              height={photo.height}
              className="h-auto max-h-[62svh] w-full object-contain sm:w-auto sm:max-w-[min(70vw,900px)]"
              sizes="(min-width: 640px) 70vw, 100vw"
            />
          )}
          <div className="flex flex-wrap items-center gap-x-7 px-5 py-4 sm:px-8 sm:pb-6">
            <button
              type="button"
              onClick={next}
              className="min-h-11 cursor-pointer text-[17px] font-medium underline underline-offset-4"
            >
              {content.another}
            </button>
            {photo && (
              <a
                href={photo.pexels_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center text-[17px] font-medium underline underline-offset-4"
              >
                {content.viewPhoto}
              </a>
            )}
          </div>
        </div>
      </Sheet>
    </>
  );
}
