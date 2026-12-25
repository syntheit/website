"use client";

import { useId } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** What screen readers call it when there's no title on the card. */
  label?: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: string;
  className?: string;
  stripe?: boolean;
}

export function Modal({
  isOpen,
  onClose,
  title,
  label,
  description,
  children,
  maxWidth = "max-w-md",
  className,
  stripe = false,
}: ModalProps) {
  const titleId = useId();
  const dialog = useDialog(isOpen, onClose);

  return (
    <dialog
      {...dialog}
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : label}
      className={cn(
        "bg-card text-foreground backdrop:bg-foreground/40 animate-in fade-in-0 zoom-in-95 m-auto max-h-[90dvh] w-[calc(100%-2rem)] flex-col overflow-hidden rounded-2xl shadow-[0_8px_32px_rgba(59,35,20,0.12)] duration-200 backdrop:backdrop-blur-[4px] open:flex",
        maxWidth,
        className,
      )}
    >
      {isOpen && (
        <>
          {stripe && (
            <div
              aria-hidden
              className="absolute top-0 right-0 left-0 z-10 flex h-1"
            >
              <div className="bg-stripe-brown flex-1" />
              <div className="bg-stripe-burnt flex-1" />
              <div className="bg-stripe-orange flex-1" />
              <div className="bg-stripe-amber flex-1" />
            </div>
          )}

          <button
            onClick={onClose}
            className="bg-card text-muted-foreground hover:text-foreground short:top-3 absolute top-[22px] right-[17px] z-10 flex size-11 cursor-pointer items-center justify-center rounded-full text-[1.5rem] leading-none transition-colors"
            aria-label="Close"
          >
            ×
          </button>

          <div className="short:p-6 min-h-0 overflow-y-auto overscroll-contain p-8">
            <div className="mb-4 min-h-7 pr-[18px] text-left">
              {title && (
                <h2 id={titleId} className="font-serif text-2xl font-[800]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {description}
                </p>
              )}
            </div>
            {children}
          </div>
        </>
      )}
    </dialog>
  );
}
