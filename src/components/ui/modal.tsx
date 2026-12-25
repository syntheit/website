"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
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
  description,
  children,
  maxWidth = "max-w-md",
  className,
  stripe = false,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="bg-foreground/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 absolute inset-0 backdrop-blur-[4px]"
        data-state={isOpen ? "open" : "closed"}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          "bg-card data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 relative max-h-[90vh] w-full overflow-hidden rounded-2xl p-8 shadow-[0_8px_32px_rgba(59,35,20,0.12)] duration-200",
          maxWidth,
          className,
        )}
        data-state={isOpen ? "open" : "closed"}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Stripe */}
        {stripe && (
          <div className="absolute top-0 right-0 left-0 flex h-1">
            <div className="bg-stripe-brown flex-1" />
            <div className="bg-stripe-burnt flex-1" />
            <div className="bg-stripe-orange flex-1" />
            <div className="bg-stripe-amber flex-1" />
          </div>
        )}

        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          {title || description ? (
            <div className="text-left">
              {title && (
                <h2 className="text-foreground font-serif text-2xl font-[800]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {description}
                </p>
              )}
            </div>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground -mt-2.5 -mr-[15px] -mb-1.5 -ml-[11px] flex size-11 shrink-0 cursor-pointer items-center justify-center text-[24px] leading-none transition-colors"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="max-h-[calc(90vh-8rem)] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
