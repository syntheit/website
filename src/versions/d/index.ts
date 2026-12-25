import type { VersionPages } from "@/versions";

/**
 * D, "Routes". Every page is on a line, and the nav says which one. Home is
 * where the four lines run together before each turns off to its page.
 */
export const pages: VersionPages = {
  home: () => import("./home"),
  about: () => import("./about"),
  work: () => import("./work"),
  languages: () => import("./languages"),
  photography: () => import("./photography"),
  resources: () => import("./resources"),
  worldLayout: () => import("./world-layout"),
  notFound: () => import("./not-found"),
};
