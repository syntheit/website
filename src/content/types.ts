/** Shared shapes for the site's text. No markup or layout in here. */

export interface TextLink {
  label: string;
  href: string;
}

/** What a page tells search engines and link previews. */
export interface PageMeta {
  /** Browser tab and share title. */
  title: string;
  description: string;
  path: string;
}

/** A heading with its paragraphs. */
export interface TextSection {
  title: string;
  paragraphs: string[];
}
