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
  /**
   * Five links a day, see lib/daily. Chosen by hand, so nothing grim, dead or
   * behind a login. The ones in `picks` keep the line written there.
   */
  today: {
    title: "Today's picks",
    pool: [
      // Wikipedia, his old picks among them.
      {
        perDay: 2,
        items: [
          "https://en.wikipedia.org/wiki/Raising_of_Chicago",
          "https://en.wikipedia.org/wiki/Y_Wladfa",
          "https://en.wikipedia.org/wiki/Kei_truck",
          "https://en.wikipedia.org/wiki/Peanut_Hole",
          "https://en.wikipedia.org/wiki/Cia-Cia_language",
          "https://en.wikipedia.org/wiki/Barkley_Marathons",
          "https://en.wikipedia.org/wiki/Fordl%C3%A2ndia",
          "https://en.wikipedia.org/wiki/Eternal_September",
          "https://en.wikipedia.org/wiki/Kintsugi",
          "https://en.wikipedia.org/wiki/U%C5%BEupis",
          "https://en.wikipedia.org/wiki/Hoover_free_flights_promotion",
          "https://en.wikipedia.org/wiki/Sun_dog",
          "https://en.wikipedia.org/wiki/Surzhyk",
          "https://en.wikipedia.org/wiki/Derinkuyu_underground_city",
          "https://en.wikipedia.org/wiki/Chess_boxing",
          "https://en.wikipedia.org/wiki/2012_Summer_Olympics_and_Paralympics_gold_post_boxes",
          "https://en.wikipedia.org/wiki/Embassy_of_Sweden,_Pyongyang",
          "https://en.wikipedia.org/wiki/Glagolitic_script",
          "https://en.wikipedia.org/wiki/Trans-Taiga_Road",
          "https://en.wikipedia.org/wiki/Dassler_brothers_feud",
          "https://en.wikipedia.org/wiki/Dalmatian_language",
          "https://en.wikipedia.org/wiki/Wigwam_Motel",
          "https://en.wikipedia.org/wiki/Cliff_Young_(athlete)",
          "https://en.wikipedia.org/wiki/Tally_marks",
          "https://en.wikipedia.org/wiki/Pyramiden",
          "https://en.wikipedia.org/wiki/Mate_(drink)",
          "https://en.wikipedia.org/wiki/Rednaxela_Terrace",
          "https://en.wikipedia.org/wiki/Dracaena_cinnabari",
          "https://en.wikipedia.org/wiki/Roland_TR-808",
          "https://en.wikipedia.org/wiki/Freedom_to_roam",
          "https://en.wikipedia.org/wiki/Turned_A",
          "https://en.wikipedia.org/wiki/World_Nomad_Games",
          "https://en.wikipedia.org/wiki/Seattle_Underground",
          "https://en.wikipedia.org/wiki/Pseudo-anglicism",
          "https://en.wikipedia.org/wiki/Republic_of_Vev%C4%8Dani",
          "https://en.wikipedia.org/wiki/Cha_chaan_teng",
          "https://en.wikipedia.org/wiki/Disgusted_of_Tunbridge_Wells",
          "https://en.wikipedia.org/wiki/Tynwald",
          "https://en.wikipedia.org/wiki/Giant's_Causeway",
          "https://en.wikipedia.org/wiki/RAS_syndrome",
          "https://en.wikipedia.org/wiki/Naha_Great_Tug-of-War_Festival",
          "https://en.wikipedia.org/wiki/Songkran_(Thailand)",
        ],
      },
      // To read.
      {
        perDay: 1,
        items: [
          "https://kottke.org/21/03/the-invention-of-a-new-pasta-shape",
          "https://www.rbth.com/travel/333851-russian-shortest-metro-omsk/amp",
          "https://www.folklore.org/0-index.html",
          "https://www.thomasthwaites.com/the-toaster-project/",
          "https://www.slate.com/articles/life/signs/2010/03/the_big_red_word_vs_the_little_green_man.html",
          "https://www.popsci.com/environment/mystery-mole/",
          "https://www.bbc.com/travel/article/20210323-where-people-go-to-bars-to-drink-milk",
          "https://www.theparisreview.org/blog/2011/12/05/document-the-symbolism-survey/",
          "https://www.coffeeordie.com/article/east-germany-coffee",
          "https://invertedpassion.com/why-time-seems-to-pass-faster-as-we-age/",
          "https://www.fieggen.com/shoelace/secureknot.htm",
          "https://www.slate.com/blogs/the_eye/2014/04/17/the_citicorp_tower_design_flaw_that_could_have_wiped_out_the_skyscraper.html",
          "https://universitytimes.ie/2021/03/you-wouldnt-exist-without-europe-the-phenomenon-of-erasmus-babies/",
          "https://www.cntraveler.com/stories/2016-03-04/the-worlds-largest-desert-island-is-in-canada",
          "https://lopespm.com/notes/2023/07/02/writing-as-a-form-of-thinking.html",
          "https://lock.cmpxchg8b.com/linux123.html",
          "https://www.dcrainmaker.com/2025/03/strava-bans-user-for-running-in-north-korea.html",
          "https://geoffboeing.com/2018/07/city-street-orientations-world/",
        ],
      },
      // To watch or listen to.
      {
        perDay: 1,
        items: [
          "https://www.youtube.com/@jetlagthegame",
          "https://www.youtube.com/@TechnologyConnections",
          "https://lateralcast.com/",
          "https://www.youtube.com/@Asianometry",
          "https://www.youtube.com/@RobWords",
          "https://www.youtube.com/@ItchyBoots",
          "https://www.lingthusiasm.com/",
          "https://www.youtube.com/@TheB1M",
          "https://www.youtube.com/@TomScottGo",
          "https://www.youtube.com/@shiey",
          "https://www.youtube.com/@halfasinteresting",
          "https://www.youtube.com/@TomStantonEngineering",
          "https://www.acquired.fm/",
          "https://www.youtube.com/@companyman114",
          "https://www.youtube.com/@veritasium",
          "https://www.youtube.com/@PeterSantenello",
          "https://www.youtube.com/@Wendoverproductions",
        ],
      },
      // Places, tools and games.
      {
        perDay: 1,
        items: [
          "https://travle.earth/",
          "https://www.atlasobscura.com/",
          "https://mystery.knightlab.com/",
          "https://lanparty.house",
          "https://wikiexplora.com/",
          "https://platesmania.com/",
          "https://oec.world/en/games/tradle",
          "https://www.searchenginemap.com/",
          "https://us.openfoodfacts.org/",
          "https://mob-rule.com/home",
          "https://geohints.com/",
          "https://chevy.oldcarmanualproject.com/",
          "https://gotrabigobudapest.com/",
          "https://en.eurovelo.com/",
          "https://www.losethevery.com/",
          "https://archive.org/details/the-beos-bible/mode/1up",
          "https://1001albumsgenerator.com/",
          "https://www.easy-languages.org/",
          "https://oec.world/en",
          "https://tv.garden/",
          "https://mystery-o-matic.com/en/",
          "https://veloplanner.com/",
          "https://www.plonkit.net/guide",
        ],
      },
    ],
  },
  search: "Search all resources",
  clearSearch: "Clear search",
  showAll: "Show all",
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
