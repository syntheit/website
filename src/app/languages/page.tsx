import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Shell } from "@/components/ui/shell";
import { StripeDivider } from "@/components/ui/stripe-divider";
import {
  languages,
  languagesMeta,
  type LanguageId,
  type Mistake,
} from "@/content/languages";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";

export const metadata = pageMetadata(languagesMeta);

const NAMES = Object.fromEntries(
  languages.list.map(({ id, name }) => [id, name]),
) as Record<LanguageId, string>;

function MistakeCard({ mistake }: { mistake: Mistake }) {
  const labels = languages.mistakeLabels;
  const rows = [
    {
      label: labels.meant,
      value: mistake.meant.join(" / "),
      lang: mistake.speaking,
    },
    { label: labels.gloss, value: mistake.gloss },
    {
      label: labels.from,
      value: mistake.from.map((id) => NAMES[id]).join(" or "),
    },
  ];
  return (
    <li className="border-border bg-card rounded-2xl border-[1.5px] p-6">
      <div className="text-muted-foreground text-[13px]">{labels.said}</div>
      <div
        lang={mistake.speaking}
        className="mt-1 mb-4 font-serif text-[21px] leading-snug font-bold"
      >
        {mistake.said}
      </div>
      <dl className="space-y-1.5 text-[14px] leading-[1.6]">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3">
            <dt className="text-muted-foreground w-[84px] shrink-0">
              {row.label}
            </dt>
            <dd lang={row.lang}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

function LanguagesPage() {
  return (
    <main className="bg-background min-h-screen overflow-x-clip">
      <Shell>
        <Navbar />

        <div className="px-gutter pt-16 pb-16">
          <h1 className="mb-8 font-serif text-[44px] leading-[1.1] font-black sm:text-[52px]">
            {languages.title}
          </h1>
          <div className="text-muted-foreground max-w-[680px] space-y-4 text-[16px] leading-[1.75]">
            {languages.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <h2 className="mt-14 mb-3 font-serif text-[28px] font-extrabold tracking-tight">
            {languages.listTitle}
          </h2>
          <ul className="max-w-[680px]">
            {languages.list.map((language) => (
              <li
                key={language.id}
                className="border-border grid gap-x-8 gap-y-1 border-b py-5 last:border-b-0 sm:grid-cols-[150px_1fr]"
              >
                <div>
                  <h3 className="font-serif text-[18px] font-bold">
                    {language.name}
                  </h3>
                  {language.nativeName !== language.name && (
                    <div
                      lang={language.id}
                      className="text-muted-foreground text-[13px]"
                    >
                      {language.nativeName}
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground text-[15px] leading-[1.7]">
                  {language.line}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <StripeDivider />

        <section className="px-gutter py-16">
          <h2 className="mb-3 font-serif text-[28px] font-extrabold tracking-tight">
            {languages.mistakesTitle}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-[680px] text-[16px] leading-[1.75]">
            {languages.mistakesIntro}
          </p>
          <ul className="grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
            {languages.mistakes.map((mistake) => (
              <MistakeCard key={mistake.said} mistake={mistake} />
            ))}
          </ul>
        </section>

        <StripeDivider reversed />

        <div className="px-gutter py-16">
          <div className="max-w-[680px] space-y-12">
            {languages.sections.map((section) => (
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

            <div>
              <p className="mb-5 text-[16px] leading-[1.75]">
                {languages.closing.text}
              </p>
              <div className="flex flex-wrap gap-[10px]">
                {languages.closing.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="border-foreground text-foreground hover:bg-foreground hover:text-card rounded-full border-[1.5px] px-5 py-[9px] text-[13px] font-medium transition-all"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <StripeDivider />

        <Footer />
      </Shell>
    </main>
  );
}

export default versioned("languages", LanguagesPage);
