import Image from "next/image";
import Link from "next/link";
import { Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { button, prose } from "@/components/ui/text-styles";
import { home, homeMeta } from "@/content/home";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";

export const metadata = pageMetadata(homeMeta);

const AFTER_RAIL_BEND = "calc(var(--rail) + var(--bend))";
const BEFORE_PORT_BEND = "calc(100% - var(--port) + var(--bend))";

/**
 * The snake: across under the hero, down the left of the list, back across to
 * the port. Below 1024px there's no room for the intro beside the line, so the
 * first crossing moves up to sit right under the name.
 */
function HomePage() {
  return (
    <Page>
      <div className="relative grid [--indent:calc(var(--rail)+var(--band)+20px)] md:[--indent:calc(var(--rail)+var(--band)+48px)] lg:[--indent:calc(var(--rail)+var(--band)+80px)]">
        <Turn
          corner="br"
          className="inset-y-0 row-start-1 row-end-2 lg:row-end-3"
          style={{ left: AFTER_RAIL_BEND }}
        />
        <Turn
          corner="tl"
          className="top-[calc(var(--band)*-1)] bottom-1/2 row-start-2 row-end-4 lg:row-start-3"
          style={{ left: "var(--rail)", right: BEFORE_PORT_BEND }}
        />
        <Turn
          corner="bl"
          className="top-[calc(50%-1px)] bottom-[calc(var(--band)*-1)] row-start-2 row-end-4 lg:row-start-3"
          style={{ left: "var(--rail)", right: BEFORE_PORT_BEND }}
        />

        <div className="row-start-1">
          <Navbar />
          <div className="pl-gutter relative flex flex-col items-start gap-5 pt-1 pr-(--clear) pb-[calc(var(--band)+2.25rem)] md:pt-10 md:pb-[calc(var(--band)+3rem)] lg:flex-row lg:items-center lg:gap-6 lg:pt-16 lg:pb-7">
            <Image
              src={home.photo.src}
              alt={home.photo.alt}
              width={88}
              height={88}
              className="size-[88px] shrink-0 rounded-full object-cover"
              preload
            />
            <h1 className="font-serif text-[min(calc((100vw-var(--gutter)-var(--clear)-14px)/3.2),6rem)] leading-[0.98] font-black tracking-tight lg:text-[5rem]">
              {home.title}
            </h1>
          </div>
        </div>

        <div className="md:pr-gutter lg:ml-gutter relative row-start-2 ml-(--indent) pt-9 pr-6 pb-10 md:pt-12 lg:max-w-[620px] lg:pt-0 lg:pb-[calc(var(--band)+5rem)]">
          <p className={prose}>{home.intro}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {home.links.map((link) => (
              <SmartLink key={link.href} link={link} className={button} />
            ))}
          </div>
        </div>

        <ul className="md:pr-gutter relative row-start-3 ml-(--indent) space-y-6 pt-2 pr-6 pb-14 md:pb-20 lg:space-y-5 lg:pt-24 lg:pb-24">
          {home.tiles.map((tile) => (
            <li key={tile.href}>
              <Link
                href={tile.href}
                className="group block items-baseline gap-10 lg:grid lg:grid-cols-[250px_1fr] xl:grid-cols-[320px_1fr]"
              >
                <h2 className="decoration-rust font-serif text-[2.125rem] leading-[1.15] font-extrabold tracking-tight decoration-2 underline-offset-[6px] group-hover:underline lg:text-[2.875rem]">
                  {tile.label}
                </h2>
                <p className="text-muted-foreground mt-1 text-[1rem] leading-[1.6] lg:mt-0 lg:text-[1.0625rem]">
                  {tile.text}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Footer from="left" left={AFTER_RAIL_BEND} />
    </Page>
  );
}

export default versioned("home", HomePage);
