import Link from "next/link";
import { STRIPES } from "@/components/stripes";
import { FooterText } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { button } from "@/components/ui/text-styles";
import { notFound } from "@/content/site";
import { versionedSlot } from "@/versions";

/** The line closed on itself, drawn in the units of the 4s beside it. */
function Loop() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 254 326"
      className="-ml-[0.022em] h-[0.735em] shrink-0 fill-none"
      strokeWidth={14}
    >
      {STRIPES.map((stripe, lane) => {
        const inset = 7 + lane * 20;
        return (
          <rect
            key={stripe}
            x={inset}
            y={inset}
            width={254 - 2 * inset}
            height={326 - 2 * inset}
            rx={127 - inset}
            pathLength={1}
            className="animate-[loop_1.4s_ease-in-out] motion-reduce:animate-none"
            style={{ stroke: `var(--stripe-${stripe})` }}
          />
        );
      })}
    </svg>
  );
}

/**
 * The one page the line doesn't run through: here it has closed into the 0 and
 * goes nowhere.
 */
function NotFoundPage() {
  const [first, , last] = notFound.code;
  return (
    <main className="bg-background min-h-svh overflow-x-clip">
      <style>{`@keyframes loop { from { stroke-dasharray: 0 1 } to { stroke-dasharray: 1 0 } }`}</style>
      <Shell className="flex min-h-svh flex-col">
        <Navbar />
        <div className="px-gutter grow pt-10 pb-10 md:pt-14">
          <h1>
            <span className="sr-only">{notFound.code}</span>
            <span
              aria-hidden
              className="flex items-baseline gap-[0.03em] font-serif text-[min(calc((100vw-2*var(--gutter))/1.83),calc(1288px/1.83),80svh)] leading-[0.75] font-black"
            >
              {first}
              <Loop />
              {last}
            </span>
          </h1>
          <h2 className="mt-12 font-serif text-[2rem] leading-[1.1] font-extrabold tracking-tight md:text-[2.5rem]">
            {notFound.title}
          </h2>
          <p className="text-muted-foreground mt-3 text-[1.0625rem] leading-[1.7]">
            {notFound.text}
          </p>
          <div className="mt-6 flex gap-2.5">
            {notFound.links.map((link) => (
              <Link key={link.href} href={link.href} className={button}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <footer className="px-gutter pt-10 pb-12">
          <FooterText />
        </footer>
      </Shell>
    </main>
  );
}

export default versionedSlot("notFound", NotFoundPage);
