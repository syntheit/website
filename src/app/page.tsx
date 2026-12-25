import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { StripeSnake } from "@/components/stripe-snake";
import { versioned } from "@/versions";
import Link from "next/link";

const socialLinks = [
  { href: "https://www.linkedin.com/in/daniel-m-miller", text: "LinkedIn" },
  { href: "https://github.com/syntheit", text: "GitHub" },
  { href: "https://open.spotify.com/user/312k3mbad43po7ghp67ralyw2j6q", text: "Spotify" },
  { href: "https://www.pexels.com/@daniel-miller-2106839", text: "Photos" },
  { href: "http://beliapp.co/app/synzeit", text: "Beli" },
];

const projectCards = [
  {
    tag: "Finance",
    title: "Retrospend",
    description: "Personal finance app for tracking expenses, wealth, and multi-currency transactions with exchange rate integration.",
    href: "https://retrospend.app",
  },
  {
    tag: "Curated",
    title: "Cool Resources",
    description: "700+ curated websites, tools, articles, and resources I find interesting and useful. From coding to history.",
    href: "/resources",
  },
  {
    tag: "Travel",
    title: "World Atlas",
    description: "A personal atlas of 1,900+ places across 28 countries: restaurants, cafes, museums, hikes, and more.",
    href: "/world",
  },
  {
    tag: "Learning",
    title: "Language Journey",
    description: "6 languages and counting. Resources, strategies, and the ongoing journey of a polyglot in Buenos Aires.",
    href: "/languages",
  },
  {
    tag: "Art",
    title: "Photography",
    description: "Capturing moments from travels and daily life. Landscapes, street photography, and everything in between.",
    href: "/photography",
  },
];

function HomePage() {
  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden">
      <StripeSnake />

      <Shell className="z-[1]">
        <Navbar />

        {/* Hero Section */}
        <section className="max-w-[640px] pt-[100px] pb-[120px] sm:pb-[169px] px-gutter">
          <h1 className="font-serif text-[48px] md:text-[64px] font-[900] leading-[1.05] mb-6 tracking-tight text-foreground">
            Daniel Miller
          </h1>
          <p className="text-[17px] leading-[1.75] text-muted-foreground max-w-[460px] mb-9">
            Programmer, entrepreneur, and perpetual learner building things
            in Buenos Aires while chasing marathons, languages, and whatever
            comes next.
          </p>
          <div className="flex gap-[10px] flex-wrap">
            {socialLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-[9px] border-[1.5px] border-foreground rounded-full text-foreground text-[13px] font-medium hover:bg-foreground hover:text-card transition-all"
              >
                {link.text}
              </a>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-[72px] px-gutter">
          <h2 className="font-serif text-[36px] font-extrabold mb-3 tracking-tight">
            Explore My Work
          </h2>
          <p className="text-muted-foreground text-[15px] mb-10">
            What I build, collect, and keep track of
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {projectCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group bg-card rounded-2xl p-8 border-[1.5px] border-border hover:-translate-y-[5px] hover:shadow-[0_12px_32px_rgba(59,35,20,0.1)] hover:border-primary transition-all cursor-pointer block"
              >
                <span className="inline-block text-[11px] uppercase tracking-[1.5px] text-rust font-semibold mb-[14px] px-[10px] py-1 bg-primary/8 rounded">
                  {card.tag}
                </span>
                <h3 className="font-serif text-[21px] font-bold mb-[10px]">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-[1.65]">
                  {card.description}
                </p>
                <span className="inline-block mt-4 text-[13px] font-semibold text-rust">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="py-[72px] px-gutter">
          <div>
            <h2 className="font-serif text-[36px] font-extrabold mb-5 tracking-tight">
              About Me
            </h2>
            <p className="text-base leading-[1.75] text-muted-foreground mb-4 max-w-[500px]">
              I&apos;m 22, from the Chicago suburbs, and I&apos;ve been living
              in Buenos Aires for about a year and a half. I left RPI halfway
              through a CS and Economics degree to move here, and it
              didn&apos;t take long for this city to feel like home.
            </p>
            <p className="text-base leading-[1.75] text-muted-foreground mb-4 max-w-[500px]">
              During the day I write code for New Reach, mostly on the
              infrastructure side. The rest of my time goes to running,
              climbing, cooking, languages, and building Retrospend at night.
            </p>
          </div>
        </section>

        <Footer />
      </Shell>
    </main>
  );
}

export default versioned("home", HomePage);
