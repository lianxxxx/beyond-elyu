// /urbiztondo-beach: targets "urbiztondo beach" (14.8k/mo in PH) and
// "san juan la union" (18.1k/mo). /beaches covers every beach in a few lines;
// this page owns Urbiztondo. No lesson prices on purpose: they change.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const PATH = "/urbiztondo-beach";
const TITLE = "Urbiztondo Beach, San Juan La Union: Surf Season and Lessons";
const DESCRIPTION =
  "Urbiztondo Beach in San Juan, La Union is the surf beach of the north. When the waves are best, how surf lessons work, and how to get there from Manila.";

const FAQ = [
  {
    q: "Where is Urbiztondo Beach?",
    a: "Urbiztondo Beach is in Barangay Urbiztondo, San Juan, La Union, just north of the City of San Fernando. Buses from Manila stop on the highway right beside it.",
  },
  {
    q: "When is the best time to surf in San Juan, La Union?",
    a: "The waves are most consistent from around October to March. From April to June the sea is often small and flat, which is better for swimming and learning than for experienced surfers.",
  },
  {
    q: "Is Urbiztondo Beach good for beginners?",
    a: "Yes. It is a sandy beach break, and surf schools line the shore with boards and instructors for first-timers. Book a lesson on your first day instead of renting a board alone.",
  },
  {
    q: "Is there an entrance fee at Urbiztondo Beach?",
    a: "San Juan collects an environmental fee from visitors. The amount can change, so keep some cash on hand.",
  },
  {
    q: "Is San Juan the same as La Union?",
    a: "No. San Juan is one town in La Union. The province has one city and nineteen towns, and San Juan is the one known for surfing.",
  },
] as const;

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
});

export default function UrbiztondoBeachPage() {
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
        eyebrow="San Juan"
        title={
          <>
            Urbiztondo <Accent>Beach</Accent>.
          </>
        }
        lede="Urbiztondo Beach in San Juan is the reason La Union is called the surfing capital of the north. It is a long, sandy beach break with surf schools along the shore, and it is where most first-time visitors stay."
        photo={{
          src: "/img/town-san-juan-surf.webp",
          alt: "A surfer riding a wave at Urbiztondo Beach in San Juan, La Union.",
          credit: "Psalm91st / Wikimedia Commons (CC BY-SA 4.0)",
          creditHref:
            "https://commons.wikimedia.org/wiki/File:Surf%E2%80%99s_up.jpg",
        }}
        faq={FAQ}
        next={{ href: "/immuki-island", label: "Next: Immuki Island" }}
      >
        <h2>When the waves are best</h2>
        <p>
          The surf is most consistent from around October to March. That is also
          when the beach is busiest. From April to June the sea is often small
          and flat: good for a first lesson or a swim, less fun if you already
          surf.
        </p>

        <h2>Taking a surf lesson</h2>
        <p>
          Surf schools set up all along the beach. A lesson usually includes a
          board and an instructor who pushes you into the waves until you can
          stand. Ask what the price covers before you pay, since rates differ
          from school to school.
        </p>

        <h2>What else to do</h2>
        <ul>
          <li>
            <strong>Watch the sunset:</strong> the beach faces west over the
            West Philippine Sea.
          </li>
          <li>
            <strong>Eat on the main road:</strong> cafes, food stalls, and bars
            line the highway beside the beach.
          </li>
          <li>
            <strong>Go on a weekday:</strong> weekends and long holidays get
            crowded, especially in surf season.
          </li>
        </ul>

        <h2>How to get to Urbiztondo</h2>
        <p>
          Direct buses run from Metro Manila to San Juan in roughly 5 to 7
          hours. Ask to get off at Urbiztondo. Our{" "}
          <Link href="/manila-to-la-union">Manila to La Union guide</Link> has
          the bus companies and terminals.
        </p>

        <h2>Beyond Urbiztondo</h2>
        <p>
          San Juan is only one of La Union&apos;s nineteen towns and one city.
          From here you can reach the rock pools of{" "}
          <Link href="/immuki-island">Immuki Island</Link> in about 45 minutes,
          the city sights of{" "}
          <Link href="/san-fernando-la-union">San Fernando</Link> next door, and{" "}
          <Link href="/tangadan-falls">Tangadan Falls</Link> inland. See the{" "}
          <Link href="/la-union-itinerary">three-day itinerary</Link> to fit
          them in.
        </p>
      </GuidePage>
    </>
  );
}
