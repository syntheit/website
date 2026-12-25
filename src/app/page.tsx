import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { StripeSnake } from "@/components/stripe-snake";
import { home, homeMeta } from "@/content/home";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata(homeMeta);

function HomePage() {
  return (
    <main className="min-h-screen bg-background relative overflow-clip">
      <StripeSnake />

      <Shell className="z-[1]">
        <Navbar />

        {/* Hero Section */}
        <section className="max-w-[680px] pt-6 pb-[120px] sm:pb-[169px] px-gutter">
          <div className="mb-5 flex flex-col gap-5 sm:flex-row sm:items-center">
            <Image
              src={home.photo.src}
              alt={home.photo.alt}
              width={88}
              height={88}
              className="h-[88px] w-[88px] rounded-full object-cover"
              priority
            />
            <h1 className="font-serif text-[48px] md:text-[64px] font-[900] leading-[1.05] tracking-tight text-foreground">
              {home.title}
            </h1>
          </div>
          <p className="text-[17px] leading-[1.75] text-muted-foreground max-w-[580px] mb-6">
            {home.intro}
          </p>
          <div className="flex gap-[10px] flex-wrap">
            {home.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="px-5 py-[9px] border-[1.5px] border-foreground rounded-full text-foreground text-[13px] font-medium hover:bg-foreground hover:text-card transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>

        {/* Pages */}
        <section className="py-[72px] px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {home.tiles.map((tile) => (
              <Link
                key={tile.href}
                href={tile.href}
                className="group bg-card rounded-2xl p-8 border-[1.5px] border-border hover:-translate-y-[5px] hover:shadow-[0_12px_32px_rgba(59,35,20,0.1)] hover:border-primary transition-all cursor-pointer block"
              >
                <h2 className="font-serif text-[21px] font-bold mb-[10px]">
                  {tile.label}
                </h2>
                <p className="text-sm text-muted-foreground leading-[1.65]">
                  {tile.text}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <Footer />
      </Shell>
    </main>
  );
}

export default versioned("home", HomePage);
