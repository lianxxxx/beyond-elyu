import type { Metadata } from "next";
import { SITE } from "./site";
import { GUIDES } from "./guides";
import { guideOgAlt } from "./guide-og";
import { alt as homeOgAlt } from "@/app/opengraph-image";

// Metadata for a child page. Next replaces the layout's openGraph and twitter
// objects instead of merging them, so each page sets its own full set here.
// Otherwise every shared link would show the home page's URL and title.
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE.name}`;
  // Guides have their own card (opengraph-image.tsx in the guide folder).
  // Other pages (/note, /guides) reuse the home card.
  const isGuide = GUIDES.some((g) => g.href === path);
  const image = isGuide
    ? {
        url: `${path}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: guideOgAlt(path),
      }
    : {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: homeOgAlt,
      };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url: path,
      siteName: SITE.name,
      title: fullTitle,
      description,
      // Replacing openGraph also drops the root opengraph-image, so set it here.
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
