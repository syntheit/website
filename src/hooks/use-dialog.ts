"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import { useBackToClose } from "@/hooks/use-back-to-close";

/**
 * Props for a modal `<dialog>`. The browser traps focus, closes it on Escape,
 * makes the page behind it inert and gives focus back afterwards. The back
 * button closes it too, and so does a tap outside.
 *
 * Its padding should be on a child: a tap on the dialog itself counts as
 * outside.
 */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useBackToClose(open, onClose);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // It would pick the first button, and draw a ring around it.
      dialog.focus();
    } else if (!open && dialog.open) dialog.close();
  }, [open]);

  return {
    ref,
    tabIndex: -1,
    onClose,
    onClick: (event) => {
      if (event.target === event.currentTarget) onClose();
    },
  } satisfies ComponentProps<"dialog">;
}
