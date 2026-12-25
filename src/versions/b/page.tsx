import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { Shell } from "@/components/ui/shell";
import type { TextLink } from "@/content/types";
import { footer, site } from "@/content/site";
import { cn } from "@/lib/utils";
import "./soft.css";

/** For layouts drawn around an item, so it fails loudly if that one is gone. */
export function item<T>(list: readonly T[], index: number): T {
  const found = list[index];
  if (found === undefined)
    throw new Error(`Nothing at ${index} in the content`);
  return found;
}

export function Page({
  className,
  children,
  ...props
}: ComponentProps<"main">) {
  return (
    <main
      className={cn(
        "soft bg-background min-h-screen overflow-x-clip",
        className,
      )}
      {...props}
    >
      {children}
      <Footer />
    </main>
  );
}

/** A full-width part of the page, with the stripes behind and content in front. */
export function Section({
  stripes,
  className,
  shellClassName,
  children,
  ...props
}: ComponentProps<"section"> & {
  stripes?: ReactNode;
  shellClassName?: string;
}) {
  return (
    <section className={cn("relative", className)} {...props}>
      {stripes}
      <Shell className={cn("px-gutter", shellClassName)}>{children}</Shell>
    </section>
  );
}

export function PageTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "soft-over font-serif font-black tracking-[-0.035em]",
        className,
        "leading-[0.86]",
      )}
      {...props}
    />
  );
}

export function Heading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-serif text-[34px] font-extrabold tracking-[-0.02em] text-balance lg:text-[48px]",
        className,
        "leading-[1.05]",
      )}
      {...props}
    />
  );
}

/** Cream paper in front of the stripes. */
export function Sheet({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-card relative rounded-[28px] px-6 py-9 sm:p-10 lg:p-14",
        className,
      )}
      {...props}
    />
  );
}

export function Paragraphs({
  text,
  lead,
  className,
}: {
  text: string[];
  /** Set the first one larger. */
  lead?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-muted-foreground space-y-5 text-[17px] leading-[1.7] text-pretty",
        className,
      )}
    >
      {text.map((paragraph, i) => (
        <p
          key={paragraph}
          className={cn(
            lead &&
              i === 0 &&
              "text-foreground font-serif text-[22px] leading-[1.45] xl:text-[26px]",
          )}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

const newTab = (href: string) =>
  href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" };

export const LINK_STYLES = {
  pill: "border-foreground hover:bg-foreground hover:text-card inline-flex min-h-11 items-center rounded-full border-[1.5px] px-6 text-[15px] font-medium transition-colors",
  text: "decoration-rust hover:text-rust inline-flex min-h-11 items-center text-[16px] font-medium underline decoration-[1.5px] underline-offset-[5px] transition-colors",
};

export function TextLinkTo({
  link,
  look = "text",
}: {
  link: TextLink;
  look?: keyof typeof LINK_STYLES;
}) {
  return (
    <a href={link.href} {...newTab(link.href)} className={LINK_STYLES[look]}>
      {link.label}
    </a>
  );
}

export function LinkRow({
  links,
  look = "text",
  className,
}: {
  links: TextLink[];
  look?: keyof typeof LINK_STYLES;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "flex flex-wrap",
        look === "pill" ? "gap-3" : "gap-x-7 gap-y-1",
        className,
      )}
    >
      {links.map((link) => (
        <li key={link.href}>
          <TextLinkTo link={link} look={look} />
        </li>
      ))}
    </ul>
  );
}

function Footer() {
  return (
    <footer className="max-w-shell px-gutter relative mx-auto flex w-full flex-wrap items-end justify-between gap-x-10 gap-y-6 pt-16 pb-10">
      <div className="text-muted-foreground text-[15px]">
        <p className="text-foreground font-serif text-[26px] font-extrabold tracking-tight">
          {site.name}
        </p>
        <p className="mt-1">{site.place}</p>
        <Link
          href={footer.hosting.href}
          className="hover:text-rust inline-flex min-h-11 items-center underline decoration-current/40 underline-offset-4 transition-colors sm:min-h-8"
        >
          {footer.hosting.label}
        </Link>
      </div>
      <LinkRow links={footer.links} className="sm:-mb-2" />
    </footer>
  );
}
