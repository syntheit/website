"use client";

import { useEffect } from "react";
import {
  X,
  ExternalLink,
  Copy,
  Heart,
  Check,
  Tag,
  Send,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { FiInstagram } from "react-icons/fi";
import type { Place } from "@/types/world";
import { categoryLabel, countryLabel } from "@/lib/world-places";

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
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!place) return null;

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
    <aside
      className="absolute top-0 right-0 z-20 flex h-full w-[380px] max-w-[90vw] animate-[slideInRight_180ms_ease-out] flex-col border-l-[1.5px] border-[rgba(59,35,20,0.12)] bg-[#F5EBD9] shadow-[-8px_0_24px_rgba(59,35,20,0.06)]"
      style={{
        animation: "slideInRight 180ms ease-out",
      }}
    >
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>

      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[rgba(59,35,20,0.08)] px-5 pt-5 pb-3">
        <div className="min-w-0">
          <div className="mb-[6px] flex items-center gap-2">
            {place.category && (
              <span className="text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
                {categoryLabel(place.category)}
              </span>
            )}
            {place.status === "visited" && (
              <Check className="h-3 w-3 text-[#5C8B5C]" aria-label="visited" />
            )}
            {place.status === "favorite" && (
              <Heart
                className="h-3 w-3 fill-[#D4581A] text-[#D4581A]"
                aria-label="favorite"
              />
            )}
            {place.status === "want-to-go" && (
              <span className="text-[10px] text-[#7A5C42] italic">
                want to go
              </span>
            )}
          </div>
          <h2 className="font-serif text-[20px] leading-tight font-bold text-[#3B2314]">
            {place.name}
          </h2>
          <div className="mt-1 text-[12px] text-[#7A5C42]">
            {countryLabel(place.country)}
          </div>
        </div>
        <button
          onClick={onClose}
          className="-m-3.5 flex size-11 shrink-0 cursor-pointer items-center justify-center text-[#7A5C42] transition-colors hover:text-[#D4581A]"
          aria-label="Close detail"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {place.note && (
          <div>
            <div className="mb-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
              Note
            </div>
            <p className="text-[14px] leading-relaxed text-[#3B2314]">
              {place.note}
            </p>
          </div>
        )}

        {place.address && (
          <div>
            <div className="mb-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
              Address
            </div>
            <div className="flex items-start gap-2">
              <p className="flex-1 text-[13px] text-[#3B2314]">
                {place.address}
              </p>
              <button
                onClick={() => copy(place.address!, "address")}
                className="-m-3 flex size-11 shrink-0 cursor-pointer items-center justify-center text-[#7A5C42] transition-colors hover:text-[#D4581A]"
                aria-label="Copy address"
              >
                {copied === "address" ? (
                  <Check className="h-3 w-3 text-green-600" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
            </div>
          </div>
        )}

        {(place.categories.length > 1 || place.tags.length > 0) && (
          <div>
            <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
              <Tag className="h-2.5 w-2.5" />
              Also
            </div>
            <div className="flex flex-wrap gap-[6px]">
              {place.categories
                .filter((c) => c !== place.category)
                .map((c) => (
                  <span
                    key={c}
                    className="rounded bg-[rgba(212,88,26,0.08)] px-2 py-[2px] text-[11px] font-medium text-[#D4581A]"
                  >
                    {categoryLabel(c)}
                  </span>
                ))}
              {place.tags.map((t) => (
                <span
                  key={t}
                  className="rounded bg-[rgba(59,35,20,0.08)] px-2 py-[2px] text-[11px] font-medium text-[#3B2314]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {(place.culture ?? place.access) && (
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {place.culture && (
              <div>
                <div className="mb-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
                  Culture
                </div>
                <p className="text-[13px] text-[#3B2314]">
                  {cultureLabel(place.culture)}
                </p>
              </div>
            )}
            {place.access && (
              <div>
                <div className="mb-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
                  Access
                </div>
                <p className="text-[13px] text-[#3B2314]">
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
              <div className="mb-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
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
                    className="inline-flex items-center gap-2 text-[13px] text-[#3B2314] no-underline transition-colors hover:text-[#D4581A]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#7A5C42]" />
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
                    className="inline-flex items-center gap-2 text-[13px] text-[#3B2314] no-underline transition-colors hover:text-[#D4581A]"
                  >
                    <FiInstagram className="h-3.5 w-3.5 text-[#7A5C42]" />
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
                    className="inline-flex items-center gap-2 text-[13px] text-[#3B2314] no-underline transition-colors hover:text-[#D4581A]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#7A5C42]" />
                    Google Maps listing
                  </a>
                )}
              </div>
            </div>
          )}

        <div>
          <div className="mb-1 text-[10px] font-semibold tracking-[1.5px] text-[#D4581A] uppercase">
            Coordinates
          </div>
          <p className="font-mono text-[12px] text-[#7A5C42]">
            {place.lat.toFixed(5)}, {place.lng.toFixed(5)}
          </p>
        </div>
      </div>

      {/* Footer actions */}
      <div className="border-t border-[rgba(59,35,20,0.08)] px-5 py-3">
        <a
          href={place.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:bg-rust flex w-full items-center justify-center gap-[6px] rounded-lg bg-[#3B2314] px-3 py-[10px] text-[13px] font-medium text-[#F5EBD9] no-underline transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Open in Google Maps
        </a>
      </div>
    </aside>
  );
}
