"use client";

// "Copy link" button for guides, so readers can paste the page into a chat or
// a post. Copies the live URL (not localhost) and says "Link copied" for 2s.

import { useEffect, useState } from "react";
import { FiCheck, FiLink } from "react-icons/fi";

// Set by the Clarity script in production only, so it may be missing.
declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      // Clarity custom event, shows up under Filters > Custom events.
      window.clarity?.("event", "copy-link");
    } catch {
      // Clipboard blocked (old browser or no permission): show the URL so it
      // can still be copied by hand.
      window.prompt("Copy this link:", url);
    }
  }

  const Icon = copied ? FiCheck : FiLink;

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1 font-body text-sm font-medium text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
    >
      <Icon aria-hidden className="size-3.5" />
      <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
    </button>
  );
}
