import { links } from "./site";
import type { PageMeta, TextSection } from "./types";

export const languagesMeta: PageMeta = {
  title: "Languages",
  description:
    "Where each of my languages came from, and the mistakes I make when they mix.",
  path: "/languages",
};

export type LanguageId = "en" | "uk" | "ru" | "fr" | "es" | "pt";

export interface Language {
  id: LanguageId;
  name: string;
  nativeName: string;
  /** Where it came from, in one sentence. */
  line: string;
  /**
   * When it entered my life. `year` only where there's a record of it, and it's
   * when I started using or studying the language, not a level.
   */
  since: { stage: "childhood" | "middle school" | "adult"; year?: number };
}

/** Something I said wrong because another language got in the way. */
export interface Mistake {
  /** The language I was speaking. */
  speaking: LanguageId;
  said: string;
  /** What it should have been. More than one if there are options. */
  meant: string[];
  /** The language that caused it. More than one if it could be either. */
  from: LanguageId[];
  /** In English. */
  gloss: string;
}

export const languages = {
  title: "Languages",
  intro: [
    "I learned Spanish by moving to Buenos Aires and talking to people. Flashcards have never stuck for me. What sticks is using the language for something real, even if the stakes are just being funny at an asado.",
    "I do take weekly lessons too. And when I switch languages, it takes me about 20 minutes to get going.",
  ],
  listTitle: "Where each one came from",
  /** In the order I learned them. */
  list: [
    {
      id: "en",
      name: "English",
      nativeName: "English",
      line: "I grew up with it.",
      since: { stage: "childhood" },
    },
    {
      id: "uk",
      name: "Ukrainian",
      nativeName: "Українська",
      line: "I've known some since I was a kid.",
      since: { stage: "childhood" },
    },
    {
      id: "ru",
      name: "Russian",
      nativeName: "Русский",
      line: "It came more easily because I already had some Ukrainian.",
      since: { stage: "childhood", year: 2025 },
    },
    {
      id: "fr",
      name: "French",
      nativeName: "Français",
      line: "I started in middle school, and films and music kept it going.",
      since: { stage: "middle school" },
    },
    {
      id: "es",
      name: "Spanish",
      nativeName: "Español",
      line: "From living in Buenos Aires.",
      since: { stage: "adult", year: 2024 },
    },
    {
      id: "pt",
      name: "Portuguese",
      nativeName: "Português",
      line: "From Brazilian friends and trips to the south of Brazil.",
      since: { stage: "adult", year: 2025 },
    },
  ] satisfies Language[],
  mistakesTitle: "Mistakes I've made",
  mistakesIntro:
    "I keep a list of my mistakes. These are some where another language got in the way.",
  mistakeLabels: {
    said: "Mistake",
    meant: "Should be",
    from: "Because of",
    gloss: "In English",
  },
  mistakes: [
    {
      speaking: "es",
      said: "un otro chat",
      meant: ["otro chat"],
      from: ["fr"],
      gloss: "another chat",
    },
    {
      speaking: "es",
      said: "todas las informaciones",
      meant: ["toda la información"],
      from: ["fr"],
      gloss: "all the information",
    },
    {
      speaking: "es",
      said: "hago un error",
      meant: ["me equivoco", "la pifio"],
      from: ["en"],
      gloss: "I make a mistake",
    },
    {
      speaking: "es",
      said: "no está usado acá",
      meant: ["no se usa acá"],
      from: ["en"],
      gloss: "it isn't used here",
    },
    {
      speaking: "es",
      said: "depender en",
      meant: ["depender de"],
      from: ["en"],
      gloss: "to depend on",
    },
    {
      speaking: "ru",
      said: "заробити",
      meant: ["заработать"],
      from: ["uk"],
      gloss: "to earn",
    },
  ] satisfies Mistake[],
  sections: [
    {
      title: "What I've noticed",
      paragraphs: [
        "Words from the wrong language come up every day. In some situations I do math in my head in Spanish.",
        "For a while I didn't really use French, because I was focused on Spanish. When I came back to it, it was better than before. I think the Spanish helped.",
      ],
    },
    {
      title: "What's helped",
      paragraphs: [
        "It helps a lot to have people around who speak the language. Watching films with subtitles in the same language helps too. I watched Amélie in French with French subtitles.",
      ],
    },
  ] satisfies TextSection[],
  closing: {
    text: "If you want to practice any of these, write to me.",
    links: [links.email, links.telegram],
  },
};
