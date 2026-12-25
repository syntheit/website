import { links } from "./site";
import type { PageMeta, TextLink } from "./types";

export const workMeta: PageMeta = {
  title: "Work",
  description:
    "Linux on old phones, a finance app called Retrospend, and where I've worked.",
  path: "/work",
};

export interface Project {
  /** Anchor on the page, e.g. /work#phones. */
  id: string;
  title: string;
  paragraphs: string[];
  /** Plain facts, one sentence each. */
  features: string[];
  links: TextLink[];
}

export interface Job {
  role: string;
  place: string;
  /** YYYY-MM. */
  start: string;
  /** YYYY-MM, or null if I'm still there. */
  end: string | null;
  /** The dates in words. */
  when: string;
  line: string;
}

export const work = {
  title: "Work",
  projects: [
    {
      id: "phones",
      title: "Linux on old phones",
      paragraphs: [
        "This site is served from a Pixel 6 Pro with a cracked screen. It's been running since April 2026. The phone still has Android on it, and NixOS runs inside that in a virtual machine.",
        "Android likes to kill things in the background. I have a startup script that stops it from killing the virtual machine, and restarts it if it dies anyway.",
        "I also set up a OnePlus 6T with NixOS, to use as a normal phone. I built small apps for it: Telegram, email, passwords, notes, stocks and a calculator. Some of the camera fixes are mine too. Other people wrote the autofocus and I tuned it.",
        "That one is paused. It can't wake up from sleep, and I don't use it as my phone.",
      ],
      features: [],
      links: [
        { label: "Email app", href: "https://github.com/syntheit/courier" },
        { label: "Password app", href: "https://github.com/syntheit/warden" },
        { label: "Notes app", href: "https://github.com/syntheit/jotter" },
        { label: "Stocks app", href: "https://github.com/syntheit/bourse" },
        { label: "Calculator", href: "https://github.com/syntheit/calculator" },
      ],
    },
    {
      id: "retrospend",
      title: "Retrospend",
      paragraphs: [
        "Retrospend is a personal finance app I built. It handles more than one currency, and you can split costs with other people. I use it every day in pesos. It's open source (GPL-3.0), and you can host it yourself.",
      ],
      features: [
        "If you pay for a friend, only your share counts against your budget.",
        "You get one balance per person, even if you split things on different trips.",
        "It keeps the official and blue peso rates separate.",
        "It works with more than 100 currencies.",
      ],
      links: [
        { label: "retrospend.app", href: "https://retrospend.app" },
        {
          label: "Retrospend on GitHub",
          href: "https://github.com/syntheit/retrospend",
        },
      ],
    },
    {
      id: "new-reach",
      title: "New Reach",
      paragraphs: [
        "New Reach runs communities, training and software for people in real estate. I built the system that sets up and updates the company's Macs, and I work on the internal app its staff use.",
      ],
      features: [],
      links: [],
    },
  ] satisfies Project[],
  jobsTitle: "Where I've worked",
  jobs: [
    {
      role: "Software engineer",
      place: "New Reach",
      start: "2025-12",
      end: null,
      when: "Since December 2025",
      line: "The Macs and the internal app.",
    },
    {
      role: "Full-stack developer",
      place: "Rensselaer Union",
      start: "2024-07",
      end: "2025-03",
      when: "July 2024 to March 2025",
      line: "Software for the student union and clubs at RPI.",
    },
    {
      role: "Intern",
      place: "GlobalFoundries",
      start: "2023-05",
      end: "2024-08",
      when: "Summers of 2023 and 2024",
      line: "A web app for wafer quality data.",
    },
    {
      role: "Software developer intern",
      place: "UncommonX",
      start: "2021-07",
      end: "2022-08",
      when: "July 2021 to August 2022",
      line: "I started this one in high school.",
    },
  ] satisfies Job[],
  educationTitle: "School",
  education: {
    subject: "Computer science and economics",
    place: "Rensselaer Polytechnic Institute (RPI)",
    start: "2022",
    end: "2024",
    when: "2022 to 2024",
    line: "I left before finishing to move to Buenos Aires.",
  },
  more: {
    label: "There's more on my GitHub.",
    href: links.github.href,
  } satisfies TextLink,
};
