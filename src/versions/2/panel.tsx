"use client";

import "./panel.css";
import type { ReactNode } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";

/** An X in the same stroke as the menu button. */
export function CloseIcon() {
  return (
    <svg aria-hidden viewBox="0 0 22 22" className="size-[20px]">
      <path d="M3 3L19 19M19 3L3 19" stroke="currentColor" strokeWidth={3} />
    </svg>
  );
}

/**
 * The one overlay: contact, the phone menu and the photo viewer all open in
 * it. Escape, the back button on phones and a tap outside close it, see
 * `useDialog`.
 */
export function Panel({
  isOpen,
  onClose,
  labelledBy,
  label,
  size,
  className,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  size: "card" | "screen";
  className?: string;
  children: ReactNode;
}) {
  const dialog = useDialog(isOpen, onClose);
  return (
    <dialog
      {...dialog}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn(
        "panel [&_:is(a,button):focus-visible]:outline-current!",
        size === "screen"
          ? "m-0 h-dvh max-h-none w-full max-w-none"
          : "short:max-h-[calc(100dvh-1rem)] m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[440px]",
        className,
      )}
    >
      {isOpen && children}
    </dialog>
  );
}
