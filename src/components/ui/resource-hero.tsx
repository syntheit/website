import { resources } from "@/content/resources";

export function ResourceHero() {
  return (
    <div className="px-gutter pt-16 pb-14">
      <div className="text-center">
        <h1 className="font-serif text-[44px] sm:text-[52px] font-black leading-[1.1] mb-4">
          {resources.title}
        </h1>
        <p className="text-[16px] text-muted-foreground leading-[1.7] max-w-[560px] mx-auto">
          {resources.intro}
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-[680px]">
        <h2 className="font-serif text-[24px] font-extrabold tracking-tight mb-2">
          {resources.picksTitle}
        </h2>
        <ul>
          {resources.picks.map((pick) => (
            <li
              key={pick.href}
              className="py-4 border-b border-border last:border-b-0"
            >
              <a
                href={pick.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-[17px] font-bold underline decoration-rust underline-offset-4 hover:text-rust transition-colors"
              >
                {pick.label}
              </a>
              <p className="mt-1 text-[14px] leading-[1.6] text-muted-foreground">
                {pick.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
