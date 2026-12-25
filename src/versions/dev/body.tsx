"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { SITE_INK, type Ink } from "@/components/stripes";
import { VERSIONS, isVersion } from "./versions";

const INKS: Ink[] = ["full", "faded"];

// Plain CSS, because Tailwind classes used here would end up in the production
// stylesheet.
const css = `
[data-version-bar] {
  position: fixed;
  top: 0;
  left: 50%;
  z-index: 100;
  display: flex;
  translate: -50%;
  overflow: hidden;
  border-radius: 0 0 6px 6px;
  background: var(--foreground);
  color: var(--card);
  font: 11px/24px var(--font-space-mono), monospace;
  white-space: nowrap;
}
[data-version-bar] > * { min-width: 24px; padding: 0 6px; text-align: center; }
[data-version-bar] > a:hover { text-decoration: underline; }
[data-version-bar] > [aria-current] { background: var(--card); color: var(--foreground); }
[data-version-bar] > a[data-first-ink] { margin-left: 8px; }
[data-version-bar] > span { display: none; opacity: 0.7; }
body:has([data-version-fallback]) [data-version-bar] > span { display: inline; }
`;

/**
 * Stands in for <body> in dev: the version bar plus the ink switch. The bar
 * floats inside the navbar's top padding so it moves nothing on the page.
 */
export function DevBody({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const v = params.get("v");
  const version = isVersion(v) ? v : "now";
  const ink = INKS.find((i) => i === params.get("ink")) ?? SITE_INK;

  const option = (label: string, next: { v?: string; ink?: Ink }, on: boolean) => {
    const query = new URLSearchParams(params);
    query.set("v", next.v ?? version);
    query.set("ink", next.ink ?? ink);
    return (
      <Link
        key={label}
        href={`${pathname}?${query}`}
        replace
        scroll={false}
        aria-current={on || undefined}
        data-first-ink={next.ink === INKS[0] || undefined}
      >
        {label}
      </Link>
    );
  };

  return (
    <body className="font-dm-sans" data-ink={ink}>
      <style>{css}</style>
      <nav aria-label="Design versions" data-version-bar>
        {option("Now", { v: "now" }, version === "now")}
        {VERSIONS.map((name) =>
          option(name.toUpperCase(), { v: name }, version === name),
        )}
        {INKS.map((name) => option(name, { ink: name }, ink === name))}
        {version !== "now" && <span>not built</span>}
      </nav>
      {children}
    </body>
  );
}
