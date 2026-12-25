import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Bend, STRIPES } from "@/components/stripes";
import { Shell } from "@/components/ui/shell";
import { footer, site } from "@/content/site";
import type { TextLink } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Version A, "One line". The stripes are one line through the whole site: in
 * beside Contact, out through the footer at the same x. Every piece below is
 * placed inside the page's Shell.
 *
 * `--clear` is the room to leave on the right for the line, and `--rail` where
 * its left-hand side runs.
 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <main className="bg-background [&_:focus-visible]:outline-foreground [&_:focus-visible]:outline-solid! min-h-screen overflow-x-clip [--clear:calc(var(--port-inset)+var(--band))] [--rail:16px] md:[--rail:var(--gutter)] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4">
      <Shell className="flex min-h-screen flex-col">{children}</Shell>
    </main>
  );
}

const EDGE = "calc(50% - 50vw)";
const PORT = "calc(100% - var(--port))";

/**
 * A corner of the line at the port. The horizontal side runs off the screen
 * unless `style` stops it. Brown stays on the left of every vertical.
 */
export function Turn({
  corner,
  className,
  style,
}: {
  corner: "tl" | "tr" | "bl" | "br";
  className?: string;
  style?: CSSProperties;
}) {
  const right = corner === "tr" || corner === "br";
  return (
    <Bend
      corner={corner}
      inner={right ? "brown" : "amber"}
      className={cn("absolute", className)}
      style={{
        ...(right
          ? { left: EDGE, right: PORT }
          : { left: "calc(var(--port) - var(--band))", right: EDGE }),
        ...style,
      }}
    />
  );
}

/** The line running straight down at the port, as tall as its parent. */
export function Straight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-y-0", className)}
      style={{ left: "calc(var(--port) - var(--band))" }}
    >
      {STRIPES.map((stripe, lane) => (
        <span
          key={stripe}
          className="absolute inset-y-0 w-(--stroke)"
          style={{
            left: `calc(${lane} * var(--pitch))`,
            background: `var(--stripe-${stripe})`,
          }}
        />
      ))}
    </div>
  );
}

export function LineFooter({
  from,
  left,
  straightFromLg = false,
}: {
  /** The side the line comes back in from. */
  from: "left" | "right";
  /** Where the horizontal starts, if not at the edge of the screen. */
  left?: string;
  /** From 1024px up the line is already at the port above the footer. */
  straightFromLg?: boolean;
}) {
  return (
    <footer
      className={cn(
        "pl-gutter relative mt-auto pr-(--clear) pb-12",
        from === "left"
          ? "pt-[calc(var(--band)+2.5rem)] md:pt-[calc(var(--band)+4rem)]"
          : "pt-24 md:pt-32",
        straightFromLg && "lg:pt-24",
      )}
    >
      <Turn
        corner={from === "left" ? "tr" : "tl"}
        className={cn("inset-y-0", straightFromLg && "lg:hidden")}
        style={left ? { left } : undefined}
      />
      <FooterText />
    </footer>
  );
}

export function FooterText() {
  return (
    <div className="text-muted-foreground relative pr-3 text-[14px]">
      <div className="text-foreground font-serif text-xl font-extrabold">
        {site.name}
      </div>
      <div className="mt-1.5">{site.place}</div>
      <Link
        href={footer.hosting.href}
        className="hover:text-rust inline-block py-3 transition-colors sm:py-1.5"
      >
        {footer.hosting.label}
      </Link>
      <div className="mt-3 grid w-fit grid-cols-2 gap-x-8 sm:flex sm:gap-x-6">
        {footer.links.map((link) => (
          <SmartLink
            key={link.href}
            link={link}
            className="hover:text-rust py-3 transition-colors sm:py-1.5"
          />
        ))}
      </div>
    </div>
  );
}

/** A link that opens in a new tab when it leaves the site. */
export function SmartLink({
  link,
  ...props
}: { link: TextLink } & Omit<ComponentProps<"a">, "href" | "children">) {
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
