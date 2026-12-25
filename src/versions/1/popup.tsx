"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./fields.css";

/**
 * A native modal dialog, so the browser handles the focus trap, Escape, the
 * inert page behind and giving focus back. `className` places the panel in it.
 */
export function Popup({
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
      className="popup open:flex"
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
        data-field
        className={cn("w-full", className)}
      >
        {children}
      </div>
    </dialog>
  );
}

export function PopupClose({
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
      className="-m-2.5 flex size-11 shrink-0 cursor-pointer items-center justify-center"
    >
      <X aria-hidden className="size-6" />
    </button>
  );
}
