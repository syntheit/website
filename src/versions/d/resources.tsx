"use client";

import { RandomResourceSelector } from "@/components/ui/random-resource-selector";
import { ResourceGrid } from "@/components/ui/resource-grid";
import { ResourceSearch } from "@/components/ui/resource-search";
import { ResourceTabs } from "@/components/ui/resource-tabs";
import { resources } from "@/content/resources";
import { useResources } from "@/hooks/use-resources";
import { cn } from "@/lib/utils";
import {
  Masthead,
  NextStop,
  RoutePage,
  SiteFooter,
  Spine,
  heading,
  prose,
} from "./page";
import { Track } from "./track";

const HREF = "/resources";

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
    <RoutePage href={HREF}>
      <Masthead href={HREF} title={resources.title} />

      <section className="relative pt-12 pr-6 pb-16 pl-[var(--text)] md:pt-16 md:pr-[var(--gutter)] md:pb-32">
        <Spine href={HREF} from="above" className="xl:hidden" />
        <Track
          line="amber"
          shape="tl"
          className="top-[calc(-1*var(--t))] left-[var(--spine)] hidden h-1/2 w-[calc(var(--turn)+1px)] xl:block"
        />
        <Track
          line="amber"
          shape="bl"
          className="right-[calc(var(--gutter)+var(--turn))] bottom-0 left-[var(--spine)] hidden h-3/5 xl:block"
        />
        <p className={cn(prose, "max-w-[44rem] md:text-[20px]")}>
          {resources.intro}
        </p>
        <h2 className={cn(heading, "mt-14 mb-8 md:mt-20 md:mb-10")}>
          {resources.picksTitle}
        </h2>
        <ul className="space-y-6 md:space-y-7">
          {resources.picks.map((pick) => (
            <li
              key={pick.href}
              className="grid gap-x-12 gap-y-1 xl:grid-cols-[28rem_minmax(0,1fr)] xl:items-baseline"
            >
              <a
                href={pick.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-rust decoration-rust justify-self-start py-2 font-serif text-[24px] leading-[1.2] font-extrabold tracking-tight underline decoration-2 underline-offset-[5px] transition-colors md:py-0 md:text-[29px]"
              >
                {pick.label}
              </a>
              <p className="text-muted-foreground text-[17px] leading-[1.6] md:text-[18px]">
                {pick.line}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative pr-6 pl-[var(--text)] md:pr-[var(--gutter)] xl:pt-20 xl:pr-[calc(var(--gutter)+var(--t)+4rem)] xl:pl-[var(--gutter)]">
        <Spine href={HREF} className="xl:hidden" />
        <Track
          line="amber"
          shape="tr"
          className="top-[calc(-1*var(--t))] right-[var(--gutter)] bottom-0 hidden w-[calc(var(--turn)+1px)] xl:block"
        />
        <div className="flex flex-wrap items-stretch gap-3 md:items-center">
          <ResourceSearch
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />
          <RandomResourceSelector allResources={getAllResources()} />
        </div>
        <div className="mt-6 [&_button]:min-h-11 md:[&_button]:min-h-0 [&>div]:justify-start">
          <ResourceTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            tabsWithCounts={tabsWithCounts}
          />
        </div>
        <div className="mt-10 [&_.group]:translate-y-0! [&_.group]:rounded-lg [&_.group]:shadow-none!">
          <ResourceGrid
            resources={searchResults}
            displayedCount={displayedCount}
            onLoadMore={handleLoadMore}
            onTopicClick={handleSearchChange}
          />
        </div>
      </section>

      <NextStop href={HREF} from="right" />
      <SiteFooter />
    </RoutePage>
  );
}
