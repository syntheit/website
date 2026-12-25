import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { RandomPhotoButton } from "@/components/ui/random-photo-button";
import { Shell } from "@/components/ui/shell";
import { photos as content, photosMeta } from "@/content/photos";
import { pageMetadata } from "@/lib/page-metadata";
import { getPhotos } from "@/lib/photos";
import { versioned } from "@/versions";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata(photosMeta);

// ISR — page rebuilds at most once an hour even when the Pexels collection
// changes. Run a fresh build to pick up changes sooner.
export const revalidate = 3600;

async function PhotographyPage() {
  const photos = await getPhotos();

  return (
    <main className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <Shell>
        {/* Page Header */}
        <div className="text-center pt-16 px-gutter pb-6">
          <h1 className="font-serif text-4xl sm:text-[52px] font-black leading-[1.1] mb-4">
            {content.title}
          </h1>
          <p className="text-base text-muted-foreground leading-[1.7] max-w-[520px] mx-auto">
            {content.intro}
          </p>
        </div>

        {/* Links Row */}
        <div className="flex flex-wrap justify-center items-center gap-3 px-gutter pt-6 pb-12">
          <Link
            href={content.profile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap px-5 py-2.5 border-[1.5px] border-foreground rounded-full text-foreground text-[13px] font-medium hover:bg-foreground hover:text-card transition-all duration-200"
          >
            {content.profile.label}
          </Link>
          <RandomPhotoButton photos={photos} />
        </div>

        {/* Photo Gallery */}
        <section className="px-gutter pb-12">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {photos.map((photo) => (
              <a
                key={photo.id}
                href={photo.pexels_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block break-inside-avoid mb-4 rounded-xl overflow-hidden relative group bg-card"
              >
                <Image
                  src={photo.image_url}
                  alt={photo.description?.trim() ? photo.description : photo.location ?? `Pexels photo ${photo.id}`}
                  width={photo.width}
                  height={photo.height}
                  className="w-full block h-auto"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Touch screens can't hover, so captions stay on there. */}
                <div
                  className={`absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[rgba(59,35,20,0.55)] to-transparent transition-opacity duration-[250ms] pointer-events-none pointer-fine:opacity-0 group-hover:opacity-100 ${
                    photo.location ? "" : "opacity-0"
                  }`}
                />
                <div
                  className={`absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 text-white font-medium [text-shadow:0_1px_3px_rgba(0,0,0,0.45)] transition-opacity duration-[250ms] pointer-fine:opacity-0 group-hover:opacity-100 ${
                    photo.location ? "" : "opacity-0"
                  }`}
                >
                  <span className="text-xs">
                    {photo.location ?? content.viewPhoto}
                  </span>
                  {photo.location && (
                    <span className="hidden pointer-fine:inline text-[11px] text-white/85 whitespace-nowrap">
                      {content.viewPhoto}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      </Shell>

      <Footer />
    </main>
  );
}

export default versioned("photography", PhotographyPage);
