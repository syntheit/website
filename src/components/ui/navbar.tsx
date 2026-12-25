"use client";

import { ContactModal } from "@/components/ui/contact-modal";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, nav, site } from "@/content/site";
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

  return (
    <>
      <nav
        className={`mx-auto w-full max-w-shell flex items-center justify-between px-gutter py-7 relative z-30 ${className}`}
      >
        {/* Logo — hidden on homepage where the hero heading serves this role */}
        <Link
          href="/"
          className={`font-serif text-[22px] font-extrabold text-foreground tracking-tight hover:opacity-80 transition-opacity ${
            pathname === "/" ? "invisible" : ""
          }`}
        >
          {site.name}
        </Link>

        {/* Center nav links - desktop (absolute to be truly centered) */}
        <ul className="hidden lg:flex items-center gap-7 list-none absolute left-1/2 -translate-x-1/2">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium transition-colors ${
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
            className="hidden sm:block px-[22px] py-2 bg-foreground text-card rounded-full text-[13px] font-semibold hover:bg-primary transition-colors cursor-pointer"
          >
            {contact.button}
          </button>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-foreground hover:text-rust transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="flex flex-col h-full">
            {/* Mobile header */}
            <div className="flex items-center justify-between p-4 border-b border-foreground/10">
              <Link
                href="/"
                className="font-serif text-2xl font-extrabold text-foreground"
                onClick={closeMobileMenu}
              >
                {site.name}
              </Link>
              <button
                className="p-2 text-foreground hover:text-rust transition-colors cursor-pointer"
                onClick={closeMobileMenu}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile nav items */}
            <div className="flex-1 flex flex-col p-4 space-y-2">
              {nav.map((item) => {
                const Icon = ICONS[item.href];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                      isActive(item.href)
                        ? "text-rust bg-primary/10"
                        : "text-foreground hover:text-rust hover:bg-foreground/5"
                    }`}
                    onClick={closeMobileMenu}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile contact button */}
            <div className="p-4 border-t border-foreground/10">
              <button
                className="w-full py-3 bg-foreground text-card rounded-full text-base font-semibold hover:bg-primary transition-colors cursor-pointer"
                onClick={() => {
                  setIsContactModalOpen(true);
                  closeMobileMenu();
                }}
              >
                {contact.button}
              </button>
            </div>
          </div>
        </div>
      )}

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </>
  );
}
