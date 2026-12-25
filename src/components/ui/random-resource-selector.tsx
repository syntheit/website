"use client";

import { useState } from "react";
import type { Resource } from "@/components/ui/resource-card";
import { ResourceCard } from "@/components/ui/resource-card";
import { resources } from "@/content/resources";

interface RandomResourceSelectorProps {
  allResources: Resource[];
}

export function RandomResourceSelector({ allResources }: RandomResourceSelectorProps) {
  const [isRolling, setIsRolling] = useState(false);
  const [randomResource, setRandomResource] = useState<Resource | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [hasRolledOnce, setHasRolledOnce] = useState(false);

  const rollRandomResource = () => {
    setIsRolling(true);
    setShowResult(false);
    setRandomResource(null);

    const randomIndex = Math.floor(Math.random() * allResources.length);
    const selectedResource = allResources[randomIndex];

    const animationDuration = Math.random() * 2000 + 1000;

    setTimeout(() => {
      if (selectedResource) {
        setRandomResource(selectedResource);
        setIsRolling(false);
        setShowResult(true);
        setHasRolledOnce(true);
      }
    }, animationDuration);
  };

  return (
    <>
      <button
        onClick={rollRandomResource}
        disabled={isRolling}
        className="cursor-pointer shrink-0 bg-primary text-white rounded-full px-6 py-3 text-[13px] font-semibold hover:bg-rust transition-colors disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap sm:w-auto w-full"
      >
        {isRolling
          ? resources.random.rolling
          : hasRolledOnce
            ? resources.random.again
            : resources.random.idle}
      </button>

      {showResult && randomResource && (
        <div className="w-full mt-4 duration-500 animate-in slide-in-from-bottom-4">
          <div className="mx-auto max-w-md">
            <ResourceCard resource={randomResource} />
          </div>
        </div>
      )}
    </>
  );
}
