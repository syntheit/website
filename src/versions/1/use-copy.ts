"use client";

import { useEffect, useRef, useState } from "react";

/** Plain http has no clipboard API, which is how the dev site is opened. */
function copyByHand(text: string) {
  const button = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;top:0;opacity:0;font-size:16px";
  // A modal dialog makes everything outside it inert, so go inside it.
  (document.querySelector("dialog:modal") ?? document.body).append(field);
  field.select();
  const done = document.execCommand("copy");
  field.remove();
  button?.focus({ preventScroll: true });
  if (!done) throw new Error("The browser refused to copy");
}

/** Copies text and remembers which one was copied for two seconds. */
export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    try {
      if (window.isSecureContext) await navigator.clipboard.writeText(text);
      else copyByHand(text);
    } catch {
      return;
    }
    setCopied(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2000);
  };
  return { copied, copy };
}
