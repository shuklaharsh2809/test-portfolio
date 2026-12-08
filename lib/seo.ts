import type { Metadata } from "next";

export const SITE_TITLE = "Harsh Shukla — Software Engineer · React Native, React & TypeScript";
export const SITE_DESCRIPTION =
  "Software engineer with 2+ years building and shipping production web and mobile apps with React Native, React, and TypeScript. At Appeneure Technologies, works on OneKey Notes (1,500+ users) and GoodHuman.";

/**
 * Open Graph fields every page should carry. A page's own `openGraph` replaces the layout's
 * object entirely (metadata merges shallowly), so pages spread this in instead of relying on the layout.
 */
export const sharedOpenGraph = {
  siteName: "Harsh Shukla",
  locale: "en_US",
} satisfies NonNullable<Metadata["openGraph"]>;

/** JSON for a `<script type="application/ld+json">`, with `<` escaped so content can't close the tag. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
