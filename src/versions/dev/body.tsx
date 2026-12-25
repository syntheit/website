"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { VERSIONS, isVersion } from "./versions";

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
[data-version-bar] > span { display: none; opacity: 0.7; }
body:has([data-version-fallback]) [data-version-bar] > span { display: inline; }
`;

/**
 * Stands in for <body> in dev and adds the version bar, which floats inside the
 * navbar's top padding so it moves nothing on the page.
 */
export function DevBody({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const v = params.get("v");
  const version = isVersion(v) ? v : "now";

  const option = (label: string, next: string) => {
    const query = new URLSearchParams(params);
    query.set("v", next);
    return (
      <Link
        key={label}
        href={`${pathname}?${query}`}
        replace
        scroll={false}
        aria-current={next === version || undefined}
      >
        {label}
      </Link>
    );
  };

  return (
    <body>
      <style>{css}</style>
      <nav aria-label="Design versions" data-version-bar>
        {option("Now", "now")}
        {VERSIONS.map((name) => option(name, name))}
        {version !== "now" && <span>not built</span>}
      </nav>
      {children}
    </body>
  );
}
