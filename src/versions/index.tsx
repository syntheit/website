import type { ReactNode } from "react";

interface SearchParams {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Every page a version can replace, with the props it receives. */
export interface PageProps {
  home: SearchParams;
  about: SearchParams;
  work: SearchParams;
  languages: SearchParams;
  photography: SearchParams;
  resources: SearchParams;
  world: SearchParams;
  country: SearchParams & { params: Promise<{ slug: string }> };
  worldLayout: { children: ReactNode };
  notFound: object;
}
export type PageName = keyof PageProps;

/** A server or client component for page K. */
export type Page<K extends PageName> = (
  props: PageProps[K],
) => ReactNode | Promise<ReactNode>;

export type VersionPages = {
  [K in PageName]?: () => Promise<{ default: Page<K> }>;
};

/** A page that follows ?v= in dev. In production it is just `Now`. */
export function versioned<K extends Exclude<PageName, "worldLayout" | "notFound">>(
  name: K,
  Now: Page<K>,
): Page<K> {
  if (process.env.NODE_ENV === "development") {
    return async function VersionedPage(props: PageProps[K]) {
      const { loadPage, Fallback } = await import("./dev/registry");
      const { v } = await props.searchParams;
      const Built = await loadPage(v, name);
      if (Built) return <Built {...props} />;
      return (
        <Fallback>
          <Now {...props} />
        </Fallback>
      );
    };
  }
  return Now;
}

/** Same, for layouts and not-found, which Next gives no searchParams. */
export function versionedSlot<K extends "worldLayout" | "notFound">(
  name: K,
  Now: Page<K>,
): Page<K> {
  if (process.env.NODE_ENV === "development") {
    return async function VersionedSlot(props: PageProps[K]) {
      const { renderSlot } = await import("./dev/registry");
      return renderSlot(name, Now, props);
    };
  }
  return Now;
}
