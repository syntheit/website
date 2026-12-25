"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { isVersion, type Version } from "./versions";

export function Slot({
  now,
  built,
}: {
  now: ReactNode;
  built: Partial<Record<Version, ReactNode>>;
}) {
  const v = useSearchParams().get("v");
  return (isVersion(v) ? built[v] : undefined) ?? now;
}
