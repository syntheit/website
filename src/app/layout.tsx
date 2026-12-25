import "@/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { homeMeta } from "@/content/home";
import { site } from "@/content/site";
import { fontVariables } from "@/fonts";
import { pageMetadata } from "@/lib/page-metadata";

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
  // Lets the stripes run off the screen beside the notch. --gutter keeps text
  // out of there.
  viewportFit: "cover",
  themeColor: "#E8D5B7",
};

async function Body({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "development") {
    const { DevBody } = await import("@/versions/dev/body");
    return <DevBody>{children}</DevBody>;
  }
  return <body>{children}</body>;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <Body>{children}</Body>
      <GoogleAnalytics gaId="G-9FKNZK7LRN" />
    </html>
  );
}
