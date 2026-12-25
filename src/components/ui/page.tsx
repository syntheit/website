import type { ReactNode } from "react";
import { Shell } from "@/components/ui/shell";

/**
 * A page with the line through it. The stripes are one line through the whole
 * site: in beside Contact, out through the footer at the same x. Place its
 * pieces (`Turn`, `Straight`) anywhere inside; they find the port themselves.
 *
 * `--clear` is the room to leave on the right for the line, and `--rail` where
 * its left-hand side runs.
 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <main className="bg-background [&_:focus-visible]:outline-foreground min-h-screen overflow-x-clip [--clear:calc(var(--port-inset)+var(--band))] [--rail:16px] md:[--rail:var(--gutter)] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-solid!">
      <Shell className="flex min-h-screen flex-col">{children}</Shell>
    </main>
  );
}
