"use client";

import { RandomResourceSelector } from "@/components/ui/random-resource-selector";
import { ResourceGrid } from "@/components/ui/resource-grid";
import { ResourceSearch } from "@/components/ui/resource-search";
import { ResourceTabs } from "@/components/ui/resource-tabs";
import { Shell } from "@/components/ui/shell";
import { resources } from "@/content/resources";
import { useResources } from "@/hooks/use-resources";
import { Entry, Heading, Page, Title } from "./page";
import { OFF, Strand, Wall } from "./stripes";

/** Links go off in different directions, so each stripe has its own exit. */
const UP = [
  [-OFF, 0],
  [3.2, 0],
  [3.2, -OFF],
] as const;
const BURNT_EXIT = 3.6;

export default function ResourcesPage() {
  const {
    activeTab,
    displayedCount,
    searchQuery,
    searchResults,
    tabsWithCounts,
    getAllResources,
    handleSearchChange,
    handleLoadMore,
    handleTabChange,
  } = useResources();

  return (
    <Page name="resources">
      <div className="relative">
        <Shell className="px-gutter pt-2 lg:pt-[3vw] lg:pb-[calc(6.65*var(--p)+44px)]">
          <Title className="max-lg:text-[clamp(46px,17vw,120px)] lg:text-[clamp(96px,11vw,176px)]">
            {resources.title}
          </Title>
          <p className="text-muted-foreground mt-6 max-w-[520px] text-[18px] leading-[1.6] text-pretty md:text-[20px]">
            {resources.intro}
          </p>
        </Shell>
        <div className="relative h-[calc(6.9*var(--p))] max-lg:mt-[calc(1.6*var(--p))] lg:absolute lg:inset-0 lg:h-auto">
          <Wall className="top-[calc(0.35*var(--p))] left-[42%] lg:top-[calc(100%-6.3*var(--p))] lg:left-[calc(50%+min(12vw,173px))]">
            <Strand
              stripe="brown"
              points={[
                [-OFF, 3],
                [0, 3],
                [0, 7],
              ]}
            />
            <Strand
              stripe="burnt"
              points={[
                [-OFF, 2],
                [BURNT_EXIT, 2],
                [BURNT_EXIT, 7],
              ]}
            />
            <Strand
              stripe="orange"
              points={[
                [-OFF, 1],
                [OFF, 1],
              ]}
            />
            <g className="max-lg:hidden">
              <Strand stripe="amber" points={UP} />
            </g>
          </Wall>
          {/* On phones the title is in the way of the top edge, so this one
              leaves by the side. */}
          <Wall className="top-[calc(0.35*var(--p))] left-[calc(100%-2.6*var(--p))] lg:hidden">
            <Strand stripe="amber" points={UP} />
          </Wall>
        </div>
      </div>

      <section data-ground="amber" className="relative">
        <Shell className="px-gutter py-16 lg:py-28">
          <Heading>{resources.picksTitle}</Heading>
          <ul className="mt-10 space-y-9 lg:mt-14">
            {resources.picks.map((pick) => (
              <Entry
                key={pick.href}
                name={
                  <a
                    href={pick.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="decoration-primary hover:decoration-foreground py-1.5 underline decoration-3 underline-offset-[0.16em]"
                  >
                    {pick.label}
                  </a>
                }
              >
                <p>{pick.line}</p>
              </Entry>
            ))}
          </ul>
        </Shell>
      </section>

      <Shell className="px-gutter pt-16 pb-20 lg:pt-28 lg:pb-32">
        <div className="max-lg:[&_button]:min-h-11 [&>div]:justify-start">
          <ResourceTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            tabsWithCounts={tabsWithCounts}
          />
        </div>
        <div className="mt-8 mb-14 flex max-w-4xl flex-wrap items-stretch gap-3 sm:items-center">
          <ResourceSearch
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />
          <RandomResourceSelector allResources={getAllResources()} />
        </div>
        <ResourceGrid
          resources={searchResults}
          displayedCount={displayedCount}
          onLoadMore={handleLoadMore}
          onTopicClick={handleSearchChange}
        />
      </Shell>
    </Page>
  );
}
