import { Turn } from "@/components/stripes";
import { Footer } from "@/components/ui/footer";
import { Page } from "@/components/ui/page";
import { h1, prose, titleTop } from "@/components/ui/text-styles";
import { resources } from "@/content/resources";
import { cn } from "@/lib/utils";
import { Navbar } from "./navbar";
import { ResourcesIndex } from "./resources-index";

export default function ResourcesPage() {
  return (
    <Page>
      <div className="relative">
        <Turn
          corner="bl"
          className="top-0 h-[calc(5.4375rem+var(--band))] md:h-[calc(6.875rem+var(--band))]"
        />
        <Navbar />
        <div
          className={cn(
            titleTop,
            "px-gutter relative gap-16 pb-10 lg:grid lg:grid-cols-[1fr_minmax(0,560px)] lg:pb-20",
          )}
        >
          <h1 className={h1}>{resources.title}</h1>
          <p className={cn(prose, "mt-6 max-w-[560px] lg:mt-0 lg:pt-16")}>
            {resources.intro}
          </p>
        </div>
      </div>
      <ResourcesIndex />
      <div className="pt-16">
        <Footer from="right" />
      </div>
    </Page>
  );
}
