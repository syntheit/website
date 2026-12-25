"use client";

import Image, { type ImageLoaderProps } from "next/image";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

/**
 * Pexels resizes and compresses for us. Going through Next's optimizer would
 * make the phone this site runs on do that work for every photo.
 */
function pexels({ src, width }: ImageLoaderProps) {
  const url = new URL(src);
  url.search = `?auto=compress&cs=tinysrgb&w=${Math.min(width, 2400)}`;
  return url.href;
}

export function PexelsImage({
  photo,
  sizes,
  className,
  crop,
  eager = false,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  /** Classes for another shape than its own. */
  crop?: string;
  /** Only for what's on screen when the page opens. */
  eager?: boolean;
}) {
  return (
    <Image
      loader={pexels}
      src={photo.image_url}
      alt={photo.description.trim()}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      preload={eager}
      draggable={false}
      // Keeps its place if the photo doesn't load.
      style={
        crop ? undefined : { aspectRatio: `${photo.width} / ${photo.height}` }
      }
      className={cn("bg-track block", className, crop && "object-cover", crop)}
    />
  );
}
