"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  X,
  ExternalLink,
  Copy,
  Heart,
  Check,
  Send,
  MapPin,
} from "lucide-react";
import { FiInstagram } from "react-icons/fi";
import type { Place } from "@/types/world";
import { categoryLabel, countryLabel } from "@/lib/world-labels";
import { isRoomy } from "./is-roomy";

interface Props {
  place: Place | null;
  onClose: () => void;
}

const ACCESS_LABELS: Record<NonNullable<Place["access"]>, string> = {
  "walk-in": "Walk-in",
  message: "Message ahead",
  delivery: "Delivery",
  appointment: "By appointment",
};

function cultureLabel(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function normalizeContactHref(
  kind: "telegram" | "instagram",
  value: string,
): string {
  const v = value.trim();
  if (/^https?:\/\//i.test(v)) return v;
  const handle = v.replace(/^@/, "");
  return kind === "telegram"
    ? `https://t.me/${handle}`
    : `https://instagram.com/${handle}`;
}

export function PlaceDetail({ place, onClose }: Props) {
  const [copied, setCopied] = useState<"address" | "url" | null>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog:modal"))
        onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // On phones it covers the list the focus was on, so take it over and give it
  // back.
  const panel = useRef<HTMLDivElement>(null);
  const placeId = place?.id;
  useEffect(() => {
    if (!placeId || isRoomy()) return;
    panel.current?.focus({ preventScroll: true });
    return () => {
      setTimeout(() => {
        if (document.activeElement !== document.body) return;
        document
          .querySelector<HTMLElement>(
            `[data-place-id="${CSS.escape(placeId)}"]`,
          )
          ?.focus({ preventScroll: true });
      });
    };
  }, [placeId]);

  // Phones: pull the sheet down by its header to close it.
  const drag = useRef<number | null>(null);
  const isSheet = () => window.innerWidth < 640;
  const pull = (e: PointerEvent) =>
    drag.current === null ? 0 : Math.max(0, e.clientY - drag.current);
  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (!isSheet() || (e.target as Element).closest("button")) return;
    drag.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (drag.current !== null && panel.current)
      panel.current.style.translate = `0 ${pull(e)}px`;
  };
  const onPointerUp = (e: PointerEvent) => {
    const far = pull(e) > 70;
    drag.current = null;
    if (panel.current) panel.current.style.translate = "";
    if (far) onClose();
  };

  if (!place) return null;

  const also = [
    ...place.categories.filter((c) => c !== place.category).map(categoryLabel),
    ...place.tags,
  ];

  const copy = async (text: string, which: "address" | "url") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* noop */
    }
  };

  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-label={place.name}
      className="bg-card animate-in slide-in-from-bottom-5 fade-in-0 sm:slide-in-from-bottom-0 sm:slide-in-from-right-5 absolute inset-x-0 bottom-0 z-20 flex max-h-[78%] flex-col border-t-[1.5px] border-[rgba(59,35,20,0.12)] wrap-anywhere shadow-[0_-8px_24px_rgba(59,35,20,0.06)] duration-[180ms] ease-out outline-none sm:top-0 sm:right-0 sm:left-auto sm:h-full sm:max-h-none sm:w-[380px] sm:max-w-[60vw] sm:border-t-0 sm:border-l-[1.5px] sm:pr-(--edge) sm:shadow-[-8px_0_24px_rgba(59,35,20,0.06)]"
    >
      {/* Header */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="short:pt-4 relative flex shrink-0 items-start justify-between gap-3 border-b border-[rgba(59,35,20,0.08)] px-5 pt-5 pb-3 max-sm:touch-none"
      >
        <span
          aria-hidden
          className="bg-foreground/30 absolute top-2 left-1/2 h-1 w-9 -translate-x-1/2 rounded-full sm:hidden"
        />
        <div className="min-w-0">
          <div className="mb-[6px] flex items-center gap-2">
            {place.category && (
              <span className="text-rust text-[0.875rem] font-medium">
                {categoryLabel(place.category)}
              </span>
            )}
            {place.status === "visited" && (
              <Check className="h-3 w-3 text-[#5C8B5C]" aria-label="visited" />
            )}
            {place.status === "favorite" && (
              <Heart
                className="fill-primary text-rust h-3 w-3"
                aria-label="favorite"
              />
            )}
            {place.status === "want-to-go" && (
              <span className="text-muted-foreground text-[0.875rem] italic">
                want to go
              </span>
            )}
          </div>
          <h2 className="roomy:text-[1.25rem] text-foreground font-serif text-[1.375rem] leading-tight font-bold">
            {place.name}
          </h2>
          <div className="text-muted-foreground mt-1 text-[0.875rem]">
            {countryLabel(place.country)}
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-rust -m-3.5 flex size-11 shrink-0 cursor-pointer items-center justify-center transition-colors"
          aria-label="Close detail"
        >
          <X className="roomy:h-4 roomy:w-4 h-6 w-6" />
        </button>
      </div>

      {/* Body */}
      <div className="roomy:space-y-5 min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4">
        {place.note && (
          <div>
            <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
              Note
            </div>
            <p className="text-foreground roomy:text-[0.875rem] text-[1rem] leading-relaxed">
              {place.note}
            </p>
          </div>
        )}

        {place.address && (
          <div>
            <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
              Address
            </div>
            <div className="flex items-start gap-2">
              <p className="text-foreground roomy:text-[0.875rem] min-w-0 flex-1 text-[1rem]">
                {place.address}
              </p>
              <button
                onClick={() => copy(place.address!, "address")}
                className="text-muted-foreground hover:text-rust -m-3 flex size-11 shrink-0 cursor-pointer items-center justify-center transition-colors"
                aria-label="Copy address"
              >
                {copied === "address" ? (
                  <Check className="text-rust h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        )}

        {also.length > 0 && (
          <div>
            <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
              Also
            </div>
            <p className="text-foreground roomy:text-[0.875rem] text-[1rem]">
              {also.join(", ")}
            </p>
          </div>
        )}

        {(place.culture ?? place.access) && (
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {place.culture && (
              <div>
                <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
                  Culture
                </div>
                <p className="text-foreground roomy:text-[0.875rem] text-[1rem]">
                  {cultureLabel(place.culture)}
                </p>
              </div>
            )}
            {place.access && (
              <div>
                <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
                  Access
                </div>
                <p className="text-foreground roomy:text-[0.875rem] text-[1rem]">
                  {ACCESS_LABELS[place.access]}
                </p>
              </div>
            )}
          </div>
        )}

        {place.contacts &&
          (place.contacts.telegram ??
            place.contacts.instagram ??
            place.contacts.googleMaps) && (
            <div>
              <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
                Contact
              </div>
              <div className="flex flex-col gap-[6px]">
                {place.contacts.telegram && (
                  <a
                    href={normalizeContactHref(
                      "telegram",
                      place.contacts.telegram,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-rust roomy:text-[0.875rem] inline-flex min-w-0 items-center gap-2 text-[1rem] no-underline transition-colors pointer-coarse:min-h-11"
                  >
                    <Send className="text-muted-foreground h-3.5 w-3.5" />
                    {place.contacts.telegram
                      .trim()
                      .replace(/^https?:\/\/(t\.me\/)?/i, "")
                      .replace(/^@?/, "@")}
                  </a>
                )}
                {place.contacts.instagram && (
                  <a
                    href={normalizeContactHref(
                      "instagram",
                      place.contacts.instagram,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-rust roomy:text-[0.875rem] inline-flex min-w-0 items-center gap-2 text-[1rem] no-underline transition-colors pointer-coarse:min-h-11"
                  >
                    <FiInstagram className="text-muted-foreground h-3.5 w-3.5" />
                    {place.contacts.instagram
                      .trim()
                      .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
                      .replace(/\/$/, "")
                      .replace(/^@?/, "@")}
                  </a>
                )}
                {place.contacts.googleMaps && (
                  <a
                    href={place.contacts.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-rust roomy:text-[0.875rem] inline-flex min-w-0 items-center gap-2 text-[1rem] no-underline transition-colors pointer-coarse:min-h-11"
                  >
                    <MapPin className="text-muted-foreground h-3.5 w-3.5" />
                    Google Maps listing
                  </a>
                )}
              </div>
            </div>
          )}

        <div>
          <div className="text-muted-foreground mb-0.5 text-[0.8125rem]">
            Coordinates
          </div>
          <p className="text-muted-foreground font-mono text-[0.875rem]">
            {place.lat.toFixed(5)}, {place.lng.toFixed(5)}
          </p>
        </div>
      </div>

      {/* Footer actions */}
      <div className="shrink-0 border-t border-[rgba(59,35,20,0.08)] px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
        <a
          href={place.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:bg-rust bg-foreground roomy:text-[0.875rem] text-card flex w-full items-center justify-center gap-[6px] rounded-lg px-3 py-[10px] text-[1rem] font-medium no-underline transition-colors pointer-coarse:min-h-12"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
