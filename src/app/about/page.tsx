import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { StripeDivider } from "@/components/ui/stripe-divider";
import { about, aboutMeta, type Quote } from "@/content/about";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";
import Image from "next/image";

export const metadata = pageMetadata(aboutMeta);

function QuoteCredit({ quote }: { quote: Quote }) {
  return (
    <figcaption className="text-rust mt-2 text-[13px]">
      {quote.attributed && "Attributed to "}
      {quote.author}
      {quote.source && (
        <>
          , <cite>{quote.source}</cite>
        </>
      )}
    </figcaption>
  );
}

function AboutPage() {
  return (
    <main className="bg-background min-h-screen overflow-x-clip">
      <Shell>
        <Navbar />

        <div className="px-gutter pt-16 pb-16">
          <div className="mx-auto max-w-[680px]">
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              width={120}
              height={120}
              className="mb-7 h-[120px] w-[120px] rounded-full object-cover"
            />
            <h1 className="mb-12 font-serif text-[52px] leading-[1.1] font-black">
              {about.title}
            </h1>

            <div className="space-y-12">
              {about.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="mb-4 font-serif text-[28px] font-extrabold tracking-tight">
                    {section.title}
                  </h2>
                  <div className="text-muted-foreground space-y-4 text-[16px] leading-[1.75]">
                    {section.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>

        <StripeDivider />

        <section className="px-gutter py-16">
          <div className="mx-auto max-w-[680px]">
            <h2 className="mb-8 font-serif text-[28px] font-extrabold tracking-tight">
              {about.quotesTitle}
            </h2>
            <div className="space-y-7">
              {about.quotes.map((quote) => (
                <figure key={quote.text}>
                  <blockquote className="text-foreground font-serif text-[17px] leading-relaxed italic">
                    &ldquo;{quote.text}&rdquo;
                  </blockquote>
                  <QuoteCredit quote={quote} />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <StripeDivider reversed />

        <Footer />
      </Shell>
    </main>
  );
}

export default versioned("about", AboutPage);
