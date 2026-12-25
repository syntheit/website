import Link from "next/link";
import { Turn } from "@/components/stripes";
import { SmartLink } from "@/components/ui/smart-link";
import { footer, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Phone } from "./drawings";

/** The shared footer, with the phone the site runs on beside its line. */
export function Footer({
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
    <div className="text-muted-foreground relative pr-3 text-[0.875rem]">
      <div className="text-foreground font-serif text-xl font-extrabold">
        {site.name}
      </div>
      <div className="mt-1.5">{site.place}</div>
      <Link
        href={footer.hosting.href}
        className="hover:text-rust mt-2 flex w-fit items-center gap-3.5 py-2 transition-colors"
      >
        <Phone className="h-[60px] w-7 shrink-0" />
        {footer.hosting.label}
      </Link>
      <div className="mt-3 flex max-w-44 flex-wrap gap-x-4 *:min-w-20 sm:max-w-none sm:gap-x-6 sm:*:min-w-0">
        {footer.links.map((link) => (
          <SmartLink
            key={link.href}
            link={link}
            className="hover:text-rust py-3 transition-colors sm:pointer-fine:py-1.5"
          />
        ))}
      </div>
    </div>
  );
}
