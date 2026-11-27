"use client";

// 500 page for errors inside a page. Same frame and voice as not-found.tsx.
// Never shows the error message itself, only the short digest code.

import Link from "next/link";
import { FiArrowLeft, FiRotateCw } from "react-icons/fi";
import { Accent } from "@/components/shared/section-header";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="flex min-h-[100svh] items-center px-gutter">
      <div className="mx-auto w-full max-w-6xl py-24">
        <div className="max-w-2xl">
          <p className="font-body text-eyebrow font-medium uppercase tracking-[0.18em] text-ink-soft">
            Something broke
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,1rem+6vw,4.5rem)] font-semibold leading-[0.98] tracking-tight text-ink">
            The tide took this <Accent>page</Accent>.
          </h1>

          <p className="mt-6 max-w-[46ch] font-body text-base leading-relaxed text-ink-soft">
            Something went wrong on our side while loading this page. Try
            again, and if it still won&rsquo;t load, head back home.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => retry()}
              className="group inline-flex items-center gap-2 rounded-full bg-sea px-6 py-2.5 font-body text-sm font-medium text-cream transition-colors hover:bg-sea-deep"
            >
              <FiRotateCw aria-hidden className="size-4" />
              Try again
            </button>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-2.5 font-body text-sm font-medium text-ink transition-colors hover:border-black hover:bg-black hover:text-cream"
            >
              <FiArrowLeft
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-x-0.5"
              />
              Back to La Union
            </Link>
          </div>

          {error.digest && (
            <p className="mt-8 font-body text-xs text-ink-soft">
              Error code: {error.digest}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
