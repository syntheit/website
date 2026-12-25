import type { VersionPages } from "@/versions";

export const pages: VersionPages = {
  home: () => import("./home"),
  about: () => import("./about"),
  work: () => import("./work"),
  languages: () => import("./languages"),
  photography: () => import("./photography"),
  resources: () => import("./resources"),
  world: () => import("./world"),
  country: () => import("./country"),
  worldLayout: () => import("./world-layout"),
  notFound: () => import("./not-found"),
};
