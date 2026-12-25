import { siteConfig } from "@/app/metadata/navigation";

const links = [
  { href: "https://www.linkedin.com/in/daniel-m-miller", text: "LinkedIn" },
  { href: "https://github.com/syntheit", text: "GitHub" },
  { href: "mailto:daniel@matv.io", text: "Email" },
];

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-shell px-gutter pt-12 pb-10 flex justify-between items-end">
      <div>
        <div className="font-serif text-lg font-extrabold text-foreground">
          {siteConfig.title}
        </div>
        <div className="text-[13px] text-muted-foreground mt-[6px]">
          Buenos Aires, Argentina
        </div>
      </div>
      <div className="flex gap-5">
        {links.map((link) => (
          <a
            key={link.text}
            href={link.href}
            {...(link.href.startsWith("http") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className="text-[13px] text-muted-foreground hover:text-rust transition-colors"
          >
            {link.text}
          </a>
        ))}
      </div>
    </footer>
  );
}
