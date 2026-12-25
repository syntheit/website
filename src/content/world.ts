import type { PageMeta } from "./types";

export const worldMeta: PageMeta = {
  title: "World",
  description:
    "A map of places I've saved around the world. I haven't been to a lot of them yet.",
  path: "/world",
};

export const world = {
  title: "World",
  intro: "Places I've saved. I haven't been to a lot of them yet.",
};

export function countryMeta(slug: string, name: string): PageMeta {
  return {
    title: name,
    description: `Places and links I've saved for ${name}.`,
    path: `/world/${slug}`,
  };
}
