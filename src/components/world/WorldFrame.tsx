import type { ReactNode } from "react";
import { WorldSidebar } from "./WorldSidebar";

/**
 * Everything around the map pages. From 1024px it is one screen with the
 * countries down the left. Below that the page scrolls as usual, so the
 * browser's own bars can get out of the way, and the countries are behind a
 * button under the navbar.
 */
export function WorldFrame({
  navbar,
  children,
}: {
  navbar: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="bg-background short:[&>nav]:py-2 relative flex min-h-svh flex-col lg:h-dvh lg:min-h-0 lg:overflow-hidden max-lg:[&>nav]:py-4">
      {/* Full-height sidebar background so the color extends behind the nav */}
      <div className="bg-sidebar border-foreground/10 absolute inset-y-0 left-0 hidden w-[280px] border-r lg:block" />
      {navbar}
      <div className="flex flex-1 flex-col lg:relative lg:flex-row lg:overflow-hidden">
        <WorldSidebar />
        <div className="relative flex min-w-0 flex-1 flex-col lg:block lg:overflow-hidden">
          {children}
        </div>
      </div>
    </main>
  );
}
