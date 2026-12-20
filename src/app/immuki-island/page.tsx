// /immuki-island: targets "immuki island" (18.1k/mo in PH, low competition)
// and "immuki island la union". Page one is mostly Facebook videos, so a plain
// written guide has room. Entrance fee from Leyanne (2026-12-20): ₱50 adults,
// ₱30 students, seniors, and PWDs. Hours and rules from the visitor's guide
// sign at the site. Tricycle tour and jeep fares are her estimates.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const PATH = "/immuki-island";
const TITLE = "Immuki Island, La Union: Swimming the Lagoons and How to Get There";
const DESCRIPTION =
  "Immuki Island in Paraoir, Balaoan is a set of calm turquoise lagoons between the rocks. How to get there from San Juan, the entrance fee, the hours, and the rules.";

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
    q: "Is it safe to swim at Immuki Island?",
    a: "Yes, in the rock pools, which stay calm when the sea outside is rough. Stay out of the open water side when the waves are big, and wear water shoes because the rocks are sharp.",
  },
  {
    q: "Is there an entrance fee at Immuki Island?",
    a: "Yes. It's ₱50 for adults and ₱30 for students, seniors, and PWDs, paid at the site. It also works as an environmental fee. Bring cash, since rates can change.",
  },
  {
    q: "What are the opening hours of Immuki Island?",
    a: "Visiting hours are 6:00 AM to 6:00 PM. Register at the barangay hall before you head to the island.",
  },
  {
    q: "What can you do at Immuki Island?",
    a: "Swim in the different lagoons, jump into the water from the rocks (feet first), rent a bamboo raft, and take photos from the benches on the rocks. There are also sea urchin farms, and you can get a tour guide to take you around.",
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
          inside the pools is calm and bright turquoise, and each lagoon is a
          little different. You can jump in from the rocks, and there are
          benches on the rocks where people sit for photos. Waves break on the
          outer rocks, so you get the sound of the sea without the pull.
        </p>

        <h2>How to get to Immuki Island</h2>
        <ul>
          <li>
            <strong>From San Juan:</strong> drive or ride north on the national
            highway through Bacnotan to Balaoan. It takes about 45 minutes.
          </li>
          <li>
            <strong>By jeepney:</strong> from San Juan, take a jeepney on the
            Darigayos route. It takes you all the way, so tell the driver
            you&apos;re going to Immuki. The fare should be less than ₱50.
          </li>
          <li>
            <strong>Tricycle tour from San Juan:</strong> some tricycle drivers
            offer a day tour for about ₱1,000 to ₱1,200. That&apos;s for the
            whole tricycle, not per person, so split it with your group. It
            covers Immuki plus other stops like Bahay na Bato and the Baluarte
            watchtower in Luna. It&apos;s really convenient: the driver waits
            for you at every stop, even if you take a while with photos, then
            takes you to the next one.
          </li>
          <li>
            <strong>From Manila:</strong> get to San Fernando or San Juan first.
            Our <Link href="/manila-to-la-union">Manila to La Union guide</Link>{" "}
            has the bus options.
          </li>
        </ul>

        <h2>Rafts, life vests, and other things to do</h2>
        <p>
          You can rent a bamboo raft (balsa) to float around the pools. The
          water gets deep in parts, so there are life vests for rent too. If
          you can&apos;t swim, get one. There are also sea urchin farms here,
          plus a few other activities you can pay for if you want to do more
          than swim. If you&apos;d rather not figure it out yourself, get a
          tour guide. They&apos;ll really tour you around and handle the rest.
        </p>
        <p>
          Along the shore, there are stalls selling food and souvenirs. There
          are also restrooms where you can shower after swimming in the sea.
          They charge a small fee.
        </p>

        <h2>Hours and rules</h2>
        <p>
          Immuki is open from 6:00 AM to 6:00 PM. Register at the barangay hall
          before you head to the island. The visitor&apos;s guide at the site
          lists these rules:
        </p>
        <ul>
          <li>
            No bringing food or drinks. Buy from the stalls on the shore
            instead.
          </li>
          <li>No camping, littering, smoking, or fishing.</li>
          <li>
            Don&apos;t pick the bantigi, bakawan (mangroves), or corals.
          </li>
          <li>
            No diving. You can jump into the water feet first, but watch out
            for the sharp corals.
          </li>
          <li>Kids have to be watched by an adult.</li>
        </ul>

        <h2>What to bring</h2>
        <ul>
          <li>
            Proper slippers or water shoes with a good grip. The rocks are
            really sharp.
          </li>
          <li>
            Cash for the entrance fee, rentals, food, and the shower.
          </li>
          <li>Sun protection. There is very little shade on the rocks.</li>
          <li>
            A dry bag for your phone if you plan to swim. You can also leave
            your things with the people keeping watch near the shore. It was
            free when we went, and we left our keys with them.
          </li>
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
