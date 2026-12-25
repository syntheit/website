import "@/styles/globals.css"

import { Fraunces, DM_Sans, Space_Mono } from "next/font/google";
import { type Metadata, type Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_INK } from "@/components/stripes";
import { homeMeta } from "@/content/home";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  ...pageMetadata(homeMeta),
  // Pages set their own. Without this, one that doesn't would claim to be home.
  alternates: undefined,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  metadataBase: new URL(site.url),
  robots: {
    index: true,
    follow: true,
  },
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "apple-touch-icon", url: "/favicon.ico" },
  ],
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E8D5B7",
};

async function Body({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "development") {
    const { DevBody } = await import("@/versions/dev/body");
    return <DevBody>{children}</DevBody>;
  }
  return (
    <body className="font-dm-sans" data-ink={SITE_INK}>
      {children}
    </body>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${spaceMono.variable}`}>
      <Body>{children}</Body>
      <GoogleAnalytics gaId="G-9FKNZK7LRN" />
    </html>
  );
}
