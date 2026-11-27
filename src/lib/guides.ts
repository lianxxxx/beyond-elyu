// Every topic guide, in reading order. Feeds the sitemap, llms.txt, the
// guide links on the home page, and each guide's "Updated" line and JSON-LD
// dates, so a new guide only has to be added here.
//
// `published` and `updated` are ISO dates. Bump `updated` whenever a guide's
// copy changes in a way a reader would care about.
export const GUIDES = [
  {
    href: "/tourist-spots",
    label: "La Union tourist spots",
    summary: "The best places to see, town by town.",
    published: "2026-11-02",
    updated: "2026-11-27",
  },
  {
    href: "/la-union-itinerary",
    label: "La Union itinerary",
    summary: "Three days, from the surf to the waterfalls.",
    published: "2026-11-19",
    updated: "2026-11-19",
  },
  {
    href: "/beaches",
    label: "Beaches in La Union",
    summary: "Surf, pebble shores, rock pools, and quiet camps.",
    published: "2026-11-02",
    updated: "2026-11-19",
  },
  {
    href: "/urbiztondo-beach",
    label: "Urbiztondo Beach, San Juan",
    summary: "Surf lessons, the best season, and where to eat.",
    published: "2026-11-19",
    updated: "2026-11-19",
  },
  {
    href: "/immuki-island",
    label: "Immuki Island",
    summary: "Balaoan's tidal rock pools, and how to get there.",
    published: "2026-11-19",
    updated: "2026-11-19",
  },
  {
    href: "/san-fernando-la-union",
    label: "San Fernando, La Union",
    summary: "What to see in the capital city.",
    published: "2026-11-19",
    updated: "2026-11-19",
  },
  {
    href: "/tangadan-falls",
    label: "Tangadan Falls",
    summary: "Where it is and how to get there.",
    published: "2026-11-02",
    updated: "2026-11-27",
  },
  {
    href: "/grape-farms",
    label: "Grape farms in La Union",
    summary: "Where to pick grapes in Bauang and Caba.",
    published: "2026-11-02",
    updated: "2026-11-19",
  },
  {
    href: "/manila-to-la-union",
    label: "Manila to La Union",
    summary: "Buses, terminals, and driving.",
    published: "2026-11-02",
    updated: "2026-11-19",
  },
  {
    href: "/what-is-elyu",
    label: "What does Elyu mean?",
    summary: "Where the nickname comes from.",
    published: "2026-11-02",
    updated: "2026-11-27",
  },
] as const;

export type Guide = (typeof GUIDES)[number];

export function getGuide(href: string): Guide {
  const guide = GUIDES.find((g) => g.href === href);
  if (!guide) throw new Error(`No guide registered for ${href} in guides.ts`);
  return guide;
}

// "2026-11-19" -> "November 19, 2026". Parsed as UTC so the date never shifts
// a day depending on the server's timezone.
export function formatGuideDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
