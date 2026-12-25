"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

/** Pexels resizes and picks the format itself, so the old phone this site runs
 * on doesn't have to. */
const loader = ({ src, width }: ImageLoaderProps) =>
  `${src.split("?")[0]}?auto=compress&cs=tinysrgb&w=${width}`;

export function PexelsImage({ alt, ...props }: Omit<ImageProps, "loader">) {
  return <Image loader={loader} alt={alt} {...props} />;
}
