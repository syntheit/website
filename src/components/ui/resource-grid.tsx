"use client";

import { ResourceCard, type Resource } from "@/components/ui/resource-card";
import { Search } from "lucide-react";

interface ResourceGridProps {
  resources: Resource[];
  displayedCount: number;
  onLoadMore: () => void;
  searchQuery: string;
  activeTabName: string;
  onTopicClick?: (topic: string) => void;
}

export function ResourceGrid({
  resources,
  displayedCount,
  onLoadMore,
  searchQuery,
  activeTabName,
  onTopicClick,
}: ResourceGridProps) {
  const displayedResources = resources.slice(0, displayedCount);
  const hasMoreResources = displayedCount < resources.length;

  if (resources.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="flex justify-center items-center mx-auto w-16 h-16 rounded-full bg-foreground/6 mb-4">
          <Search className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-serif text-lg font-bold mb-1">No resources found</h3>
        <p className="text-[14px] text-muted-foreground">
          {searchQuery
            ? `No resources match "${searchQuery}" in ${activeTabName}. Try a different search term.`
            : "No resources available in this category."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Resource count */}
      <div className="flex justify-end mb-4">
        <span className="font-mono text-[13px] text-muted-foreground">
          {resources.length} resource{resources.length !== 1 ? "s" : ""}
          {searchQuery && ` in ${activeTabName}`}
        </span>
      </div>

      {/* Grid */}
      <div className="grid gap-[22px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {displayedResources.map((resource, index) => (
          <ResourceCard
            key={resource.id ?? index}
            resource={resource}
            onTopicClick={onTopicClick}
          />
        ))}
      </div>

      {/* Load More */}
      {hasMoreResources && (
        <div className="flex justify-center pt-10">
          <button
            onClick={onLoadMore}
            className="cursor-pointer px-8 py-3 border-[1.5px] border-foreground rounded-full text-foreground text-[13px] font-medium hover:bg-foreground hover:text-card transition-all"
          >
            Load More ({resources.length - displayedCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
