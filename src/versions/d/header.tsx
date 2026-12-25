"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { ContactModal } from "@/components/ui/contact-modal";
import { contact, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { NAV_LEAD, NAV_RIGHT, stops } from "./lines";
import { Track } from "./track";

const contactButton =
  "bg-foreground text-card hover:bg-rust cursor-pointer rounded-full font-semibold transition-colors";
const iconButton =
  "text-foreground hover:text-rust flex size-11 cursor-pointer items-center justify-center transition-colors";

/**
 * Every nav item has its line hanging beside it. On the current page that line
 * is the thick one, which the page draws itself.
 */
export function Header({ className }: { className?: string }) {
  const [contactOpen, setContactOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div
        className={cn(
          "px-gutter relative z-30 flex h-[84px] items-center justify-between md:h-[92px]",
          className,
        )}
      >
        {pathname === "/" ? (
          <span />
        ) : (
          <Link
            href="/"
            className="text-foreground hover:text-rust relative -my-3 py-3 font-serif text-[21px] font-extrabold tracking-tight transition-colors max-md:-ml-2 md:text-[22px]"
          >
            {site.name}
          </Link>
        )}

        <nav
          className="absolute inset-y-0 hidden xl:block"
          style={{ right: NAV_RIGHT }}
        >
          <ul className="flex h-full">
            {stops.map((stop) => {
              const current = isCurrent(stop.href);
              return (
                <li
                  key={stop.href}
                  className="relative flex items-center"
                  style={{ width: stop.width, paddingLeft: NAV_LEAD }}
                >
                  {!current && (
                    <Track
                      line={stop.line}
                      shape="v"
                      inner="amber"
                      className="top-0 h-[54px]"
                      style={
                        {
                          left: stop.line === "all" ? -3 : 6,
                          width: 14,
                          "--single": "6px",
                          "--edge": "1.5px",
                          "--pitch": "4px",
                          "--stroke": "3px",
                        } as CSSProperties
                      }
                    />
                  )}
                  <Link
                    href={stop.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "hover:text-rust py-3 text-[15px] transition-colors",
                      current
                        ? "text-foreground font-bold"
                        : "text-muted-foreground font-medium",
                    )}
                  >
                    {stop.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className={cn(
              contactButton,
              "hidden h-9 px-[22px] text-[13px] sm:block",
            )}
          >
            {contact.button}
          </button>
          <button
            type="button"
            aria-label="Menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className={cn(iconButton, "-mr-3 xl:hidden")}
          >
            <Menu className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="bg-background text-foreground m-0 h-dvh max-h-none w-screen max-w-none overflow-x-hidden overflow-y-auto"
      >
        <div className="flex min-h-full flex-col">
          <div className="px-gutter flex h-[84px] shrink-0 items-center justify-end md:h-[92px]">
            <button
              type="button"
              aria-label="Close"
              onClick={() => menu.current?.close()}
              className={cn(iconButton, "-mr-3")}
            >
              <X className="size-6" />
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-evenly">
            {stops.map((stop) => {
              const current = isCurrent(stop.href);
              return (
                <li key={stop.href} className="flex items-center gap-4">
                  <span
                    data-line={stop.line}
                    className="relative h-[var(--t)] w-10 md:w-24"
                  >
                    <Track line={stop.line} shape="h" className="inset-0" />
                  </span>
                  <Link
                    href={stop.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => menu.current?.close()}
                    className="hover:text-rust py-1 font-serif text-[40px] leading-[1.15] font-black tracking-tight transition-colors md:text-[56px]"
                  >
                    {stop.label}
                  </Link>
                  {current && (
                    <span
                      data-line={stop.line}
                      className="relative h-[var(--t)] flex-1"
                    >
                      <Track line={stop.line} shape="h" className="inset-0" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="px-gutter py-8">
            <button
              type="button"
              onClick={() => {
                menu.current?.close();
                setContactOpen(true);
              }}
              className={cn(contactButton, "h-12 w-full text-base")}
            >
              {contact.button}
            </button>
          </div>
        </div>
      </dialog>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
