"use client";

import { ContactModal } from "@/components/ui/contact-modal";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, menu, nav, site } from "@/content/site";
import { leaveOverlay } from "@/hooks/use-back-to-close";
import { useDialog } from "@/hooks/use-dialog";
import {
  BookOpen,
  Briefcase,
  Camera,
  Globe,
  Languages,
  Menu,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "/about": User,
  "/work": Briefcase,
  "/languages": Languages,
  "/world": Globe,
  "/photography": Camera,
  "/resources": BookOpen,
};

interface NavbarProps {
  className?: string;
}

export function Navbar({ className = "" }: NavbarProps) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const menuDialog = useDialog(isMobileMenuOpen, closeMobileMenu);
  const followLink = () => {
    leaveOverlay();
    closeMobileMenu();
  };

  return (
    <>
      <nav
        className={`max-w-shell px-gutter relative z-30 mx-auto flex w-full items-center justify-between py-7 ${className}`}
      >
        {/* Logo — hidden on homepage where the hero heading serves this role */}
        <Link
          href="/"
          className={`text-foreground -my-1.5 py-1.5 font-serif text-[1.375rem] font-extrabold tracking-tight transition-opacity hover:opacity-80 ${
            pathname === "/" ? "invisible" : ""
          }`}
        >
          {site.name}
        </Link>

        {/* Center nav links - desktop (absolute to be truly centered) */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 list-none items-center gap-7 whitespace-nowrap lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`relative text-sm font-medium transition-colors after:absolute after:-inset-x-3 after:-inset-y-3.5 ${
                  isActive(item.href)
                    ? "text-rust"
                    : "text-muted-foreground hover:text-rust"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Contact button - desktop */}
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="bg-foreground text-card hover:bg-rust relative hidden cursor-pointer rounded-full px-[22px] py-2 text-[0.8125rem] font-semibold transition-colors after:absolute after:-inset-1 sm:block"
          >
            {contact.button}
          </button>

          {/* Mobile menu button */}
          <button
            className="text-foreground hover:text-rust -m-1 flex size-11 cursor-pointer items-center justify-center transition-colors lg:hidden"
            aria-label={menu.open}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <dialog
        {...menuDialog}
        aria-label="Menu"
        className="bg-background/95 text-foreground animate-in fade-in h-dvh max-h-none w-full max-w-none backdrop-blur-sm duration-200"
      >
        {isMobileMenuOpen && (
          <div className="flex min-h-full flex-col">
            {/* Mobile header */}
            <div className="border-foreground/10 flex items-center justify-between border-b p-4">
              <Link
                href="/"
                replace
                className="text-foreground py-1.5 font-serif text-2xl font-extrabold"
                onClick={followLink}
              >
                {site.name}
              </Link>
              <button
                className="text-foreground hover:text-rust -m-1 flex size-11 cursor-pointer items-center justify-center transition-colors"
                aria-label={menu.close}
                onClick={closeMobileMenu}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile nav items */}
            <div className="flex flex-1 flex-col space-y-2 p-4">
              {nav.map((item) => {
                const Icon = ICONS[item.href];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    replace
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium transition-colors ${
                      isActive(item.href)
                        ? "text-rust bg-primary/10"
                        : "text-foreground hover:text-rust hover:bg-foreground/5"
                    }`}
                    onClick={followLink}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile contact button */}
            <div className="border-foreground/10 border-t p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
              <button
                className="bg-foreground text-card hover:bg-rust w-full cursor-pointer rounded-full py-3 text-base font-semibold transition-colors"
                onClick={() => {
                  setIsContactModalOpen(true);
                  closeMobileMenu();
                }}
              >
                {contact.button}
              </button>
            </div>
          </div>
        )}
      </dialog>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </>
  );
}
