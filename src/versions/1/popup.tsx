"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";
import "./fields.css";

/**
 * A modal dialog that fades in over the page. `className` places the panel in
 * it. The back button closes it on phones, see `useDialog`.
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
  const dialog = useDialog(open, onClose);
  return (
    <dialog
      {...dialog}
      className="popup open:flex"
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
