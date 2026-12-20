// /tangadan-falls: targets "tangadan falls" and "tangadan falls la union".
// Guide fee and life vest prices come from Leyanne's own trip, labeled
// "when we went" since rates change.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const TITLE = "Tangadan Falls, La Union: Guide Fee, the Trek, and How to Get There";
const DESCRIPTION =
  "Tangadan Falls is a two-tier waterfall in San Gabriel, La Union. How to get there, how much the tour guide costs, and what the trek is really like.";

// No FAQ: every question it used to answer is now a section in the body.
const FAQ: readonly { q: string; a: string }[] = [];

export const metadata = pageMetadata({
  path: "/tangadan-falls",
  title: TITLE,
  description: DESCRIPTION,
});

export default function TangadanFallsPage() {
  return (
    <>
      <JsonLd
        data={guideJsonLd({
          path: "/tangadan-falls",
          title: TITLE,
          description: DESCRIPTION,
          faq: FAQ,
        })}
      />
      <GuidePage
        path="/tangadan-falls"
        eyebrow="San Gabriel"
        title={
          <>
            Tangadan <Accent>Falls</Accent>.
          </>
        }
        lede="Tangadan Falls is a two-tier waterfall in Barangay Amontoc, San Gabriel, and the best-known waterfall on the trail into La Union's highlands."
        photo={{
          src: "/img/town-san-gabriel-tangadan-falls.webp",
          alt: "The wide sloping cascade of Tangadan Falls tumbling into its green pool in San Gabriel.",
          credit: "The Quaint Traveler",
          creditHref:
            "https://thequainttraveler.blogspot.com/2016/05/Tangadan-falls-San-Gabriel-La-Union.html",
        }}
        faq={FAQ}
        next={{ href: "/grape-farms", label: "Next: grape farms in La Union" }}
      >
        <h2>You need a tour guide</h2>
        <p>
          A tour guide is strictly required for Tangadan Falls. There are
          personnel watching the area, and you will be stopped if you don&apos;t
          have one. When we went, the guide cost about ₱800 for a group of up
          to six, plus a registration fee. There were exactly six of us. Rates
          can change, so ask when you register.
        </p>
        <p>
          The guide is worth it. Ours stayed with us the whole way, watched us
          at the falls like a lifeguard, and helped us climb back up the rocks
          after we jumped. If the guides see you struggling on the trail, they
          offer to carry your things for free. Ours spoke Ilocano like us, so
          talking was easy. He brought his own packed lunch, and we shared our
          food with him.
        </p>

        <h2>The trek</h2>
        <p>
          The trail is paved, which sounds easy until you see the stairs.
          There are a lot of them. The walk takes about 30 to 45 minutes,
          depending on how often you stop. There are spots to rest along the
          way, and you will use them. My legs were shaking by the end. I work from home,
          so I was not ready for it.
        </p>
        <p>
          It&apos;s doable, though. There were kids there too. Bring patience,
          and if you can, walk a bit in the days before your trip so it
          doesn&apos;t hit you all at once.
        </p>

        <h2>Can you swim at Tangadan Falls?</h2>
        <p>
          The falls drop about 50 feet into a wide green basin on the Baroro
          River. The water is deep, so you can rent a life vest for ₱50. I
          can&apos;t swim, and the vest is the reason I still got in.
        </p>
        <p>
          We got there around noon, under the full sun, and the water was
          still cold. Really cold. After all those stairs, that was a nice
          surprise.
        </p>

        <h2>Jeep or motorbike</h2>
        <p>
          Most visitors hire a jeep and ride on the roof (top load) for the
          view on the way up. We rode motorbikes instead. The roads up to San
          Gabriel are steep, and we had to stop a lot so the bikes wouldn&apos;t
          overheat. That&apos;s partly why we only got there at lunchtime.
        </p>

        <h2>How to get there</h2>
        <ul>
          <li>
            <strong>Get to San Fernando:</strong> take a bus from Metro Manila.
            Our <Link href="/manila-to-la-union">Manila to La Union guide</Link>{" "}
            covers the options.
          </li>
          <li>
            <strong>Continue to San Gabriel:</strong> ride a tricycle or
            jeepney.
          </li>
          <li>
            <strong>Prefer it arranged?</strong>{" "}
            <a
              href="https://www.klook.com/en-PH/activity/159771-tangadan-falls-tour/"
              target="_blank"
              rel="noreferrer"            >
              Book a Tangadan Falls tour
            </a>
            .
          </li>
        </ul>
        <p>
          Fees and access rules can change, so check with the{" "}
          <a
            href="https://launion.gov.ph/tangadan-falls-hidden-treasure-of-la-union/"
            target="_blank"
            rel="noreferrer"
          >
            Province of La Union
          </a>{" "}
          before you go.
        </p>

        <h2>Dupagan Falls and more waterfalls nearby</h2>
        <p>
          Tangadan isn&apos;t San Gabriel&apos;s only waterfall. There is also
          Dupagan Falls, a narrow cascade in a turquoise gorge, plus the
          cascades along the Arosip ecotrail. For more, see{" "}
          <Link href="/tourist-spots">La Union tourist spots</Link>.
        </p>
      </GuidePage>
    </>
  );
}
