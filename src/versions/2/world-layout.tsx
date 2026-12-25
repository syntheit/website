import type { ReactNode } from "react";
import { WorldFrame } from "@/components/world/WorldFrame";
import { Navbar } from "./navbar";

export default function WorldLayout({ children }: { children: ReactNode }) {
  return (
    <WorldFrame navbar={<Navbar className="relative" />}>{children}</WorldFrame>
  );
}
