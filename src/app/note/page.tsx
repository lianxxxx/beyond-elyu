// /note — a small "behind the project" page. beyond elyu is a frontend
// practice / side project, not a commercial travel brand; this page says so
// plainly and offers a takedown path for any credited photo.

import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { Accent } from "@/components/shared/section-header";
import { ReachOut } from "@/components/note/reach-out";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  // Framed by the root title template: "A note | beyond elyu".
  path: "/note",
  title: "A note",
  description:
    "The developer behind beyond elyu, a frontend practice and side project.",
});

export default function AboutPage() {
  return (
    <main className="px-gutter py-bay">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 font-body text-sm font-medium text-ink-soft transition-colors hover:text-ink"
        >
          <FiArrowLeft
            aria-hidden
            className="size-4 transition-transform group-hover:-translate-x-0.5"
          />
          Back home
        </Link>

        <p className="mt-14 font-body text-eyebrow font-medium uppercase tracking-[0.18em] text-ink-soft">
          A quick note
        </p>
        <h1 className="mt-5 font-display text-display font-semibold leading-[0.95] tracking-tight text-ink">
          Just <Accent>practicing</Accent>.
        </h1>

        <div className="mt-8 max-w-[60ch] space-y-5 font-body text-base leading-relaxed text-ink-soft">
          <p>
            Hi, I&apos;m the developer behind this site. This isn&apos;t a real
            travel brand or a commercial product. It&apos;s a personal,
            learning-based project. I&apos;m currently learning UI/UX, SEO, and
            parallel agentic coding, so this is where I practice frontend design
            and development, and apply what I learn into something real.
          </p>
          <p>
            Honestly, I built this purely as practice. Every photo here belongs
            to its respective owner and is credited to its source throughout.
            Nothing on this site is claimed as my own. I have zero intention of
            claiming anything as mine, so please, no copyright issues here.
          </p>
        </div>

        <ReachOut />

        <figure className="mt-12">
          <figcaption className="mb-2 font-body text-xs text-ink-soft">
            in my defense,
          </figcaption>
          <Image
            src="/img/note-just-a-girl.webp"
            alt="The 'im just a girl' sad hamster meme"
            width={360}
            height={360}
            // Visible on first load on tablet and desktop, so don't lazy load.
            // Shown at 144px (w-36), so ask for a small file.
            loading="eager"
            sizes="144px"
            className="h-auto w-36 rounded-2xl"
          />
        </figure>
      </div>
    </main>
  );
}
