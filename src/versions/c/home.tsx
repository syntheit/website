import Link from "next/link";
import { Shell } from "@/components/ui/shell";
import { home } from "@/content/home";
import { Page, TextLinks, Title } from "./page";
import { Band, HALF_BAND, OFF, Wall } from "./stripes";

/** Down past the nav, then left under everything and off the screen. */
const TURN = [
  [-HALF_BAND, -OFF],
  [-HALF_BAND, -HALF_BAND],
  [-OFF, -HALF_BAND],
] as const;

export default function HomePage() {
  return (
    <Page name="home">
      <Shell>
        <div className="px-gutter relative pt-[2vw] pb-[calc(3.7*var(--p)+28px)] lg:pt-[3vw] lg:pb-[calc(3.7*var(--p)+64px)]">
          <Title className="max-lg:w-min">{home.title}</Title>
          <Wall className="top-full left-(--home-port)">
            <Band points={TURN} />
          </Wall>
        </div>
      </Shell>
      <Shell className="px-gutter pt-10">
        <p className="text-muted-foreground max-w-[640px] text-[18px] leading-[1.65] md:text-[21px]">
          {home.intro}
        </p>
        <TextLinks links={home.links} className="mt-5" />
      </Shell>
      <Shell className="px-gutter pt-24 pb-20 lg:pt-36 lg:pb-32">
        <ul className="space-y-9 lg:space-y-6">
          {home.tiles.map((tile) => (
            <li key={tile.href}>
              <Link
                href={tile.href}
                className="group grid items-baseline gap-x-12 gap-y-1 lg:grid-cols-[5fr_7fr]"
              >
                <h2 className="decoration-primary font-serif text-[clamp(44px,5.6vw,84px)] leading-[1.1] font-black tracking-[-0.03em] underline-offset-[0.12em] group-hover:underline">
                  {tile.label}
                </h2>
                <p className="text-muted-foreground max-w-[640px] text-[18px] leading-[1.6] md:text-[20px]">
                  {tile.text}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Shell>
    </Page>
  );
}
