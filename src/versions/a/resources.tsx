"use client";

import { Navbar } from "@/components/ui/navbar";
import { RandomResourceSelector } from "@/components/ui/random-resource-selector";
import { ResourceGrid } from "@/components/ui/resource-grid";
import { ResourceSearch } from "@/components/ui/resource-search";
import { ResourceTabs } from "@/components/ui/resource-tabs";
import { resources } from "@/content/resources";
import { useResources } from "@/hooks/use-resources";
import { cn } from "@/lib/utils";
import { LineFooter, Page, SmartLink, Turn } from "./line";
import { h1, h2, prose, titleTop } from "./type";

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
    <Page>
      <div className="relative">
        <Turn corner="bl" className="top-0 h-[124px] md:h-[184px]" />
        <Navbar />
        <div
          className={cn(
            titleTop,
            "px-gutter relative grid gap-x-16 gap-y-14 pb-14 lg:grid-cols-2 lg:pb-24",
          )}
        >
          <div>
            <h1 className={h1}>{resources.title}</h1>
            <p className={cn(prose, "mt-6 max-w-[520px]")}>{resources.intro}</p>
          </div>
          <div className="lg:pt-16">
            <h2 className={cn(h2, "mb-6")}>{resources.picksTitle}</h2>
            <ul className="space-y-5">
              {resources.picks.map((pick) => (
                <li key={pick.href}>
                  <SmartLink
                    link={pick}
                    className="decoration-rust hover:text-rust inline-block font-serif text-[21px] leading-[1.3] font-bold underline decoration-1 underline-offset-4 transition-colors max-md:py-2.5"
                  />
                  <p className="text-muted-foreground mt-0.5 max-w-[520px] text-[16px] leading-[1.6] text-pretty">
                    {pick.line}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="px-gutter relative [&_.group]:translate-y-0! [&_.group]:shadow-none!">
        <div className="[&_button.bg-primary]:bg-foreground flex flex-wrap items-stretch gap-3">
          <ResourceSearch
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />
          <RandomResourceSelector allResources={getAllResources()} />
        </div>
        <div className="max-md:-mx-gutter max-md:px-gutter mt-5 mb-12 max-md:[scrollbar-width:none] max-md:overflow-x-auto [&_button]:shrink-0 max-md:[&_button]:min-h-11 [&>div]:justify-start max-md:[&>div]:w-max max-md:[&>div]:flex-nowrap">
          <ResourceTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            tabsWithCounts={tabsWithCounts}
          />
        </div>
        <ResourceGrid
          resources={searchResults}
          displayedCount={displayedCount}
          onLoadMore={handleLoadMore}
          onTopicClick={handleSearchChange}
        />
      </div>

      <div className="pt-16">
        <LineFooter from="right" />
      </div>
    </Page>
  );
}
