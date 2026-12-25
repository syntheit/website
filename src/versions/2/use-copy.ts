import { useEffect, useRef, useState } from "react";

/** Plain http has no clipboard API, which is how the dev site is opened. */
function copyByHand(text: string, near: HTMLElement) {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;top:0;opacity:0;font-size:16px";
  // A modal dialog makes everything outside it inert, so stay next to the button.
  near.after(field);
  field.select();
  const done = document.execCommand("copy");
  field.remove();
  near.focus({ preventScroll: true });
  if (!done) throw new Error("The browser refused to copy");
}

/** Copies text and remembers which one for two seconds. */
export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string, button: HTMLElement) => {
    try {
      if (window.isSecureContext) await navigator.clipboard.writeText(text);
      else copyByHand(text, button);
      setCopied(text);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };
  return { copied, copy };
}
