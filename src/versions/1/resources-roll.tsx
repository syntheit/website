"use client";

import { X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { resources } from "@/content/resources";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { RollingDie } from "./resources-die";
import type { Link } from "./resources-links";

/** As tall as what's in it, or closed, and moving smoothly between the two. */
function Drawer({ open, children }: { open: boolean; children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const element = inner.current;
    if (!element) return;
    const measure = () => setHeight(element.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      inert={!open}
      style={{ height: open ? height : 0 }}
      className="mr-[calc(var(--bleed)*-1)] overflow-hidden transition-[height] duration-250 ease-out motion-reduce:transition-none"
    >
      <div ref={inner} className="lg:pb-(--seam)">
        {children}
      </div>
    </div>
  );
}

/** The link the die lands on, beside the die. */
export function Roll({
  pick,
  onAgain,
  onClose,
  children,
}: {
  pick: Link | null;
  onAgain: () => void;
  onClose: () => void;
  /** How to show the link. */
  children: (pick: Link) => ReactNode;
}) {
  // Stays in the drawer while it closes.
  const [last, setLast] = useState(pick);
  if (pick && pick !== last) setLast(pick);
  const [landedOn, setLandedOn] = useState<Link | null>(null);
  const isRolling = pick !== null && landedOn !== pick;

  return (
    <>
      <p role="status" className="sr-only">
        {pick && (isRolling ? resources.random.rolling : pick.title)}
      </p>
      {last && (
        <Drawer open={pick !== null}>
          <div
            data-field
            data-table
            className={cn(
              FIELDS.orange,
              "px-gutter relative grid grid-cols-[5.25rem_minmax(0,1fr)] gap-x-5 overflow-hidden pt-11 pb-7 sm:gap-x-9 lg:grid-cols-[7rem_minmax(0,1fr)] lg:gap-x-10 lg:px-10 lg:pt-12 lg:pb-9",
            )}
          >
            <button
              type="button"
              aria-disabled={isRolling}
              onClick={() => {
                if (!isRolling) onAgain();
              }}
              className="roll-again cursor-pointer self-start text-left text-[1rem] font-medium"
            >
              <RollingDie
                roll={last}
                onLand={() => setLandedOn(last)}
                className="block size-[4.5rem] lg:size-28"
              />
              <span
                className={cn(
                  "mt-2 flex min-h-11 items-center whitespace-nowrap underline decoration-1 underline-offset-4",
                  isRolling && "invisible",
                )}
              >
                {resources.random.again}
              </span>
            </button>
            <div
              key={last.id}
              inert={isRolling}
              className={cn(
                "max-sm:contents",
                isRolling ? "[&>*]:opacity-0" : "roll-result",
              )}
            >
              {children(last)}
            </div>
            <button
              type="button"
              aria-label={labels.close}
              onClick={onClose}
              className="lg:right-gutter absolute top-1 right-2 flex size-11 cursor-pointer items-center justify-center lg:top-3"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
        </Drawer>
      )}
    </>
  );
}
