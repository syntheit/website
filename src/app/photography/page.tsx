import Image from "next/image";
import type { CSSProperties } from "react";
import { justify } from "@/components/photography/justify";
import { Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Page } from "@/components/ui/page";
import { RandomPhotoButton } from "@/components/ui/random-photo-button";
import { SmartLink } from "@/components/ui/smart-link";
import { button, h1, prose, titleTop } from "@/components/ui/text-styles";
import { photos as content, photosMeta } from "@/content/photos";
import { pageMetadata } from "@/lib/page-metadata";
import { getPhotos } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { versioned } from "@/versions";

export const metadata = pageMetadata(photosMeta);

// ISR — page rebuilds at most once an hour even when the Pexels collection
// changes. Run a fresh build to pick up changes sooner.
export const revalidate = 3600;

async function PhotographyPage() {
  const photos = await getPhotos();
  const ratios = photos.map((photo) => photo.width / photo.height);
  const small = justify(ratios, 1.4, 1.6);
  const medium = justify(ratios, 2.2, 3);
  const large = justify(ratios, 3, 4);

  return (
    <Page>
      <div className="relative">
        <Turn corner="bl" className="top-0 h-[124px] md:h-[184px]" />
        <Navbar />
        <div className={cn(titleTop, "px-gutter relative pb-8 md:pb-12")}>
          <h1 className={h1}>{content.title}</h1>
          <p className={cn(prose, "mt-4 max-w-[60vw] sm:max-w-none")}>
            {content.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <SmartLink link={content.profile} className={button} />
            <RandomPhotoButton photos={photos} />
          </div>
        </div>
      </div>

      <ul className="md:px-gutter flex flex-wrap gap-x-(--gap) gap-y-6 [--gap:4px] md:gap-y-8 md:[--gap:16px]">
        {photos.map((photo, i) => {
          const caption = photo.location ?? photo.description;
          const s = small[i]!;
          const m = medium[i]!;
          const l = large[i]!;
          return (
            <li
              key={photo.id}
              className="w-[calc((100%-var(--sg)*var(--gap))*var(--s)-0.05px)] md:w-[calc((100%-var(--mg)*var(--gap))*var(--m)-0.05px)] lg:w-[calc((100%-var(--lg)*var(--gap))*var(--l)-0.05px)]"
              style={
                {
                  "--s": s.share,
                  "--sg": s.gaps,
                  "--m": m.share,
                  "--mg": m.gaps,
                  "--l": l.share,
                  "--lg": l.gaps,
                } as CSSProperties
              }
            >
              <a
                href={photo.pexels_url}
                target="_blank"
                rel="noopener noreferrer"
                title={content.viewPhoto}
                className="group block"
              >
                <Image
                  src={photo.image_url}
                  alt={photo.description.trim() || content.viewPhoto}
                  width={photo.width}
                  height={photo.height}
                  className="bg-card block h-auto w-full"
                  // Keeps its place if the photo doesn't load.
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  sizes={`(min-width: 1024px) ${Math.ceil(l.share * 90)}vw, (min-width: 768px) ${Math.ceil(m.share * 90)}vw, ${Math.ceil(s.share * 100)}vw`}
                  loading={i < 3 ? "eager" : "lazy"}
                />
                {caption && (
                  <span
                    className={cn(
                      "text-muted-foreground group-hover:text-rust mt-2 block pr-3 text-[0.875rem] leading-[1.4] text-pretty transition-colors md:px-0",
                      s.first ? "pl-gutter" : "pl-2",
                    )}
                  >
                    {caption}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="pt-16">
        <Footer from="right" />
      </div>
    </Page>
  );
}

export default versioned("photography", PhotographyPage);
