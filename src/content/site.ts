import type { TextLink } from "./types";

export const site = {
  name: "Daniel Miller",
  url: "https://matv.io",
  place: "Buenos Aires, Argentina",
  /** Under the name on the share image, and in the web app manifest. */
  tagline: "Programmer from the Chicago suburbs, living in Buenos Aires",
};

export const links = {
  github: { label: "GitHub", href: "https://github.com/syntheit" },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daniel-m-miller",
  },
  email: { label: "Email", href: "mailto:daniel@matv.io" },
  telegram: { label: "Telegram", href: "https://t.me/dmiller0" },
} satisfies Record<string, TextLink>;

export const nav: TextLink[] = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Languages", href: "/languages" },
  { label: "World", href: "/world" },
  { label: "Photos", href: "/photography" },
  { label: "Resources", href: "/resources" },
];

/** Names for the phone menu's icon buttons. */
export const menu = { open: "Open menu", close: "Close menu" };

export interface ContactMethod extends TextLink {
  /** Shown on the page, and what the copy button copies. */
  value: string;
}

export const contact = {
  button: "Contact",
  title: "Get in touch",
  intro:
    "Write to me if you want to practice a language, if you're coming to Buenos Aires, or if you have a question about something on the Work page.",
  methods: [
    { ...links.email, value: "daniel@matv.io" },
    { ...links.telegram, value: "@dmiller0" },
    {
      label: "Matrix",
      value: "@syntheit:matrix.org",
      href: "https://matrix.to/#/@syntheit:matrix.org",
    },
  ] satisfies ContactMethod[],
  copy: "Copy",
  copied: "Copied",
};

export const footer = {
  hosting: {
    label: "This site runs on an old Pixel phone.",
    href: "/work#phones",
  } satisfies TextLink,
  links: [links.github, links.linkedin, links.email, links.telegram],
};

export const notFound = {
  code: "404",
  title: "Page not found",
  text: "This page doesn't exist. It might have moved.",
  links: [
    { label: "Go home", href: "/" },
    { label: "About me", href: "/about" },
  ] satisfies TextLink[],
};
