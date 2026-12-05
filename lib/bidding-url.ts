import { biddingPlatform } from "@/lib/franchise-content";

export interface BiddingLink {
  href: string;
  /** True when `href` points at the external bidding platform. */
  external: boolean;
}

/**
 * Where the "Register on the bidding platform" buttons go.
 *
 * The address comes from NEXT_PUBLIC_BIDDING_URL (never hardcoded). Only
 * http(s) addresses are accepted; anything else (unset, empty, malformed,
 * `javascript:` …) falls back to the contact page so the button never breaks.
 *
 * Note: Next.js inlines NEXT_PUBLIC_* values at build time, and only for the
 * literal `process.env.NEXT_PUBLIC_…` form used below.
 */
export function getBiddingLink(): BiddingLink {
  const raw = process.env.NEXT_PUBLIC_BIDDING_URL?.trim();

  if (raw) {
    try {
      const url = new URL(raw);
      if (url.protocol === "https:" || url.protocol === "http:") {
        return { href: url.toString(), external: true };
      }
    } catch {
      // Not a valid URL: use the fallback below.
    }
  }

  return { href: biddingPlatform.fallbackHref, external: false };
}
