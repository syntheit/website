import { WorldSidebar } from "@/components/world/WorldSidebar";
import { Navbar } from "./navbar";

export default function WorldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-background relative flex h-screen flex-col overflow-hidden">
      {/* Full-height sidebar background so the color extends behind the nav */}
      <div className="bg-sidebar border-foreground/10 absolute inset-y-0 left-0 hidden w-[280px] border-r lg:block" />
      <Navbar className="relative" />
      <div className="relative flex flex-1 overflow-hidden">
        <WorldSidebar />
        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </main>
  );
}
