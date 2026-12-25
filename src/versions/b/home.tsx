import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { home } from "@/content/home";
import { languages } from "@/content/languages";
import { work } from "@/content/work";
import { getPhotos } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { LinkRow, Page, PageTitle, Section, Sheet, item } from "./page";
import { PlacesMap } from "./places-map";
import { Straight, Turn } from "./route";

/** A street in Buenos Aires in autumn. */
const TILE_PHOTO = 34993436;

const tile = (href: string) => {
  const found = home.tiles.find((t) => t.href === href);
  if (!found) throw new Error(`No tile for ${href}`);
  return found;
};
const tiles = {
  work: tile("/work"),
  languages: tile("/languages"),
  map: tile("/world"),
  photos: tile("/photography"),
  resources: tile("/resources"),
};

/** The title's link covers the whole tile, unless something sits above it. */
function TileTitle({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-serif text-[36px] font-extrabold tracking-[-0.02em]",
        className,
        "leading-[1.05]",
      )}
    >
      <Link
        href={href}
        className="decoration-rust decoration-[0.07em] underline-offset-[0.14em] group-hover:underline after:absolute after:inset-0 after:rounded-[inherit]"
      >
        {label}
      </Link>
    </h2>
  );
}

/** On phones the band runs down the right, next to anything that isn't a sheet. */
const besideLane = "max-lg:pr-[calc(var(--band)+2*var(--unit))]";
const tileText =
  "text-muted-foreground mt-3 text-[17px] leading-[1.6] text-pretty";

export default async function Home() {
  const photos = await getPhotos();
  const photo = photos.find((p) => p.id === TILE_PHOTO) ?? photos[0];
  const mistake = item(languages.mistakes, 0);

  return (
    <Page>
      <section className="relative lg:pb-[calc(var(--band)+7rem)]">
        <Turn
          from="var(--lane-port)"
          to="var(--lane-left)"
          at="calc(100% - var(--band) - 5rem)"
          going="left"
          className="max-lg:hidden"
        />
        <div className="relative">
          <Straight lane="var(--lane-port)" className="lg:hidden" />
          <Shell>
            <Navbar />
            <PageTitle className="px-gutter pt-3 text-[min(20.6vw,150px)] lg:pt-10 lg:pb-14 lg:text-[13.1vw] xl:text-[min(13.9vw,200px)]">
              {home.title.split(" ").map((word, i) => (
                <span key={word} className="max-lg:block">
                  {i > 0 && " "}
                  {word}
                </span>
              ))}
            </PageTitle>
          </Shell>
        </div>
        <Shell className="soft-nest lg:flex lg:flex-row-reverse lg:items-end lg:justify-between lg:gap-10 lg:pr-[calc(var(--port-inset)+var(--band)+var(--unit))] xl:gap-16">
          <div className="relative shrink-0 max-lg:pt-7 max-lg:pb-[calc(var(--band)+var(--unit))]">
            <Turn
              from="var(--lane-port)"
              to="left"
              at="calc(100% - var(--band))"
              className="lg:hidden"
            />
            <Image
              src={home.photo.src}
              alt={home.photo.alt}
              width={520}
              height={520}
              priority
              sizes="(max-width: 1023px) 60vw, 400px"
              className="ml-gutter relative aspect-square w-[calc(var(--port)-var(--band)-var(--unit)-var(--gutter))] shrink-0 rounded-[20px] rounded-br-[var(--nest)] object-cover lg:ml-0 lg:w-[clamp(280px,27vw,400px)]"
            />
          </div>
          <div className="px-gutter max-w-[640px] max-lg:pt-12 lg:pr-0">
            <p className="font-serif text-[21px] leading-[1.55] text-pretty xl:text-[23px]">
              {home.intro}
            </p>
            <LinkRow links={home.links} look="pill" className="mt-8" />
          </div>
        </Shell>
      </section>

      <Section
        className="max-lg:pt-20 lg:pb-[calc(var(--band)+9rem)]"
        stripes={
          <>
            <Turn
              from="left"
              to="var(--lane-right)"
              at="2.5rem"
              className="lg:hidden"
            />
            <Turn
              from="var(--lane-left)"
              to="var(--lane-right)"
              at="calc(100% - var(--band) - 5rem)"
              going="right"
              className="max-lg:hidden"
            />
          </>
        }
      >
        <div className="relative grid gap-6 max-lg:pt-[calc(var(--band)+2.5rem)] lg:grid-cols-12 lg:gap-10">
          <Sheet className="group relative flex flex-col justify-between lg:col-span-7">
            <div>
              <TileTitle
                {...tiles.work}
                className="text-[52px] lg:text-[80px]"
              />
              <p className={cn(tileText, "max-w-[420px] text-balance")}>
                {tiles.work.text}
              </p>
            </div>
            <ul className="relative z-10 mt-8 w-fit">
              {work.projects.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`${tiles.work.href}#${project.id}`}
                    className="decoration-rust hover:text-rust inline-flex min-h-11 items-center font-serif text-[21px] font-semibold decoration-2 underline-offset-[5px] hover:underline lg:min-h-14 lg:text-[38px] xl:min-h-[72px] xl:text-[54px]"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Sheet>
          {photo && (
            <div className="group relative lg:col-span-5">
              <Image
                src={photo.image_url}
                alt=""
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 1023px) 100vw, 540px"
                className="aspect-square w-full rounded-[28px] object-cover object-[50%_60%] sm:max-lg:aspect-video lg:aspect-[8/7]"
              />
              <div className={besideLane}>
                <TileTitle {...tiles.photos} className="mt-7" />
                <p className={tileText}>{tiles.photos.text}</p>
              </div>
            </div>
          )}
        </div>
      </Section>

      <Section
        className="max-lg:pt-14 lg:pb-[calc(var(--turn)+1rem)]"
        stripes={
          <>
            <Straight lane="var(--lane-right)" className="lg:hidden" />
            <Turn
              from="var(--lane-right)"
              to="right"
              at="calc(100% - var(--band) - 1rem)"
              className="max-lg:hidden"
            />
          </>
        }
      >
        <div className="relative grid gap-x-10 gap-y-14 lg:grid-cols-12 lg:grid-rows-[1fr_auto]">
          <div
            className={cn("group relative lg:col-span-4 lg:pt-14", besideLane)}
          >
            <TileTitle {...tiles.languages} className="lg:text-[48px]" />
            <p className={tileText}>{tiles.languages.text}</p>
            <p
              lang={mistake.speaking}
              className="mt-6 font-serif text-[27px] leading-[1.35] font-medium lg:mt-9 lg:text-[36px]"
            >
              <s className="decoration-rust decoration-[0.06em]">
                {mistake.said}
              </s>
              <br />
              {mistake.meant[0]}
            </p>
          </div>
          <Sheet className="group relative lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
            <TileTitle {...tiles.map} className="lg:text-[48px]" />
            <p className={tileText}>{tiles.map.text}</p>
            <PlacesMap className="fill-rust mt-8 w-full lg:mt-12" />
          </Sheet>
          <div className="relative max-lg:pt-[calc(var(--turn)+4rem)] lg:col-span-4 lg:row-start-2 lg:pb-14">
            <div className="-mx-gutter bg-background absolute inset-0 lg:hidden">
              <Turn from="var(--lane-right)" to="left" at="3rem" />
            </div>
            <div className="group relative">
              <TileTitle {...tiles.resources} />
              <p className={tileText}>{tiles.resources.text}</p>
            </div>
          </div>
        </div>
      </Section>
    </Page>
  );
}
