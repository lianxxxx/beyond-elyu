// /immuki-island: targets "immuki island" (18.1k/mo in PH, low competition)
// and "immuki island la union". Page one is mostly Facebook videos, so a plain
// written guide has room. No entrance fee amount on purpose: it changes.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const PATH = "/immuki-island";
const TITLE = "Immuki Island, La Union: How to Get to the Rock Pools";
const DESCRIPTION =
  "Immuki Island is a set of turquoise tidal rock pools in Paraoir, Balaoan, La Union. Here is how to get there from San Juan and what to bring.";

const FAQ = [
  {
    q: "Where is Immuki Island in La Union?",
    a: "Immuki Island is in Barangay Paraoir, Balaoan, on the north coast of La Union. It is north of San Juan, about a 45-minute drive up the national highway.",
  },
  {
    q: "Is Immuki Island a real island?",
    a: "Not quite. It is a rocky stretch of coast where the rocks hold the sea back and form calm, turquoise tidal pools. You walk to it from the shore.",
  },
  {
    q: "Can you swim at Immuki Island?",
    a: "Yes, in the rock pools, which stay calm when the sea outside is rough. Stay out of the open water side when the waves are big, and wear water shoes because the rocks are sharp.",
  },
  {
    q: "Is there an entrance fee at Immuki Island?",
    a: "Yes, there is a small entrance fee collected at the site. Rates change, so bring cash and check the current amount when you arrive.",
  },
  {
    q: "What is near Immuki Island?",
    a: "Luna is next door to the north, with the Baluarte watchtower and Pebble Beach. Balaoan's Man-made Forest is also nearby, so you can cover all of them in one day.",
  },
] as const;

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
});

export default function ImmukiIslandPage() {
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
        eyebrow="Balaoan"
        title={
          <>
            Immuki <Accent>Island</Accent>.
          </>
        }
        lede="Immuki Island is a rocky point in Barangay Paraoir, Balaoan, where the rocks hold back the sea and form calm, turquoise tidal pools you can swim in. It is about 45 minutes north of San Juan."
        photo={{
          src: "/img/town-balaoan-immuki-island.webp",
          alt: "Turquoise rock pools opening toward the sea at Immuki Island in Balaoan, La Union.",
          credit: "Wanderera",
          creditHref: "https://wanderera.com/immuki-island-la-union/",
        }}
        faq={FAQ}
        next={{
          href: "/san-fernando-la-union",
          label: "Next: San Fernando, La Union",
        }}
      >
        <h2>What Immuki Island is like</h2>
        <p>
          Don&apos;t expect a sandy island. Immuki is a stretch of dark, jagged
          rock with clear pools trapped between it and the open sea. The water
          inside the pools is calm and bright turquoise, and bamboo rafts sit on
          them for photos. Waves break on the outer rocks, so you get the sound
          of the sea without the pull.
        </p>

        <h2>How to get to Immuki Island</h2>
        <ul>
          <li>
            <strong>From San Juan:</strong> drive or ride north on the national
            highway through Bacnotan to Balaoan. It takes about 45 minutes.
          </li>
          <li>
            <strong>By commute:</strong> take a northbound jeepney or bus to
            Balaoan, then a tricycle to Barangay Paraoir. Tell the driver
            you&apos;re going to Immuki.
          </li>
          <li>
            <strong>From Manila:</strong> get to San Fernando or San Juan first.
            Our <Link href="/manila-to-la-union">Manila to La Union guide</Link>{" "}
            has the bus options.
          </li>
        </ul>

        <h2>What to bring</h2>
        <ul>
          <li>Water shoes or sandals with a grip. The rocks are sharp.</li>
          <li>Cash for the entrance fee and snacks.</li>
          <li>Sun protection. There is very little shade on the rocks.</li>
          <li>A dry bag for your phone if you plan to swim.</li>
        </ul>

        <h2>When to go</h2>
        <p>
          Go on a calm, sunny day. That is when the pools are clearest and the
          rocks are easiest to walk on. Weekday mornings are the quietest. On
          rough days, waves can wash over the outer rocks, so stay in the
          sheltered pools.
        </p>

        <h2>Make a day of it</h2>
        <p>
          Immuki pairs well with Luna, the next town north: see the Baluarte
          watchtower and the grey stones of Pebble Beach, then drive back
          through Balaoan&apos;s Man-made Forest. For more stops on the coast,
          see <Link href="/beaches">beaches in La Union</Link> or the full{" "}
          <Link href="/la-union-itinerary">three-day itinerary</Link>.
        </p>
      </GuidePage>
    </>
  );
}
