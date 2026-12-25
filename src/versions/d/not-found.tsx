import "./routes.css";

import Link from "next/link";
import { Shell } from "@/components/ui/shell";
import { notFound } from "@/content/site";
import { Header } from "./header";
import { SiteFooter, pillLink } from "./page";
import { Track } from "./track";

/** All four lines run into the number and stop there. */
export default function NotFound() {
  return (
    <main
      data-line="all"
      className="routes bg-background min-h-screen overflow-x-clip"
    >
      <Shell>
        <div className="relative">
          <Header />
          <div className="relative flex pt-32 pl-6 font-serif text-[46vw] leading-none font-black tracking-tight md:pt-20 md:pl-[var(--gutter)] md:text-[min(27vw,330px)]">
            <h1>{notFound.code}</h1>
            {/* No room beside the number on a phone, so they stop on top of it. */}
            <Track
              line="all"
              shape="v"
              inner="amber"
              className="-top-24 right-[var(--stem)] h-[14rem] w-[var(--t)] md:hidden"
            />
            <span className="relative mr-[var(--stem)] ml-[0.1em] hidden flex-1 md:block">
              <Track
                line="all"
                shape="br"
                className="-top-[50vh] right-0 left-0"
                style={{ bottom: "calc(0.4em - var(--t) / 2)" }}
              />
            </span>
          </div>
        </div>
        <div className="pt-6 pr-6 pl-6 md:pl-[var(--gutter)]">
          <h2 className="font-serif text-[34px] leading-[1.08] font-extrabold tracking-tight md:text-[52px]">
            {notFound.title}
          </h2>
          <p className="text-muted-foreground mt-3 text-[17px] md:text-[20px]">
            {notFound.text}
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {notFound.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={pillLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <SiteFooter className="pl-6 md:pl-[var(--gutter)]" />
      </Shell>
    </main>
  );
}
