import type { ReactNode } from "react";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import type { TextLink } from "@/content/types";
import { cn } from "@/lib/utils";
import "./c.css";

/** Frame shared by every page: nav, footer, and the crop at the screen edge. */
export function Page({
  name,
  ground,
  children,
}: {
  name: string;
  ground?: "orange";
  children: ReactNode;
}) {
  return (
    <main
      data-page={name}
      data-ground={ground}
      className="wall bg-background relative flex min-h-screen flex-col overflow-x-clip"
    >
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}

export function Title({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h1
      className={cn(
        "font-serif text-(length:--title) leading-[0.92] font-black tracking-[-0.035em]",
        className,
      )}
    >
      {children}
    </h1>
  );
}

export function Heading({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      className={cn(
        "font-serif text-[clamp(36px,4.6vw,68px)] leading-[1.02] font-black tracking-[-0.025em] text-balance",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Heading on the left edge, one column of text beside it. */
export function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-12 items-baseline gap-x-12 gap-y-7 lg:grid-cols-[5fr_7fr]"
    >
      <Heading>{title}</Heading>
      <div>{children}</div>
    </section>
  );
}

/** A big name on the left edge and a few plain lines about it. */
export function Entry({
  name,
  children,
}: {
  name: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="grid items-baseline gap-x-12 gap-y-2 lg:grid-cols-[5fr_7fr]">
      <h3 className="font-serif text-[clamp(30px,3.2vw,46px)] leading-[1.1] font-black tracking-[-0.02em]">
        {name}
      </h3>
      <div className="text-muted-foreground max-w-[640px] text-[18px] leading-[1.6] md:text-[20px]">
        {children}
      </div>
    </li>
  );
}

/** Body text at the size the whole version reads at. */
export function Prose({
  paragraphs,
  className,
}: {
  paragraphs: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-muted-foreground max-w-[640px] space-y-5 text-[18px] leading-[1.65] md:text-[20px]",
        className,
      )}
    >
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

const newTab = { target: "_blank", rel: "noopener noreferrer" };

export function TextLinks({
  links,
  className,
}: {
  links: TextLink[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-x-6", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            {...(link.href.startsWith("http") && newTab)}
            className="decoration-primary hover:decoration-foreground inline-flex min-h-11 items-center text-[18px] font-medium underline decoration-3 underline-offset-[6px] md:text-[20px]"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
