/**
 * Upcoming zone auctions for the banner.
 *
 * getUpcomingAuctions() is the only function that reads auction data. Today
 * it reads `data/auctions.json` (edited by hand, see docs/ZONES_DATA.md).
 * When a real endpoint exists, only this file changes (same pattern as
 * `getZones()` in lib/zones.ts).
 *
 * The list is NOT filtered by "now" here. This site uses `cacheComponents`,
 * where server code must not read the clock while prerendering, and a
 * build-time "now" would go stale anyway. The banner's client component
 * compares against the visitor's clock instead: it counts down to the
 * start, switches to "live" at the start time, and hides itself after the end.
 */

import auctionsFile from "@/data/auctions.json";

/** One auction for one zone. */
export interface Auction {
  /** Must match a zone `id` in data/zones.json. */
  zoneId: string;
  /** ISO date-time WITH the India offset, e.g. "2026-12-10T10:00:00+05:30". */
  startsAt: string;
  /** ISO date-time with an offset. Must be after `startsAt`. */
  endsAt: string;
  /** Optional heading for the banner. */
  title?: string;
}

export interface AuctionsData {
  asOf: string | null;
  auctions: Auction[];
}

/** `YYYY-MM-DDTHH:mm[:ss]+05:30` */
const IST_DATE_TIME =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?\+05:30$/;
/** Any ISO date-time that carries an explicit offset (`Z` or `±hh:mm`). */
const OFFSET_DATE_TIME =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/;

function fail(path: string, problem: string): never {
  throw new Error(`data/auctions.json: ${path} ${problem}`);
}

function parseAuction(raw: unknown, index: number): Auction {
  const path = `auctions[${index}]`;
  if (typeof raw !== "object" || raw === null) fail(path, "must be an object");
  const item = raw as Record<string, unknown>;

  if (typeof item.zoneId !== "string" || item.zoneId.trim() === "") {
    fail(`${path}.zoneId`, "must be a zone id from data/zones.json");
  }

  const startsAt = item.startsAt;
  if (
    typeof startsAt !== "string" ||
    !IST_DATE_TIME.test(startsAt) ||
    Number.isNaN(Date.parse(startsAt))
  ) {
    fail(
      `${path}.startsAt`,
      'must look like "2026-12-10T10:00:00+05:30" (India time, with +05:30)',
    );
  }

  const endsAt = item.endsAt;
  if (
    typeof endsAt !== "string" ||
    !OFFSET_DATE_TIME.test(endsAt) ||
    Number.isNaN(Date.parse(endsAt))
  ) {
    fail(
      `${path}.endsAt`,
      'must be an ISO date-time with an offset, like "2026-12-17T10:00:00+05:30"',
    );
  }

  if (Date.parse(endsAt) <= Date.parse(startsAt)) {
    fail(`${path}.endsAt`, "must be later than startsAt");
  }

  const title =
    typeof item.title === "string" && item.title.trim() !== ""
      ? item.title.trim()
      : undefined;

  return {
    zoneId: item.zoneId.trim(),
    startsAt,
    endsAt,
    ...(title ? { title } : {}),
  };
}

export function parseAuctions(raw: unknown): AuctionsData {
  if (typeof raw !== "object" || raw === null) fail("root", "must be an object");
  const file = raw as Record<string, unknown>;
  if (!Array.isArray(file.auctions)) fail("auctions", "must be a list");

  return {
    asOf:
      typeof file.asOf === "string" && file.asOf.trim() !== ""
        ? file.asOf.trim()
        : null,
    auctions: file.auctions.map(parseAuction),
  };
}

/** Auctions in `data/auctions.json`, soonest start first. May be empty. */
export async function getUpcomingAuctions(): Promise<Auction[]> {
  const { auctions } = parseAuctions(auctionsFile);
  return [...auctions].sort(
    (a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt),
  );
}
