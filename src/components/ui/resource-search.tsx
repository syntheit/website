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
    <div className="flex-1 min-w-0 basis-full sm:basis-0 relative">
      <Search className="absolute left-4 top-1/2 w-4 h-4 transform -translate-y-1/2 text-muted-foreground opacity-50" />
      <input
        type="text"
        placeholder={resources.search}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full bg-card border-[1.5px] border-border rounded-xl py-3 pl-11 pr-10 text-[14px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
      />
      {searchQuery && (
        <button
          onClick={() => onSearchChange("")}
          className="cursor-pointer absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
