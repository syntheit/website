"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentType } from "react";
import { contact, menu, nav, site } from "@/content/site";
import { leaveOverlay } from "@/hooks/use-back-to-close";
import { cn } from "@/lib/utils";
import { Contact } from "./contact";
import {
  Books,
  Camera,
  Film,
  FoldedMap,
  Mate,
  Phone,
  type DrawingProps,
} from "./drawings";
import { CloseIcon, Panel } from "./panel";

const DRAWINGS: Record<string, ComponentType<DrawingProps>> = {
  "/about": Mate,
  "/work": Phone,
  "/languages": Film,
  "/world": FoldedMap,
  "/photography": Camera,
  "/resources": Books,
};

const bar =
  "max-w-shell px-gutter relative mx-auto flex w-full items-center justify-between py-7";
/** Stops growing before it would reach the stripes. */
const wordmark =
  "text-foreground -my-1.5 py-1.5 font-serif text-[min(1.375rem,calc((100vw-var(--gutter)-var(--port-inset)-var(--band)-8px)/6.4))] font-extrabold tracking-tight";
const iconButton =
  "text-foreground hover:text-rust -m-1 flex size-11 cursor-pointer items-center justify-center transition-colors";

function MenuList({
  isActive,
  onNavigate,
  onContact,
}: {
  isActive: (href: string) => boolean;
  onNavigate: () => void;
  onContact: () => void;
}) {
  return (
    <nav className="px-gutter max-w-shell mx-auto w-full pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
      <ul className="short:sm:grid short:sm:grid-cols-2 gap-x-8 pt-3">
        {nav.map((item) => {
          const Drawing = DRAWINGS[item.href];
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                replace
                onClick={onNavigate}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group flex min-h-[72px] items-center gap-5"
              >
                <span className="flex h-[52px] w-[60px] shrink-0 items-center justify-center">
                  {Drawing && <Drawing className="size-full" />}
                </span>
                <span className="font-serif text-[1.75rem] leading-none font-bold tracking-tight decoration-2 underline-offset-[7px] group-hover:underline group-aria-[current]:underline">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={onContact}
        className="bg-foreground text-card hover:bg-rust mt-6 min-h-12 cursor-pointer rounded-full px-7 text-[0.9375rem] font-semibold transition-colors sm:hidden"
      >
        {contact.button}
      </button>
    </nav>
  );
}

/** The navbar, with contact and the phone menu. */
export function Navbar({ className }: { className?: string }) {
  const [open, setOpen] = useState<"menu" | "contact" | null>(null);
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(null);
  const follow = () => {
    leaveOverlay();
    close();
  };

  return (
    <>
      <nav className={cn(bar, "z-30", className)}>
        {/* Hidden on the home page, where the title already says it. */}
        <Link
          href="/"
          className={cn(
            wordmark,
            "transition-opacity hover:opacity-80",
            pathname === "/" && "invisible",
          )}
        >
          {site.name}
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 list-none items-center gap-7 whitespace-nowrap lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative text-sm font-medium transition-colors after:absolute after:-inset-x-3 after:-inset-y-3.5",
                  isActive(item.href)
                    ? "text-rust"
                    : "text-muted-foreground hover:text-rust",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen("contact")}
            className="bg-foreground text-card hover:bg-rust relative hidden cursor-pointer rounded-full px-[22px] py-2 text-[0.8125rem] font-semibold transition-colors after:absolute after:-inset-1 sm:block"
          >
            {contact.button}
          </button>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={menu.open}
            onClick={() => setOpen("menu")}
            className={cn(iconButton, "lg:hidden")}
          >
            <svg aria-hidden viewBox="0 0 22 22" className="size-[22px]">
              <path
                d="M0 6H22M0 11H22M0 16H22"
                stroke="currentColor"
                strokeWidth={3}
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* The menu comes first, so it has given focus back before contact opens. */}
      <Panel
        size="screen"
        label={menu.open.replace(/^\S+ /, "")}
        isOpen={open === "menu"}
        onClose={() => setOpen((now) => (now === "menu" ? null : now))}
        className="bg-background text-foreground"
      >
        <div className={bar}>
          <Link href="/" replace onClick={follow} className={wordmark}>
            {site.name}
          </Link>
          <button
            type="button"
            aria-label={menu.close}
            onClick={close}
            className={iconButton}
          >
            <CloseIcon />
          </button>
        </div>
        <MenuList
          isActive={isActive}
          onNavigate={follow}
          onContact={() => setOpen("contact")}
        />
      </Panel>
      <Contact
        isOpen={open === "contact"}
        onClose={() => setOpen((now) => (now === "contact" ? null : now))}
      />
    </>
  );
}
