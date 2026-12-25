"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";
import "./fields.css";
import "./popup.css";

/** As long as the longest way out in popup.css. */
const LEAVE_MS = 150;

/**
 * A modal dialog that fades in over the page. `className` places the panel in
 * it, and `motion` picks how it comes and goes, see popup.css. The back button
 * closes it on phones, see `useDialog`.
 */
export function Popup({
  open,
  onClose,
  labelledBy,
  label,
  motion,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  motion?: "card" | "menu";
  className?: string;
  children: ReactNode;
}) {
  const dialog = useDialog(open, onClose);
  const { ref } = dialog;
  const timer = useRef<number>(undefined);

  // The browser hides a closed dialog at once. This keeps it in sight, but no
  // longer in the way, until it has faded out.
  useEffect(() => {
    const element = ref.current;
    if (!open || !motion || !element) return;
    window.clearTimeout(timer.current);
    delete element.dataset.leaving;
    return () => {
      element.dataset.leaving = "";
      timer.current = window.setTimeout(() => {
        delete element.dataset.leaving;
      }, LEAVE_MS);
    };
  }, [open, motion, ref]);
  return (
    <dialog
      {...dialog}
      className="popup open:flex"
      data-motion={motion}
      onCancel={(event) => {
        // Escape closes it before `open` changes.
        if (motion) event.currentTarget.dataset.leaving = "";
      }}
      aria-labelledby={labelledBy}
      aria-label={label}
    >
      <div data-field className={cn("w-full", className)}>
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
