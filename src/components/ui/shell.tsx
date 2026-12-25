import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The one page container: 1400px, centred. It has no padding of its own, so
 * sections inside use `px-gutter`. Being `relative`, it also anchors anything
 * placed with `var(--port)`.
 */
export function Shell({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("relative mx-auto w-full max-w-shell", className)}
      {...props}
    />
  );
}
