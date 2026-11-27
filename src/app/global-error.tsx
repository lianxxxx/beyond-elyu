"use client";

// Last-resort 500 page, used when the root layout itself fails. It replaces
// the layout, so it brings its own <html>, <body>, CSS, and fonts. The site
// is light only, so there is no theme to restore. No metadata export allowed
// here, so the tab title is a plain <title>.

import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const clashDisplay = localFont({
  src: "./fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash-display",
  weight: "200 700",
  display: "swap",
});

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${clashDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-body text-ink">
        <title>Something broke | beyond elyu</title>
        <main className="flex min-h-[100svh] items-center px-gutter">
          <div className="mx-auto w-full max-w-6xl py-24">
            <div className="max-w-2xl">
              <p className="font-body text-eyebrow font-medium uppercase tracking-[0.18em] text-ink-soft">
                Something broke
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.5rem,1rem+6vw,4.5rem)] font-semibold leading-[0.98] tracking-tight text-ink">
                The tide took this page.
              </h1>

              <p className="mt-6 max-w-[46ch] font-body text-base leading-relaxed text-ink-soft">
                Something went wrong on our side. Try again, and if it still
                won&rsquo;t load, head back home.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => retry()}
                  className="inline-flex items-center rounded-full bg-sea px-6 py-2.5 font-body text-sm font-medium text-cream transition-colors hover:bg-sea-deep"
                >
                  Try again
                </button>
                {/* Plain <a>, not <Link>: the app shell may be what broke. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a
                  href="/"
                  className="inline-flex items-center rounded-full border border-ink/20 px-6 py-2.5 font-body text-sm font-medium text-ink transition-colors hover:border-black hover:bg-black hover:text-cream"
                >
                  Back to La Union
                </a>
              </div>

              {error.digest && (
                <p className="mt-8 font-body text-xs text-ink-soft">
                  Error code: {error.digest}
                </p>
              )}
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
