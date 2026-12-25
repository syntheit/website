import type { ComponentProps } from "react";
import type { TextLink } from "@/content/types";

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
