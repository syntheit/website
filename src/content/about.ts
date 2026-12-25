import type { PageMeta, TextSection } from "./types";

export const aboutMeta: PageMeta = {
  title: "About",
  description:
    "How I ended up in Buenos Aires, what I do on a normal day, and some quotes I like.",
  path: "/about",
};

export interface Quote {
  text: string;
  author: string;
  /** Where the line comes from. Missing when there's no source for it. */
  source?: string;
  /** People credit the line to the author, but nobody has found the original. */
  attributed?: boolean;
}

export const about = {
  title: "About",
  photo: { src: "/profile.webp", alt: "Daniel Miller" },
  sections: [
    {
      title: "How I got here",
      paragraphs: [
        "I moved to Buenos Aires in December 2024. I was studying computer science and economics at RPI, in upstate New York, and I left to come here.",
        "I'd wanted to live abroad since I was 16. Back then I was fixated on Switzerland. By 17 my two options were college or Argentina, and I did college first.",
        "Argentina is a lot more chaotic than Switzerland, which is part of why I picked it. I can't imagine living anywhere else now.",
        "I got into computers as a kid. I put Linux on a Chromebook, and after that on an old laptop that cost $13 at a flea market.",
      ],
    },
    {
      title: "Day to day",
      paragraphs: [
        "I drink a lot of mate, and I keep notes on every yerba I try. I like them without stems or ground fine, and I don't care much about the brand. My favorite is Kurupí with mint and boldo.",
        "I bike pretty much everywhere, and I cook from scratch most of the time. I also run, and I climb on and off. I'd like to still be doing that when I'm 80.",
        "I'm happy just sitting in a park and watching life happen.",
      ],
    },
    {
      title: "Cooking",
      paragraphs: [
        "When I cook, I make a big batch of chicken and vegetables in a wok, and I eat it for lunch and dinner until it runs out. That way I don't have to decide what to eat every day.",
        "I put red lentils in with the rice, which makes it more filling. I go through a lot of kefir too.",
      ],
    },
    {
      title: "Getting around",
      paragraphs: [
        "Buenos Aires is flat, and I hardly ever use the easy gears on my bike. Biking is also how I explore the city.",
        "I learned to drive stick and bought a car so I could see more of the country. On past road trips I often slept in the front seat, so I wanted a car where the seats recline well.",
      ],
    },
    {
      title: "What I watch",
      paragraphs: [
        "One of my favorite films is Mr. Nobody. A very old man looks back on all the lives he could have had. In one of them he makes his decisions by flipping a coin. I've thought about doing that with a 50p coin I have.",
        "I also love Almost Famous. It's about a teenager who goes on tour with a band to write about them, and he has my last name.",
        "On YouTube I like Shiey, who travels on freight trains and hardly edits his videos. I find them calming.",
      ],
    },
    {
      title: "Music",
      paragraphs: [
        "I listen to a lot of French music, like Françoise Hardy and L'Impératrice, plus Fishmans and electronic music like No Mana and Sysdemes.",
        "L'Impératrice sound a bit like Daft Punk, but as a live band. Fishmans are from Japan, and the song of theirs I love is Long Season. It's 35 minutes long.",
      ],
    },
  ] satisfies TextSection[],
  quotesTitle: "Quotes I like",
  quotes: [
    {
      text: "Every action you take is a vote for the type of person you wish to become.",
      author: "James Clear",
      source: "Atomic Habits",
    },
    {
      text: "You're under no obligation to be the same person you were 5 minutes ago.",
      author: "Alan Watts",
      attributed: true,
    },
    {
      text: "Most of what slows things down is taking too long to make decisions.",
      author: "Jeff Bezos",
      attributed: true,
    },
    {
      text: "People seem not to see that their opinion of the world is also a confession of character.",
      author: "Ralph Waldo Emerson",
      source: "The Conduct of Life",
    },
    {
      text: "We must all suffer from one of two pains: the pain of discipline or the pain of regret.",
      author: "Jim Rohn",
      source: "The Treasury of Quotes",
    },
    {
      text: "Of all men's miseries the bitterest is this: to know so much and to have control over nothing.",
      author: "Herodotus",
      source: "Histories, 9.16",
    },
    {
      text: "The mass of men lead lives of quiet desperation.",
      author: "Henry David Thoreau",
      source: "Walden",
    },
  ] satisfies Quote[],
};
