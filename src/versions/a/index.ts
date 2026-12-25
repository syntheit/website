import type { VersionPages } from "@/versions";

export const pages: VersionPages = {
  home: () => import("./home"),
  about: () => import("./about"),
  work: () => import("./work"),
  languages: () => import("./languages"),
  photography: () => import("./photography"),
  resources: () => import("./resources"),
  notFound: () => import("./not-found"),
};
