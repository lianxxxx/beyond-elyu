// /san-fernando-la-union: targets "san fernando la union" (22.2k/mo in PH,
// difficulty 4) and "san fernando la union tourist spot" (880/mo). The FAQ
// also separates it from San Fernando, Pampanga, a common mix-up in search.

import Link from "next/link";
import { GuidePage } from "@/components/guide/guide-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Accent } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/structured-data";

const PATH = "/san-fernando-la-union";
const TITLE = "San Fernando, La Union: Tourist Spots and Things to Do";
const DESCRIPTION =
  "Tourist spots and things to do in San Fernando, La Union's capital: Ma-Cho Temple, Poro Point, the Pindangan Ruins, the cathedral, and the botanical garden.";

const FAQ = [
  {
    q: "What is San Fernando, La Union known for?",
    a: "San Fernando is the capital and only city of La Union. It is known for the Ma-Cho Temple, a Taoist temple on a hill above the sea, and for Poro Point and its lighthouse.",
  },
  {
    q: "What are the tourist spots in San Fernando, La Union?",
    a: "The main ones are the Ma-Cho Temple, Poro Point, the Pindangan Ruins, the Cathedral of Saint William the Hermit, Pagoda Hill, and the La Union Botanical Garden in Barangay Cadaclan.",
  },
  {
    q: "Is San Fernando, La Union the same as San Fernando, Pampanga?",
    a: "No. They are two different cities. San Fernando, La Union is on the northwest coast in the Ilocos Region. San Fernando, Pampanga is in Central Luzon, much closer to Manila.",
  },
  {
    q: "How far is San Fernando from San Juan?",
    a: "They are next to each other. San Juan is the town just north of the city, and buses and jeepneys run between them along the national highway.",
  },
] as const;

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
});

export default function SanFernandoPage() {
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
        eyebrow="The capital"
        title={
          <>
            San Fernando, <Accent>La Union</Accent>.
          </>
        }
        lede="The City of San Fernando is the capital and only city of La Union. Many buses from Manila stop here, and it has the province's best-known temple, a lighthouse point, and Spanish-era church ruins."
        photo={{
          src: "/img/town-san-fernando-ma-cho-temple.webp",
          alt: "The colorful facade and entrance steps of Ma-Cho Temple in San Fernando, La Union.",
          credit: "Jay Exiomo",
          creditHref:
            "https://jayexiomo.com/2023/11/06/extended-weekend-in-la-union-side-tours-to-ma-cho-temple-and-baluarte-watchtower/",
        }}
        faq={FAQ}
        next={{ href: "/tangadan-falls", label: "Next: Tangadan Falls" }}
      >
        <h2>Tourist spots in San Fernando, La Union</h2>
        <ul>
          <li>
            <strong>Ma-Cho Temple:</strong> a colorful Taoist temple on a hill
            above the sea, at the heart of the city&apos;s Chinese-Filipino
            community. Dress modestly and keep your voice down inside.
          </li>
          <li>
            <strong>Poro Point:</strong> a headland with a lighthouse and a
            baywalk, and wide views over the West Philippine Sea.
          </li>
          <li>
            <strong>Pindangan Ruins:</strong> the walls of an old church, left
            standing in a quiet garden.
          </li>
          <li>
            <strong>Cathedral of Saint William the Hermit:</strong> the
            city&apos;s cathedral, right in the town center.
          </li>
          <li>
            <strong>Pagoda Hill:</strong> a hilltop viewpoint over the city.
          </li>
          <li>
            <strong>La Union Botanical Garden:</strong> themed gardens in Sitio
            Japan, Barangay Cadaclan, in the hills east of the city.
          </li>
        </ul>

        <h2>A little history</h2>
        <p>
          San Fernando was founded in the late 1700s and became the capital when
          La Union was formed in 1850. It carries the province&apos;s
          Chinese-Filipino heart, which is why the Ma-Cho Temple sits here.
        </p>

        <h2>Getting around</h2>
        <p>
          Jeepneys and tricycles cover the city. The temple, the cathedral, and
          the ruins are close together, while Poro Point and the botanical
          garden are a short ride out. Buses from Manila stop here; see{" "}
          <Link href="/manila-to-la-union">Manila to La Union</Link> for the
          options.
        </p>

        <h2>Nearby</h2>
        <p>
          San Juan and <Link href="/urbiztondo-beach">Urbiztondo Beach</Link>{" "}
          are just north. Inland, San Gabriel has{" "}
          <Link href="/tangadan-falls">Tangadan Falls</Link>. To the south,
          Bauang has the <Link href="/grape-farms">grape farms</Link>. For the
          whole province, see{" "}
          <Link href="/tourist-spots">La Union tourist spots</Link>.
        </p>
      </GuidePage>
    </>
  );
}
