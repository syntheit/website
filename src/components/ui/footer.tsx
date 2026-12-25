import Link from "next/link";
import { footer, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-shell px-gutter pt-12 pb-10 flex flex-wrap justify-between items-end gap-x-10 gap-y-6">
      <div>
        <div className="font-serif text-lg font-extrabold text-foreground">
          {site.name}
        </div>
        <div className="text-[13px] text-muted-foreground mt-[6px]">
          {site.place}
        </div>
        <Link
          href={footer.hosting.href}
          className="inline-block text-[13px] text-muted-foreground hover:text-rust transition-colors mt-[6px]"
        >
          {footer.hosting.label}
        </Link>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {footer.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            {...(link.href.startsWith("http") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className="text-[13px] text-muted-foreground hover:text-rust transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
