import type { Metadata } from "next";
import { site } from "@/content/site";
import type { PageMeta } from "@/content/types";

/**
 * Title, description, canonical URL and share preview for one page. Next
 * replaces `openGraph` and `twitter` whole when a page sets them, so
 * everything they need is here, the shared images included.
 */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const fullTitle = title === site.name ? title : `${title} - ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: site.name },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@syntheit",
      title: fullTitle,
      description,
      images: [
        { url: "/twitter-image", width: 1200, height: 600, alt: site.name },
      ],
    },
  };
}
