"use client";

interface Tab {
  id: string;
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
  count: number;
}

interface ResourceTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  tabsWithCounts: Tab[];
}

export function ResourceTabs({
  activeTab,
  onTabChange,
  tabsWithCounts,
}: ResourceTabsProps) {
  return (
    <div className="flex gap-[10px] max-md:w-max md:flex-wrap">
      {tabsWithCounts.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`border-foreground shrink-0 cursor-pointer rounded-full border-[1.5px] px-[18px] py-[8px] text-[0.8125rem] font-medium transition-all max-md:min-h-11 pointer-coarse:min-h-11 ${
              isActive
                ? "bg-foreground text-card"
                : "text-muted-foreground hover:bg-foreground hover:text-card bg-transparent"
            }`}
          >
            {tab.name} ({tab.count})
          </button>
        );
      })}
    </div>
  );
}
