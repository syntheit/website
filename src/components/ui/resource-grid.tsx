"use client";

import { ResourceCard, type Resource } from "@/components/ui/resource-card";
import { resources as content } from "@/content/resources";
import { Search } from "lucide-react";

interface ResourceGridProps {
  resources: Resource[];
  displayedCount: number;
  onLoadMore: () => void;
  onTopicClick?: (topic: string) => void;
}

export function ResourceGrid({
  resources,
  displayedCount,
  onLoadMore,
  onTopicClick,
}: ResourceGridProps) {
  const displayedResources = resources.slice(0, displayedCount);
  const hasMoreResources = displayedCount < resources.length;

  if (resources.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="bg-foreground/6 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
          <Search className="text-muted-foreground h-8 w-8" />
        </div>
        <h3 className="mb-1 font-serif text-lg font-bold">
          {content.empty.title}
        </h3>
        <p className="text-muted-foreground text-[0.875rem]">
          {content.empty.text}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Grid */}
      <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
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
            className="border-foreground text-foreground hover:bg-foreground hover:text-card cursor-pointer rounded-full border-[1.5px] px-8 py-3 text-[0.8125rem] font-medium transition-all"
          >
            {content.loadMore}
          </button>
        </div>
      )}
    </div>
  );
}
