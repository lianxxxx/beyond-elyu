// /la-union-itinerary: targets "la union itinerary" (320/mo),
// "la union tourist spots itinerary", and "things to do in la union"
// (880/mo, up 83% this quarter). Days are grouped by area so nobody crosses
// the province twice. Every stop already has its own guide or home section.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const PATH = "/la-union-itinerary";
const TITLE = "La Union Itinerary: 3 Days of Things to Do in Elyu";
const DESCRIPTION =
  "A 3-day La Union itinerary grouped by area: surf in San Juan, Immuki Island and Luna up north, then Tangadan Falls and San Fernando. Plus a 2-day version.";

const FAQ = [
  {
    q: "How many days do you need in La Union?",
    a: "Three days is enough to see the main spots without rushing: one for San Juan, one for the north coast, and one for the waterfalls and San Fernando. Two days works if you skip one area.",
  },
  {
    q: "What are the best things to do in La Union?",
    a: "Surf at Urbiztondo Beach, swim in the rock pools of Immuki Island, see the Baluarte watchtower in Luna, trek to Tangadan Falls, visit the Ma-Cho Temple, and pick grapes in Bauang when they are in season.",
  },
  {
    q: "How do you get around La Union?",
    a: "Jeepneys and buses run up and down the national highway, and tricycles cover short trips. For a day of several stops, renting a scooter or hiring a van with a driver saves a lot of time.",
  },
  {
    q: "Is La Union good for a weekend trip?",
    a: "Yes. Leave Manila on a Friday night bus, spend Saturday in San Juan and Sunday on the north coast or at Tangadan Falls, then catch a bus home.",
  },
] as const;

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
});

export default function ItineraryPage() {
  return (
    <>
      <JsonLd
        data={guideJsonLd({
          path: PATH,
          title: TITLE,
          description: DESCRIPTION,
          faq: FAQ,
        })}
      />
      <GuidePage
        path={PATH}
        eyebrow="Plan your trip"
        title={
          <>
            Three days in <Accent>La Union</Accent>.
          </>
        }
        lede="Three days is enough to see La Union beyond the surf. Spend one day in San Juan, one on the north coast, and one inland at the waterfalls and in San Fernando. Each day stays in one area, so you spend your time there, not on the road."
        photo={{
          src: "/img/town-luna-baluarte-aerial.webp",
          alt: "Aerial view of the Spanish-era Baluarte watchtower on the pebble shore of Luna, La Union.",
          credit: "Luzviminda7641 / Wikimedia Commons (CC0)",
          creditHref:
            "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Baluarte_Watch_Tower.jpg",
        }}
        faq={FAQ}
        next={{ href: "/beaches", label: "Next: beaches in La Union" }}
      >
        <h2>Day 1: San Juan</h2>
        <ul>
          <li>
            <strong>Morning:</strong> arrive on an overnight bus and drop your
            bags. See <Link href="/manila-to-la-union">Manila to La Union</Link>{" "}
            for the buses.
          </li>
          <li>
            <strong>Afternoon:</strong> take a surf lesson at{" "}
            <Link href="/urbiztondo-beach">Urbiztondo Beach</Link>.
          </li>
          <li>
            <strong>Evening:</strong> watch the sunset from the sand, then eat
            along the main road.
          </li>
        </ul>

        <h2>Day 2: The north coast</h2>
        <ul>
          <li>
            <strong>Morning:</strong> head about 45 minutes north to{" "}
            <Link href="/immuki-island">Immuki Island</Link> in Balaoan and swim
            in the rock pools while the sea is calm.
          </li>
          <li>
            <strong>Afternoon:</strong> continue to Luna for the Baluarte
            watchtower, Pebble Beach, and the Bahay na Bato stone house.
          </li>
          <li>
            <strong>On the way back:</strong> drive through Balaoan&apos;s
            Man-made Forest.
          </li>
        </ul>

        <h2>Day 3: Waterfalls and the city</h2>
        <ul>
          <li>
            <strong>Morning:</strong> trek to{" "}
            <Link href="/tangadan-falls">Tangadan Falls</Link> in San Gabriel.
            Start early, and remember a tour guide is required.
          </li>
          <li>
            <strong>Afternoon:</strong> visit the Ma-Cho Temple and Poro Point
            in <Link href="/san-fernando-la-union">San Fernando</Link>.
          </li>
          <li>
            <strong>Heading home:</strong> if grapes are in season, stop at the{" "}
            <Link href="/grape-farms">grape farms in Bauang</Link>, which are on
            the way south to Manila.
          </li>
        </ul>

        <h2>Only have two days?</h2>
        <p>
          Keep Day 1 in San Juan, then choose: the north coast if you want the
          sea, or Tangadan Falls and San Fernando if you want to see inland La
          Union.
        </p>

        <h2>Tips for getting around</h2>
        <ul>
          <li>
            Jeepneys and buses run along the national highway, and tricycles
            handle short trips.
          </li>
          <li>
            Renting a scooter or hiring a van with a driver is much faster for
            days with several stops.
          </li>
          <li>Weekdays are calmer everywhere, especially in San Juan.</li>
        </ul>
        <p>
          Want to swap a stop? See every{" "}
          <Link href="/tourist-spots">tourist spot in La Union</Link>.
        </p>
      </GuidePage>
    </>
  );
}
