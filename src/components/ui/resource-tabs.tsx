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

export function ResourceTabs({ activeTab, onTabChange, tabsWithCounts }: ResourceTabsProps) {
  return (
    <div className="flex flex-wrap gap-[10px] justify-center">
      {tabsWithCounts.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`cursor-pointer rounded-full px-[18px] py-[8px] text-[13px] font-medium transition-all border-[1.5px] border-foreground ${
              isActive
                ? "bg-foreground text-card"
                : "bg-transparent text-muted-foreground hover:bg-foreground hover:text-card"
            }`}
          >
            {tab.name} ({tab.count})
          </button>
        );
      })}
    </div>
  );
}
