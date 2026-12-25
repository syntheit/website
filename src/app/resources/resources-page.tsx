"use client";

import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { RandomResourceSelector } from "@/components/ui/random-resource-selector";
import { ResourceTabs } from "@/components/ui/resource-tabs";
import { ResourceSearch } from "@/components/ui/resource-search";
import { ResourceGrid } from "@/components/ui/resource-grid";
import { ResourceHero } from "@/components/ui/resource-hero";
import { Shell } from "@/components/ui/shell";
import { StripeDivider } from "@/components/ui/stripe-divider";
import { useResources } from "@/hooks/use-resources";

export function ResourcesPage() {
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
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Shell>
        <Navbar />

        {/* Page Header */}
        <ResourceHero />

        {/* Filter Pills */}
        <div className="px-gutter pb-8">
          <ResourceTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            tabsWithCounts={tabsWithCounts}
          />
        </div>

        {/* Search + Random Row */}
        <div className="px-gutter pb-8">
          <div className="max-w-4xl mx-auto flex flex-wrap gap-3 items-stretch sm:items-center">
            <ResourceSearch
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
            />
            <RandomResourceSelector allResources={getAllResources()} />
          </div>
        </div>

        {/* Stripe Divider */}
        <StripeDivider />

        {/* Resource Grid */}
        <section className="px-gutter py-16">
          <ResourceGrid
            resources={searchResults}
            displayedCount={displayedCount}
            onLoadMore={handleLoadMore}
            onTopicClick={(t) => handleSearchChange(t)}
          />
        </section>

        {/* Stripe Divider (reversed) */}
        <StripeDivider reversed />

        <Footer />
      </Shell>
    </main>
  );
}
