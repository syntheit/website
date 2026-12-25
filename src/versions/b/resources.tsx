"use client";

import { Navbar } from "@/components/ui/navbar";
import { RandomResourceSelector } from "@/components/ui/random-resource-selector";
import { ResourceGrid } from "@/components/ui/resource-grid";
import { ResourceSearch } from "@/components/ui/resource-search";
import { ResourceTabs } from "@/components/ui/resource-tabs";
import { Shell } from "@/components/ui/shell";
import { resources } from "@/content/resources";
import { useResources } from "@/hooks/use-resources";
import { Heading, Page, PageTitle, Section, Sheet } from "./page";
import { Turn } from "./route";

export default function Resources() {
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
      <Shell>
        <Navbar />
        <PageTitle className="px-gutter -ml-[0.03em] pt-4 text-[min(16.4vw,206px)] lg:pt-14 lg:text-[min(14.4vw,206px)]">
          {resources.title}
        </PageTitle>
      </Shell>

      <Section
        className="pt-8 lg:pt-14 lg:pb-16"
        stripes={
          <Turn
            from="right"
            to="var(--lane-left)"
            at="60%"
            className="max-lg:hidden"
          />
        }
      >
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <p className="font-serif text-[21px] leading-[1.5] text-pretty lg:col-span-5 lg:text-[24px] xl:text-[30px] xl:leading-[1.4]">
            {resources.intro}
          </p>
          <div className="max-lg:-mx-gutter max-lg:px-gutter relative max-lg:pt-[calc(var(--turn)+1rem)] lg:col-span-7 lg:col-start-6">
            <Turn
              from="right"
              to="var(--lane-left)"
              at="0px"
              className="lg:hidden"
            />
            <Sheet>
              <Heading className="lg:text-[36px]">
                {resources.picksTitle}
              </Heading>
              <ul className="mt-6 space-y-6 lg:mt-9">
                {resources.picks.map((pick) => (
                  <li key={pick.href}>
                    <a
                      href={pick.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="decoration-rust hover:text-rust -my-2 inline-block py-2 font-serif text-[22px] leading-[1.3] font-bold underline decoration-[1.5px] underline-offset-[5px] transition-colors lg:text-[26px]"
                    >
                      {pick.label}
                    </a>
                    <p className="text-muted-foreground mt-1.5 text-[17px] leading-[1.55]">
                      {pick.line}
                    </p>
                  </li>
                ))}
              </ul>
            </Sheet>
          </div>
        </div>
      </Section>

      <div className="relative h-[calc(2*var(--turn)-var(--band)+1rem)] lg:hidden">
        <Turn
          from="var(--lane-left)"
          to="var(--lane-right)"
          going="right"
          at="calc(var(--turn) - var(--band) + 0.5rem)"
        />
      </div>

      <Section
        className="pb-[calc(var(--turn)+2rem)] lg:pb-[calc(var(--turn)+5rem)]"
        stripes={
          <>
            <Turn
              from="var(--lane-right)"
              to="left"
              at="calc(100% - var(--band) - 2rem)"
              className="lg:hidden"
            />
            <Turn
              from="var(--lane-left)"
              to="right"
              at="calc(100% - var(--band) - 5rem)"
              className="max-lg:hidden"
            />
          </>
        }
      >
        <Sheet className="soft-cards soft-panel space-y-6 lg:p-10">
          <div className="[&_input]:bg-background/60 flex flex-wrap items-stretch gap-3 [&_input]:min-h-12 [&_input]:text-[16px]">
            <ResourceSearch
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
            />
            <RandomResourceSelector allResources={getAllResources()} />
          </div>
          <div className="max-md:-mx-6 max-md:overflow-x-auto max-md:px-6 max-md:py-1 max-lg:[&_button]:min-h-11 max-md:[&_button]:px-3.5 [&>div]:justify-start max-md:[&>div]:w-max max-md:[&>div]:flex-nowrap max-md:[&>div]:gap-2">
            <ResourceTabs
              activeTab={activeTab}
              onTabChange={handleTabChange}
              tabsWithCounts={tabsWithCounts}
            />
          </div>
        </Sheet>
      </Section>

      <Shell className="px-gutter soft-cards">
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
