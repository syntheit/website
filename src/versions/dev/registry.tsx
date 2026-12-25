import type { ReactNode } from "react";
import type { Page, PageName, PageProps, VersionPages } from "..";
import { Slot } from "./slot";
import { VERSIONS, isVersion, type Version } from "./versions";

const loaders: Record<Version, () => Promise<{ pages: VersionPages }>> = {
  a: () => import("../a"),
  b: () => import("../b"),
  c: () => import("../c"),
  d: () => import("../d"),
};

export async function loadPage<K extends PageName>(
  version: unknown,
  name: K,
): Promise<Page<K> | undefined> {
  if (!isVersion(version)) return undefined;
  const { pages } = await loaders[version]();
  return (await pages[name]?.())?.default;
}

/** Marks a page the chosen version hasn't built, so the bar can say so. */
export function Fallback({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <span hidden data-version-fallback />
    </>
  );
}

export async function renderSlot<K extends PageName>(
  name: K,
  Now: Page<K>,
  props: PageProps[K],
) {
  const built: Partial<Record<Version, ReactNode>> = {};
  for (const version of VERSIONS) {
    const Built = await loadPage(version, name);
    if (Built) built[version] = <Built {...props} />;
  }
  const now = <Now {...props} />;
  return (
    <Slot
      now={name === "notFound" ? <Fallback>{now}</Fallback> : now}
      built={built}
    />
  );
}
