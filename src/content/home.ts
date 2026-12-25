import { links, site } from "./site";
import type { PageMeta, TextLink } from "./types";

export const homeMeta: PageMeta = {
  title: site.name,
  description:
    "I'm a programmer from the Chicago suburbs, and I live in Buenos Aires.",
  path: "/",
};

/** A link to another page, with a sentence about what's there. */
export interface Tile extends TextLink {
  text: string;
}

export const home = {
  title: site.name,
  photo: { src: "/profile.webp", alt: site.name },
  intro:
    "I'm from the Chicago suburbs, and I've lived in Buenos Aires since December 2024. I left college in New York to move here, and it didn't take long for it to feel like home. I'm a programmer at New Reach. I speak English, Spanish, French, Portuguese, Russian and Ukrainian, and I mix them up a lot.",
  links: [links.github, links.linkedin, links.email] satisfies TextLink[],
  tiles: [
    {
      label: "Work",
      href: "/work",
      text: "A finance app, Linux on old phones, and what I do at New Reach.",
    },
    {
      label: "Languages",
      href: "/languages",
      text: "The mistakes I make when my languages mix.",
    },
    {
      label: "The map",
      href: "/world",
      text: "Places I've saved around the world.",
    },
    {
      label: "Photos",
      href: "/photography",
      text: "Photos I've taken. They're free to use.",
    },
    {
      label: "Resources",
      href: "/resources",
      text: "Links I've saved, a lot of them from Wikipedia.",
    },
  ] satisfies Tile[],
};
