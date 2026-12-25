import { DM_Sans, Fraunces, Space_Mono } from "next/font/google";
import localFont from "next/font/local";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

/**
 * Joins the "DM Sans" family above, so `italic` gets real italics. Separate
 * because only a few pages have any, and this way the rest don't preload it.
 */
const dmSansItalic = DM_Sans({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-dm-sans-italic",
  preload: false,
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

/**
 * Fraunces and DM Sans have no Cyrillic. These two hold nothing else, and are
 * only downloaded on pages with Cyrillic text. They come first in the font
 * stacks because next/font's own fallbacks (Times New Roman, Arial) have
 * Cyrillic too. Both are the Cyrillic subset from Google Fonts, under the OFL.
 */
const vollkorn = localFont({
  src: "./vollkorn-cyrillic.woff2",
  weight: "400 900",
  variable: "--font-vollkorn-cyrillic",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0400-045F, U+0490-0491" }],
});

const onest = localFont({
  src: "./onest-cyrillic.woff2",
  weight: "100 900",
  variable: "--font-onest-cyrillic",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0400-045F, U+0490-0491" }],
});

/** Classes for <html> that define the font variables used in globals.css. */
export const fontVariables = [
  fraunces,
  dmSans,
  dmSansItalic,
  spaceMono,
  vollkorn,
  onest,
]
  .map((font) => font.variable)
  .join(" ");
