"use client";

import { memo, useEffect, useRef } from "react";
import { MapPin, Heart, Check } from "lucide-react";
import type { Place } from "@/types/world";
import { categoryLabel, countryLabel } from "@/lib/world-labels";

interface Props {
  places: Place[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
}

function PlaceListInner({ places, selectedId, onSelect, onHover }: Props) {
  const scrollRootRef = useRef<HTMLDivElement | null>(null);

  // When the selection changes (e.g. from a pin click), bring the matching
  // list row into view. Querying the DOM by data-attribute is safer than the
  // prior ref-on-conditional-element pattern, which left a stale ref when the
  // selected item was filtered out.
  useEffect(() => {
    if (!selectedId) return;
    const root = scrollRootRef.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(
      `[data-place-id="${CSS.escape(selectedId)}"]`,
    );
    if (!el) return;
    // Not scrollIntoView: that would scroll the page around the list as well.
    const row = el.getBoundingClientRect();
    const box = root.getBoundingClientRect();
    if (row.top >= box.top && row.bottom <= box.bottom) return;
    const top = row.top < box.top ? row.top - box.top : row.bottom - box.bottom;
    root.scrollBy({ top, behavior: "smooth" });
  }, [selectedId, places]);

  return (
    <div className="flex h-full flex-col">
      <div className="roomy:py-3 border-b border-[rgba(59,35,20,0.08)] px-4 py-2">
        <div className="text-rust roomy:block hidden text-[0.8125rem] font-medium">
          Places
        </div>
        <div className="text-foreground roomy:font-mono roomy:text-[0.8125rem] text-[0.875rem]">
          {places.length.toLocaleString("en")} in view
        </div>
      </div>

      <div
        ref={scrollRootRef}
        className="roomy:overscroll-contain flex-1 overflow-y-auto"
      >
        {places.length === 0 ? (
          <div className="text-muted-foreground roomy:text-[0.8125rem] px-6 py-12 text-center text-[1rem] italic">
            No places in view. Zoom out or pan the map.
          </div>
        ) : (
          <ul className="roomy:pb-0 pb-20">
            {places.map((p) => (
              // There can be over a thousand, so the browser skips the ones
              // off screen.
              <li
                key={p.id}
                className="[contain-intrinsic-size:auto_80px] [content-visibility:auto]"
              >
                <button
                  data-place-id={p.id}
                  onClick={() => onSelect(p.id)}
                  onPointerEnter={(e) =>
                    e.pointerType === "mouse" && onHover(p.id)
                  }
                  onPointerLeave={(e) =>
                    e.pointerType === "mouse" && onHover(null)
                  }
                  className={`w-full cursor-pointer border-b border-[rgba(59,35,20,0.06)] px-4 py-3 text-left -outline-offset-2 transition-colors ${
                    p.id === selectedId
                      ? "bg-[rgba(212,88,26,0.1)]"
                      : "hover:bg-[rgba(59,35,20,0.04)]"
                  }`}
                >
                  <div className="text-foreground roomy:truncate roomy:text-[0.875rem] font-serif text-[1.0625rem] leading-tight font-bold">
                    {p.name}
                  </div>
                  {p.address && (
                    <div className="text-muted-foreground roomy:text-[0.75rem] mt-[2px] flex items-center gap-1 text-[0.875rem]">
                      <MapPin className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">{p.address}</span>
                    </div>
                  )}
                  {p.note && (
                    <div className="text-foreground roomy:text-[0.75rem] mt-[4px] line-clamp-2 text-[0.875rem] leading-snug italic">
                      {p.note}
                    </div>
                  )}
                  <div className="text-muted-foreground roomy:text-[0.75rem] mt-[4px] flex flex-wrap items-center gap-[6px] text-[0.875rem]">
                    {p.category && (
                      <>
                        <span className="text-rust font-medium">
                          {categoryLabel(p.category)}
                        </span>
                        <span aria-hidden>·</span>
                      </>
                    )}
                    <span>{countryLabel(p.country)}</span>
                    {p.status === "visited" && (
                      <Check
                        className="h-3 w-3 text-[#3d6b3d]"
                        aria-label="visited"
                      />
                    )}
                    {p.status === "favorite" && (
                      <Heart
                        className="fill-primary text-rust h-3 w-3"
                        aria-label="favorite"
                      />
                    )}
                    {p.status === "want-to-go" && (
                      <span className="italic">want to go</span>
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// Memoized so hover-state churn at the parent doesn't cascade into re-rendering
// every row in a 84+ item list. Only re-renders when `places` or `selectedId`
// actually change (onSelect/onHover from useState are stable references).
export const PlaceList = memo(PlaceListInner);
