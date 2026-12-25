import Link from "next/link";
import { Shell } from "@/components/ui/shell";
import { notFound } from "@/content/site";
import { Heading, Page, Title } from "./page";
import { Band, OFF, Wall } from "./stripes";

/** The disc cut out of the band, in pitches. */
const DISC = 2.6;

export default function NotFoundPage() {
  return (
    <Page name="not-found" ground="orange">
      <div className="relative flex flex-1 flex-col">
        <Shell className="px-gutter relative z-10 pt-2 lg:pt-[3vw]">
          <Title>{notFound.code}</Title>
          <Heading className="mt-6">{notFound.title}</Heading>
          <p className="mt-4 text-[18px] leading-[1.6] text-balance md:text-[20px]">
            {notFound.text}
          </p>
          <ul className="mt-3 flex gap-8">
            {notFound.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-[18px] font-medium underline decoration-3 underline-offset-[6px] md:text-[20px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Shell>
        <div className="relative mt-10 h-[calc(6.4*var(--p))] lg:mt-0">
          <Wall className="top-1/2 left-[60%] lg:left-[calc(50%+18vw)]">
            <Band
              points={[
                [OFF, 0],
                [-OFF, 0],
              ]}
            />
            <circle r={DISC * 100} className="fill-background" />
            <g className="turned">
              <clipPath id="disc">
                <circle r={DISC * 100} />
              </clipPath>
              <g clipPath="url(#disc)">
                <Band
                  points={[
                    [4, 0],
                    [-4, 0],
                  ]}
                />
              </g>
            </g>
          </Wall>
        </div>
      </div>
    </Page>
  );
}
