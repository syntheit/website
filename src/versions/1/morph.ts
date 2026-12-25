import { flushSync } from "react-dom";

const NAME = "photo";

const thumbnail = (id: number) =>
  document.querySelector<HTMLElement>(`[data-photo="${id}"] img`);
const slide = (id: number) =>
  document.querySelector<HTMLElement>(`[data-slide="${id}"]`);

/** The small version of a photo that the page already loaded. */
export const thumbnailSrc = (id: number) => {
  const image = thumbnail(id);
  return image instanceof HTMLImageElement && image.complete
    ? image.currentSrc
    : "";
};

/**
 * Opens or closes the viewer with the photo moving between its place on the
 * page and the viewer. Without View Transitions, or with reduced motion, it
 * just opens or closes. `quiet` gives the photo focus without a ring.
 */
export function morph(
  id: number,
  to: "viewer" | "page",
  update: () => void,
  quiet = false,
) {
  const change = () => {
    flushSync(update);
    if (to === "viewer") return;
    // You may have gone on to one further down.
    const button = thumbnail(id)?.closest("button");
    button?.scrollIntoView({ block: "nearest", behavior: "instant" });
    if (button && quiet) {
      button.dataset.quiet = "";
      const end = () => delete button.dataset.quiet;
      button.addEventListener("blur", end, { once: true });
      button.addEventListener("keydown", end, { once: true });
    }
    button?.focus({ preventScroll: true });
  };
  if (
    !("startViewTransition" in document) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    change();
    return;
  }

  const [from, onto] =
    to === "viewer" ? [thumbnail, slide] : [slide, thumbnail];
  const start = from(id);
  let end: HTMLElement | null = null;
  start?.style.setProperty("view-transition-name", NAME);
  document.documentElement.dataset.morph = to;
  const transition = document.startViewTransition(() => {
    start?.style.removeProperty("view-transition-name");
    change();
    end = onto(id);
    end?.style.setProperty("view-transition-name", NAME);
  });
  // Rejects when another one starts or the tab is hidden. Nothing to do then.
  transition.ready.catch(() => undefined);
  void transition.finished.finally(() => {
    end?.style.removeProperty("view-transition-name");
    delete document.documentElement.dataset.morph;
  });
}
