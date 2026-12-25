import "./routes.css";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { STRIPES } from "@/components/stripes";
import { Shell } from "@/components/ui/shell";
import { home, type Tile } from "@/content/home";
import { Header } from "./header";
import { stopAt } from "./lines";
import { SiteFooter, SmartLink, pillLink } from "./page";
import { Track } from "./track";

/** In the band, lines are thinner than they are on their own pages. */
const TRUNK = {
  "--single": "var(--trunk-stroke)",
  "--edge": "var(--trunk-edge)",
} as CSSProperties;

/** Right edge of a lane, from the right of the shell. Brown is leftmost. */
const laneInset = (lane: number) =>
  `calc(var(--trunk) + ${STRIPES.length - 1 - lane} * var(--trunk-pitch))`;

const laneOf = (tile: Tile) =>
  STRIPES.findIndex((stripe) => stripe === stopAt(tile.href).line);

/** The lines from `first` on, running straight down. */
function Trunk({ first = 0 }: { first?: number }) {
  return STRIPES.map(
    (stripe, lane) =>
      lane >= first && (
        <Track
          key={stripe}
          line={stripe}
          shape="v"
          className="inset-y-0 w-[var(--t)]"
          style={{ right: laneInset(lane) }}
        />
      ),
  );
}

function Destination({ tile, next }: { tile: Tile; next?: Tile }) {
  const lane = laneOf(tile);
  return (
    <li className="group relative pt-7 pb-6 pl-6 md:pt-12 md:pb-9 md:pl-[var(--gutter)]">
      <Trunk first={next ? laneOf(next) : STRIPES.length} />
      <div className="flex font-serif text-[40px] leading-none font-black tracking-tight max-[359px]:text-[33px] md:text-[80px]">
        <h2>
          <Link
            href={tile.href}
            className="group-hover:text-rust transition-colors after:absolute after:inset-0"
          >
            {tile.label}
          </Link>
        </h2>
        <span
          className="relative ml-[0.22em] flex-1"
          style={{ marginRight: laneInset(lane) }}
        >
          <Track
            line={stopAt(tile.href).line}
            shape="br"
            className="-top-7 right-0 left-0 md:-top-12"
            style={{ bottom: "calc(0.4em - var(--t) / 2)" }}
          />
        </span>
      </div>
      <p className="text-muted-foreground mt-2 max-w-[17rem] pr-14 text-[16px] leading-[1.55] md:mt-3 md:max-w-xl md:pr-0 md:text-[19px]">
        {tile.text}
      </p>
    </li>
  );
}

export default function Home() {
  return (
    <main
      className="routes bg-background min-h-screen overflow-x-clip"
      style={TRUNK}
    >
      <Shell>
        <div className="relative pb-10 md:pb-16">
          <Trunk />
          <Header className="max-xl:pr-[calc(var(--trunk)+3*var(--trunk-pitch)+var(--trunk-stroke)+1.25rem)]" />
          <div className="pr-[calc(var(--trunk)+3*var(--trunk-pitch)+var(--trunk-stroke)+1.25rem)] pl-6 md:pl-[var(--gutter)]">
            <h1 className="pt-2 font-serif text-[min(18.5vw,84px)] leading-[0.92] font-black tracking-tight md:pt-10 md:text-[min(10.2vw,148px)] md:whitespace-nowrap">
              {home.title}
            </h1>
            <div className="mt-8 grid gap-7 md:mt-12 md:grid-cols-[9rem_minmax(0,38rem)] md:gap-9 xl:grid-cols-[13rem_minmax(0,38rem)] xl:gap-12">
              <Image
                src={home.photo.src}
                alt={home.photo.alt}
                width={416}
                height={416}
                sizes="208px"
                priority
                className="aspect-square w-32 object-cover md:w-full"
              />
              <div>
                <p className="text-foreground text-[17px] leading-[1.65] text-pretty md:text-[18px] xl:text-[20px]">
                  {home.intro}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {home.links.map((link) => (
                    <li key={link.href}>
                      <SmartLink link={link} className={pillLink} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <ul>
          {home.tiles.map((tile, i) => (
            <Destination key={tile.href} tile={tile} next={home.tiles[i + 1]} />
          ))}
        </ul>

        <SiteFooter className="pl-6 md:pl-[var(--gutter)]" />
      </Shell>
    </main>
  );
}
