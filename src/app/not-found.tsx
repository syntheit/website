import Link from "next/link";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { notFound } from "@/content/site";
import { versionedSlot } from "@/versions";

function NotFound() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <div className="flex flex-1 justify-center items-center px-gutter">
        <div className="flex w-full flex-col items-center gap-6 text-center">
          {/* 404 */}
          <h1 className="font-serif font-black text-[120px] leading-none tracking-tight">
            {[...notFound.code].map((digit, i) => (
              <span key={i} className={i === 1 ? "text-rust" : "text-foreground"}>
                {digit}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <h2 className="font-serif text-[32px] font-extrabold text-foreground">
            {notFound.title}
          </h2>

          {/* Description */}
          <p className="text-base text-muted-foreground max-w-md">
            {notFound.text}
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            {notFound.links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-6 py-2.5 rounded-full border-[1.5px] border-foreground font-medium text-sm transition-opacity ${
                  i === 0
                    ? "bg-foreground text-primary-foreground hover:opacity-90"
                    : "text-foreground hover:opacity-70"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Stripe */}
          <div className="flex gap-[3px] h-[6px] w-[400px] max-w-full mt-4">
            <div className="flex-1 rounded-full bg-ink-brown" />
            <div className="flex-1 rounded-full bg-ink-burnt" />
            <div className="flex-1 rounded-full bg-ink-orange" />
            <div className="flex-1 rounded-full bg-ink-amber" />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default versionedSlot("notFound", NotFound);
