"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Bend } from "@/components/stripes";
import { cn } from "@/lib/utils";
import "./fields.css";

/**
 * A field that slides in from the right with the line wrapped around it. On
 * phones it takes the whole screen; from 640px it covers the corner by Contact
 * and the page stays visible beside it.
 *
 * It's a native modal dialog, so the browser handles the focus trap, Escape,
 * the inert page behind and giving focus back.
 */
export function Sheet({
  open,
  onClose,
  labelledBy,
  label,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  /** Size of the panel from 640px up. */
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open === open) return;
    if (open) {
      // Keep the scrollbar's space, so the page doesn't jump sideways.
      const root = document.documentElement;
      const scrolls = window.innerWidth > root.clientWidth;
      root.style.scrollbarGutter = scrolls ? "stable" : "";
      dialog.showModal();
      // Not the close button, which would show a focus ring to mouse users.
      panel.current?.focus({ preventScroll: true });
      dialog.scrollTop = 0;
    } else {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={labelledBy}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panel}
        tabIndex={-1}
        className={cn(
          "bg-background relative ml-auto flex min-h-full flex-col pb-[calc(var(--band)+var(--seam)+16px)] pl-[calc(16px+var(--band)+var(--seam))] sm:min-h-0 sm:rounded-bl-(--bend) sm:pb-[calc(var(--band)+var(--seam))] sm:pl-[calc(var(--band)+var(--seam))]",
          className,
        )}
      >
        <Bend
          corner="bl"
          inner="amber"
          className="absolute top-0 right-0 bottom-4 left-4 sm:bottom-0 sm:left-0"
        />
        <div
          data-field
          className="relative flex grow flex-col overflow-hidden rounded-bl-(--nest)"
        >
          {children}
        </div>
      </div>
    </dialog>
  );
}

/** Sits where the button that opened the sheet was. */
export function SheetClose({
  label,
  onClose,
}: {
  label: string;
  onClose: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClose}
      className="-m-1 flex size-11 shrink-0 cursor-pointer items-center justify-center"
    >
      <X aria-hidden className="size-6" />
    </button>
  );
}
