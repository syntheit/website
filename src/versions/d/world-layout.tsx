import "./routes.css";

import type { CSSProperties, ReactNode } from "react";
import { WorldSidebar } from "@/components/world/WorldSidebar";
import { Header } from "./header";
import { stemInset } from "./lines";
import { Track } from "./track";

/** The same map as now. The line comes in beside World and runs along the top. */
export default function WorldLayout({ children }: { children: ReactNode }) {
  return (
    <main
      data-line="orange"
      className="routes bg-background relative flex h-screen flex-col overflow-hidden"
      style={
        {
          "--stem-xl": `${stemInset("/world")}px`,
          "--single": "10px",
          "--inside": "16px",
        } as CSSProperties
      }
    >
      <div className="bg-sidebar border-foreground/10 absolute inset-y-0 left-0 hidden w-[280px] border-r lg:block" />
      <div className="max-w-shell relative mx-auto w-full">
        <Header />
        <Track
          line="orange"
          shape="br"
          className="inset-y-0 right-[var(--stem)] left-[calc(50%-50vw)]"
        />
      </div>
      <div className="relative flex flex-1 overflow-hidden">
        <WorldSidebar />
        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </main>
  );
}
