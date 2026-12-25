"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function PlaceSearch({
  value,
  onChange,
  className,
  inputClassName,
}: {
  value: string;
  onChange: (next: string) => void;
  className?: string;
  inputClassName?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search
        aria-hidden
        className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2"
      />
      <input
        type="search"
        enterKeyHint="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        // The keyboard covers half the screen, so give it back when done.
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        placeholder="Search places..."
        aria-label="Search places"
        className={cn(
          "text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-full border-[1.5px] border-[rgba(59,35,20,0.1)] bg-white/60 pr-3 font-sans outline-none pointer-coarse:min-h-11 [&::-webkit-search-cancel-button]:hidden",
          value && "pr-9",
          inputClassName,
        )}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="text-muted-foreground hover:text-rust absolute top-1/2 right-0 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
