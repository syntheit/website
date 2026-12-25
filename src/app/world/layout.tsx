import { Navbar } from "@/components/ui/navbar";
import { WorldFrame } from "@/components/world/WorldFrame";
import { versionedSlot } from "@/versions";

function WorldLayout({ children }: { children: React.ReactNode }) {
  return (
    <WorldFrame navbar={<Navbar className="relative" />}>{children}</WorldFrame>
  );
}

export default versionedSlot("worldLayout", WorldLayout);
