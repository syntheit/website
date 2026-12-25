import Link from "next/link";
import { STRIPES } from "@/components/stripes";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { notFound } from "@/content/site";
import { LINK_STYLES, Page, PageTitle } from "./page";

const PITCH = 44;
const STROKE = 31;
const GAP = 13;
const INNER = 92;
const STRAIGHT = 190;

const radius = (lane: number) => INNER + (STRIPES.length - 1 - lane) * PITCH;
const WIDTH = 2 * radius(0) + STROKE;
const HEIGHT = WIDTH + STRAIGHT;

/** A band that runs across the page and goes once around, as the zero. */
function Zero() {
  const bottom = STRAIGHT / 2;
  return (
    <svg
      viewBox={`${-WIDTH / 2} ${-HEIGHT / 2} ${WIDTH} ${HEIGHT}`}
      fill="none"
      strokeWidth={STROKE}
      className="mx-[0.02em] h-[0.78em] overflow-visible"
    >
      {STRIPES.map((stripe, lane) => (
        <path
          key={stripe}
          d={`M-6000 ${bottom + radius(lane)}H6000`}
          stroke={`var(--stripe-${stripe})`}
        />
      ))}
      {["gap", "stripe"].map((layer) =>
        STRIPES.map((stripe, lane) => {
          const r = radius(lane);
          return (
            <rect
              key={layer + stripe}
              x={-r}
              y={-bottom - r}
              width={2 * r}
              height={2 * (bottom + r)}
              rx={r}
              strokeWidth={layer === "gap" ? STROKE + 2 * GAP : STROKE}
              stroke={
                layer === "gap"
                  ? "var(--background)"
                  : `var(--stripe-${stripe})`
              }
            />
          );
        }),
      )}
    </svg>
  );
}

export default function NotFound() {
  const [first, , last] = notFound.code;
  return (
    <Page>
      <Shell>
        <Navbar />
      </Shell>
      <div
        aria-hidden
        className="flex items-end justify-center pt-10 font-serif text-[min(50vw,560px)] leading-[0.7] font-black lg:pt-14"
      >
        <span className="soft-over relative z-10 [--over:0.035em]">
          {first}
        </span>
        <Zero />
        <span className="soft-over relative z-10 [--over:0.035em]">{last}</span>
      </div>
      <Shell className="px-gutter pt-16 pb-10 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div>
            <PageTitle className="text-[52px] tracking-[-0.025em] lg:text-[84px]">
              {notFound.title}
            </PageTitle>
            <p className="mt-6 text-[19px] leading-[1.6]">{notFound.text}</p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {notFound.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={LINK_STYLES.pill}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </Page>
  );
}
