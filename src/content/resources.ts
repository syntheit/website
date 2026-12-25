import type { PageMeta, TextLink } from "./types";

export const resourcesMeta: PageMeta = {
  title: "Resources",
  description: "Links I've saved. More than half are Wikipedia articles.",
  path: "/resources",
};

/** A link with one line about what it is. */
export interface Pick extends TextLink {
  line: string;
}

export const resources = {
  title: "Resources",
  intro:
    "Links I've saved and would be annoyed to lose. More than half of them are Wikipedia articles, and a lot of it is about borders, languages and odd places.",
  picksTitle: "A few to start with",
  picks: [
    {
      label: "Y Wladfa",
      href: "https://en.wikipedia.org/wiki/Y_Wladfa",
      line: "A Welsh colony in Patagonia. Some people there still speak Welsh.",
    },
    {
      label: "Fordlândia",
      href: "https://en.wikipedia.org/wiki/Fordl%C3%A2ndia",
      line: "A town Henry Ford built in the Amazon to get rubber for his tires.",
    },
    {
      label: "Surzhyk",
      href: "https://en.wikipedia.org/wiki/Surzhyk",
      line: "A mix of Ukrainian and Russian that people speak in Ukraine.",
    },
    {
      label: "The Swedish embassy in Pyongyang",
      href: "https://en.wikipedia.org/wiki/Embassy_of_Sweden,_Pyongyang",
      line: "It represents the United States in North Korea, because the US doesn't have an embassy there.",
    },
    {
      label: "Rent a Trabi in Budapest",
      href: "https://gotrabigobudapest.com/",
      line: "Tours of Budapest in a Trabant, the old East German car.",
    },
  ] satisfies Pick[],
  search: "Search all resources",
  clearSearch: "Clear search",
  /** Names for the icon buttons on a card. The title goes after them. */
  copyLink: "Copy link",
  openLink: "Open link",
  random: { idle: "Random one", rolling: "Picking one", again: "Another one" },
  empty: {
    title: "Nothing found",
    text: "Try a different search or another category.",
  },
  loadMore: "Load more",
};
