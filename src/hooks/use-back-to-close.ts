"use client";

import { useEffect, useId, useRef } from "react";

/** Where people expect the back button to close things. */
const TOUCH = "(pointer: coarse), (max-width: 63.99rem)";

const topmost = () =>
  (window.history.state as { overlay?: string } | null)?.overlay;

/**
 * On phones and tablets, makes the back button (or swipe) close what's open
 * instead of leaving the page. Call it from something that stays mounted while
 * `open` changes.
 *
 * A link inside needs `replace` and `onClick={leaveOverlay}`, so the page it
 * goes to takes the place of the entry this adds.
 */
export function useBackToClose(open: boolean, onClose: () => void) {
  const id = useId();
  const timer = useRef<number>(undefined);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    if (!open || !window.matchMedia(TOUCH).matches) return;
    window.clearTimeout(timer.current);
    // One overlay opening as another closes takes over its entry.
    if (topmost()) window.history.replaceState({ overlay: id }, "");
    else window.history.pushState({ overlay: id }, "");

    const onPop = () => {
      if (topmost() !== id) close.current();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      timer.current = window.setTimeout(() => {
        if (topmost() === id) window.history.back();
      });
    };
  }, [open, id]);
}

/** Keeps the overlay from stepping back in history while a link navigates. */
export function leaveOverlay() {
  if (topmost()) window.history.replaceState({}, "");
}
