import "./routes.css";

import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Shell } from "@/components/ui/shell";
import { footer, site } from "@/content/site";
import type { TextLink } from "@/content/types";
import { cn } from "@/lib/utils";
import { Header } from "./header";
import { stemInset, stopAfter, stopAt } from "./lines";
import { Track } from "./track";

/** The page frame. `href` picks the line the page is on. */
export function RoutePage({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <main
      data-line={stopAt(href).line}
      className="routes bg-background min-h-screen overflow-x-clip"
      style={{ "--stem-xl": `${stemInset(href)}px` } as CSSProperties}
    >
      <Shell>{children}</Shell>
    </main>
  );
}

/**
 * The line comes down beside its nav item, or beside the menu button on small
 * screens, turns under the title and goes on as the spine of the page.
 */
export function Masthead({ href, title }: { href: string; title: string }) {
  return (
    <header className="relative">
      <Track
        line={stopAt(href).line}
        shape="br"
        className="track-arrive inset-y-0 right-[var(--stem)] left-[calc(var(--spine)+var(--turn))]"
      />
      <Header />
      <h1 className="pt-5 pb-[calc(var(--t)+1.75rem)] pl-6 font-serif text-[length:var(--title)] leading-none font-black tracking-tight md:pt-12 md:pb-[calc(var(--t)+2.75rem)] md:pl-[calc(var(--gutter)-0.015em)]">
        {title}
      </h1>
    </header>
  );
}

/** The spine down the left of a section. */
export function Spine({
  href,
  from,
  className,
}: {
  href: string;
  /** Set when the line turns in from a run just above the section. */
  from?: "above";
  className?: string;
}) {
  const { line } = stopAt(href);
  return (
    <Track
      line={line}
      shape={from ? "tl" : "v"}
      inner="amber"
      className={cn(
        "bottom-0 left-[var(--spine)] w-[calc(var(--turn)+1px)]",
        from ? "top-[calc(-1*var(--t))]" : "top-0",
        className,
      )}
    />
  );
}

/**
 * The end of a page: its line runs up to the name of the next page, and that
 * page's line leaves from the other side of the name.
 */
export function NextStop({
  href,
  from = "left",
}: {
  href: string;
  /** Where this page's line is on wide screens. Elsewhere it's on the left. */
  from?: "left" | "stem" | "right";
}) {
  const { line } = stopAt(href);
  const next = stopAfter(href);
  // Lines meet the name halfway up its lowercase letters.
  const level = { bottom: "calc(0.4em - var(--t) / 2)" };
  return (
    <div
      className={cn(
        "relative flex pt-24 pl-[calc(var(--spine)+var(--turn)+var(--run)+0.22em)] font-serif text-[44px] leading-none font-black tracking-tight md:pt-36 md:text-[96px]",
        from === "stem" && "xl:pl-[calc(100%-var(--stem)+7rem)]",
        from === "right" && "xl:pl-[var(--text)]",
      )}
    >
      <Track
        line={line}
        shape="bl"
        inner="amber"
        className={cn(
          "top-0 left-[var(--spine)] w-[calc(var(--turn)+var(--run))]",
          from === "stem" &&
            "xl:left-[calc(100%-var(--stem)-var(--t))] xl:w-[calc(7rem+var(--t)-0.22em)]",
          from === "right" && "xl:hidden",
        )}
        style={level}
      />
      {from === "right" && (
        <span className="absolute inset-y-0 right-[calc(100%-var(--text)+0.22em)] left-[calc(50%-50vw)] hidden xl:block">
          <Track
            line={next.line}
            shape="h"
            inner="amber"
            className="inset-x-0 h-[var(--t)]"
            style={level}
          />
        </span>
      )}
      <Link href={next.href} className="hover:text-rust transition-colors">
        {next.label}
      </Link>
      <span className="relative ml-[0.22em] flex-1">
        <Track
          line={next.line}
          shape="h"
          className={cn(
            "left-0 h-[var(--t)] w-screen",
            from === "right" && "xl:hidden",
          )}
          style={level}
        />
        {from === "right" && (
          <Track
            line={line}
            shape="br"
            className="-top-36 right-[var(--gutter)] left-0 hidden xl:block"
            style={level}
          />
        )}
      </span>
    </div>
  );
}

export function SiteFooter({ className }: { className?: string }) {
  const link =
    "text-muted-foreground hover:text-rust inline-block py-3 text-[15px] transition-colors md:py-1";
  return (
    <footer
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pt-16 pr-6 pb-10 pl-[var(--text)] md:pt-24 md:pr-[var(--gutter)]",
        className,
      )}
    >
      <div>
        <div className="font-serif text-xl font-extrabold">{site.name}</div>
        <div className="text-muted-foreground mt-1 text-[15px]">
          {site.place}
        </div>
        <Link href={footer.hosting.href} className={link}>
          {footer.hosting.label}
        </Link>
      </div>
      <ul className="flex flex-wrap gap-x-6">
        {footer.links.map((item) => (
          <li key={item.href}>
            <SmartLink link={item} className={link} />
          </li>
        ))}
      </ul>
    </footer>
  );
}

/** Opens other sites in a new tab, and leaves mail to the mail app. */
export function SmartLink({
  link,
  ...props
}: { link: TextLink } & Omit<ComponentProps<"a">, "href">) {
  return (
    <a
      href={link.href}
      {...(link.href.startsWith("http") && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      {...props}
    >
      {link.label}
    </a>
  );
}

export const textLink =
  "text-rust hover:text-foreground inline-block py-2.5 text-[16px] font-medium underline underline-offset-4 transition-colors md:py-1";
export const pillLink =
  "border-foreground text-foreground hover:bg-foreground hover:text-card flex h-11 items-center rounded-full border-[1.5px] px-5 text-[14px] font-medium transition-colors";
export const heading =
  "font-serif text-[32px] leading-[1.08] font-extrabold tracking-tight text-balance md:text-[44px]";
export const prose =
  "text-muted-foreground space-y-4 text-[17px] leading-[1.7] md:text-[18px]";
