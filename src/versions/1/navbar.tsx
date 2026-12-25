"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { contact, menu, nav, site } from "@/content/site";
import { leaveOverlay } from "@/hooks/use-back-to-close";
import { cn } from "@/lib/utils";
import { Contact } from "./contact";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { Popup, PopupClose } from "./popup";

/** Stops growing before it would reach the stripes. */
const NAME =
  "-my-1.5 py-1.5 font-serif text-[min(1.375rem,calc((100vw-var(--gutter)-var(--port-inset)-var(--band)-8px)/6.4))] font-extrabold tracking-tight";
/** Seven of these fill a phone screen, however tall it is. */
const PAGE_NAME =
  "font-serif text-[clamp(1.75rem,5.6svh,min(3rem,12vw))] leading-[1.1] font-black tracking-tight";

/** Its turn when the names arrive, see popup.css. */
const nth = (i: number) => ({ "--name": i }) as CSSProperties;

export function Navbar({ className }: { className?: string }) {
  const [open, setOpen] = useState<"menu" | "contact" | null>(null);
  const pathname = usePathname();
  const close = () => setOpen(null);
  const follow = () => {
    leaveOverlay();
    close();
  };
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav
        className={cn(
          "max-w-shell px-gutter relative z-30 mx-auto flex w-full items-center justify-between py-7",
          className,
        )}
      >
        {/* On the home page the title already says it. */}
        <Link
          href="/"
          data-title
          className={cn(
            NAME,
            "transition-opacity hover:opacity-80",
            pathname === "/" && "invisible",
          )}
        >
          {site.name}
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 whitespace-nowrap lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "hover:text-rust relative text-sm font-medium transition-colors after:absolute after:-inset-x-3 after:-inset-y-3.5",
                  isActive(item.href) ? "text-rust" : "text-muted-foreground",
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
            aria-label={menu.open}
            aria-haspopup="dialog"
            onClick={() => setOpen("menu")}
            className="hover:text-rust -m-1 flex size-11 cursor-pointer items-center justify-center transition-colors lg:hidden"
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </nav>

      <Popup
        open={open === "menu"}
        onClose={() => setOpen((now) => (now === "menu" ? null : now))}
        label={labels.menu}
        motion="menu"
        className="ml-auto flex min-h-full flex-col sm:mb-auto sm:min-h-0 sm:w-[420px] sm:overflow-hidden sm:rounded-bl-(--bend)"
      >
        <div
          className={cn(
            FIELDS.brown,
            "px-gutter grow pt-[calc(1.75rem+env(safe-area-inset-top,0px))] pb-6 sm:pb-10",
          )}
        >
          <div className="flex items-center justify-between">
            <Link href="/" data-title replace onClick={follow} className={NAME}>
              {site.name}
            </Link>
            <PopupClose label={menu.close} onClose={close} />
          </div>
          <nav className="mt-[min(5svh,40px)]">
            <ul className="landscape:max-md:grid landscape:max-md:grid-cols-2">
              {nav.map((item, i) => (
                <li key={item.href} data-name style={nth(i)}>
                  <Link
                    href={item.href}
                    data-title
                    replace
                    onClick={follow}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      PAGE_NAME,
                      "decoration-stripe-orange flex min-h-11 items-center py-[max(6px,1.1svh)] decoration-[3px] underline-offset-[7px] hover:underline",
                      isActive(item.href) && "underline",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <button
          type="button"
          data-title
          onClick={() => setOpen("contact")}
          className={cn(
            FIELDS.burnt,
            PAGE_NAME,
            "px-gutter cursor-pointer pt-[max(14px,3svh)] pb-[calc(max(14px,3svh)+env(safe-area-inset-bottom,0px))] text-left outline-offset-[-6px]! hover:underline sm:hidden",
          )}
        >
          <span data-name className="block" style={nth(nav.length)}>
            {contact.button}
          </span>
        </button>
      </Popup>

      <Contact
        open={open === "contact"}
        onClose={() => setOpen((now) => (now === "contact" ? null : now))}
      />
    </>
  );
}
