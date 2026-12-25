"use client";

import { resources } from "@/content/resources";
import { Search, X } from "lucide-react";

interface ResourceSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function ResourceSearch({
  searchQuery,
  onSearchChange,
}: ResourceSearchProps) {
  return (
    <div className="relative min-w-0 flex-1 basis-full sm:basis-0">
      <Search className="text-muted-foreground absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 transform opacity-50" />
      <input
        type="text"
        placeholder={resources.search}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-xl border-[1.5px] py-3 pr-10 pl-11 text-[0.875rem] transition-colors focus:outline-none"
      />
      {searchQuery && (
        <button
          onClick={() => onSearchChange("")}
          className="text-muted-foreground hover:text-foreground absolute top-1/2 -right-0.5 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center transition-colors"
          aria-label={resources.clearSearch}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
