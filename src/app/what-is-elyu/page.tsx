// /what-is-elyu: targets "elyu meaning", "where is elyu", "where is la union".
// Facts stay in line with the home page copy and src/lib/structured-data.ts.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const TITLE = "Elyu Meaning: Why La Union Is Called Elyu";
const DESCRIPTION =
  "Elyu means La Union: say the initials L.U. out loud and you get el-yu. Here is where the nickname comes from, where Elyu is, and how far it is from Manila.";

const FAQ = [
  {
    q: "What does Elyu mean?",
    a: 'Elyu is a nickname for La Union. It comes from saying the province\'s initials, L.U., out loud: "el-yu".',
  },
  {
    q: "Where is Elyu?",
    a: "Elyu is La Union, a province on Luzon's northwest coast in the Ilocos Region of the Philippines. It runs from the West Philippine Sea up into the Cordillera foothills.",
  },
  {
    q: "How far is Elyu from Manila?",
    a: "Direct buses from Metro Manila take roughly 5 to 7 hours to reach the City of San Fernando and San Juan. Schedules change, so confirm with the operator before you leave.",
  },
] as const;

export const metadata = pageMetadata({
  path: "/what-is-elyu",
  title: TITLE,
  description: DESCRIPTION,
});

export default function WhatIsElyuPage() {
  return (
    <>
      <JsonLd
        data={guideJsonLd({
          path: "/what-is-elyu",
          title: TITLE,
          description: DESCRIPTION,
          faq: FAQ,
        })}
      />
      <GuidePage
        path="/what-is-elyu"
        eyebrow="The name"
        title={
          <>
            What does <Accent>Elyu</Accent> mean?
          </>
        }
        lede="Elyu is the nickname for La Union, a coastal province in northern Luzon. Say the initials L.U. out loud and you get it: el-yu."
        photo={{
          src: "/img/coast-san-juan-surf.webp",
          alt: "A surfer riding a wave off Urbiztondo Beach in San Juan, La Union.",
          credit: "Legendary Surf Camps",
          creditHref:
            "https://legendarysurfcamps.com/destinations/surfing-in-la-union/",
        }}
        faq={FAQ}
        next={{
          href: "/manila-to-la-union",
          label: "Next: how to get from Manila to La Union",
        }}
      >
        <h2>How do you say Elyu?</h2>
        <p>
          EL-yoo. It&apos;s just the letters L and U said fast. You&apos;ll see
          it spelled Elyu, ElYu, or El Yu, and they all mean the same place.
          On a bus sign or a map it&apos;s always La Union. Elyu is what people
          say out loud, write in captions, and tag on photos.
        </p>

        <h2>Is Elyu a city or a province?</h2>
        <p>
          A province. La Union has one city, the City of San Fernando, which is
          also the capital, and nineteen towns. So when someone says
          they&apos;re &quot;going to Elyu,&quot; they could mean any of them,
          though most of the time they mean the beach towns along the coast.
        </p>

        <h2>Is Elyu in Pangasinan?</h2>
        <p>
          No. La Union is its own province in Region I, the Ilocos Region.
          Pangasinan is its neighbor to the south, Ilocos Sur is to the north,
          and Benguet is to the east, up in the mountains. The mix-up is easy
          to make: if you come up from Manila by bus, you pass through
          Pangasinan before you cross into La Union at Rosario.
        </p>

        <h2>Why people think Elyu is just San Juan</h2>
        <p>
          San Juan is the surfing capital of the northern Philippines, and its
          break at <Link href="/urbiztondo-beach">Urbiztondo Beach</Link> is
          what most visitors come for. So the nickname got attached to one
          surf town. But San Juan is only one of the twenty, and the rest of
          the province has waterfalls, grape farms, weaving towns, and a
          capital city with its own <Link href="/san-fernando-la-union">things
          to see</Link>.
        </p>

        <h2>What language do people speak in Elyu?</h2>
        <p>
          Ilocano is the main language at home and in the market. Tagalog and
          English are widely understood, especially in San Juan and San
          Fernando, so getting around is easy even if you don&apos;t speak
          Ilocano.
        </p>
      </GuidePage>
    </>
  );
}
