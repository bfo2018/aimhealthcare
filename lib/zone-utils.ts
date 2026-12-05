/**
 * Pure helpers for the zone pages (filtering, grouping, URL params, dates).
 * No data access and no clock reads here, so it is safe in server and client
 * components. Zones themselves always come from `getZones()` in lib/zones.ts.
 */

import type { PublicStatus, Zone } from "@/lib/zones";

export const STATUS_ORDER: readonly PublicStatus[] = [
  "available",
  "scheduled",
  "live",
  "sold",
];

export type StatusFilter = PublicStatus | "all";

export interface ZoneFilters {
  /** Free-text search (pincode, area, city, zone name). */
  q: string;
  /** Exact state name, or "" for all states. */
  state: string;
  /** Exact city name (only valid together with a state), or "". */
  city: string;
  status: StatusFilter;
}

export const EMPTY_FILTERS: ZoneFilters = {
  q: "",
  state: "",
  city: "",
  status: "all",
};

export function hasActiveFilters(filters: ZoneFilters): boolean {
  return (
    filters.q.trim() !== "" ||
    filters.state !== "" ||
    filters.city !== "" ||
    filters.status !== "all"
  );
}

function isPublicStatus(value: string | null): value is PublicStatus {
  return STATUS_ORDER.includes(value as PublicStatus);
}

/** Sorted, de-duplicated list of values. */
function sortedUnique(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" }),
  );
}

export function stateOptions(zones: Zone[]): string[] {
  return sortedUnique(zones.map((zone) => zone.state));
}

export function cityOptions(zones: Zone[], state: string): string[] {
  if (!state) return [];
  return sortedUnique(
    zones.filter((zone) => zone.state === state).map((zone) => zone.city),
  );
}

/* -------------------------------------------------------------------------
 * URL query string  <->  filters
 *   ?q=560085&state=Karnataka&city=Bengaluru&status=available
 * Values that do not match the data are ignored, never trusted.
 * ----------------------------------------------------------------------- */

export function parseFilters(search: string, zones: Zone[]): ZoneFilters {
  const params = new URLSearchParams(search);

  const q = (params.get("q") ?? "").slice(0, 80);

  const stateParam = (params.get("state") ?? "").trim().toLowerCase();
  const state =
    stateOptions(zones).find((item) => item.toLowerCase() === stateParam) ?? "";

  const cityParam = (params.get("city") ?? "").trim().toLowerCase();
  const city = state
    ? (cityOptions(zones, state).find(
        (item) => item.toLowerCase() === cityParam,
      ) ?? "")
    : "";

  const statusParam = (params.get("status") ?? "").trim().toLowerCase();
  const status: StatusFilter = isPublicStatus(statusParam)
    ? statusParam
    : "all";

  return { q, state, city, status };
}

/** Query string for the filters, including the leading "?" (or "" if none). */
export function filtersToSearch(filters: ZoneFilters): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.state) params.set("state", filters.state);
  if (filters.state && filters.city) params.set("city", filters.city);
  if (filters.status !== "all") params.set("status", filters.status);
  const text = params.toString();
  return text ? `?${text}` : "";
}

/* -------------------------------------------------------------------------
 * Filtering and grouping
 * ----------------------------------------------------------------------- */

/** Text a zone can be found by. */
function searchText(zone: Zone): string {
  return [
    zone.name,
    `${zone.city} ${zone.name}`,
    zone.city,
    zone.state,
    zone.region ?? "",
    ...zone.pincodes,
    ...zone.areas,
  ]
    .join(" ")
    .toLowerCase();
}

function matchesText(zone: Zone, q: string): boolean {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const text = searchText(zone);
  return terms.every((term) => text.includes(term));
}

/** Everything except the status chip (used for the chip counts). */
export function filterByLocationAndText(
  zones: Zone[],
  filters: ZoneFilters,
): Zone[] {
  return zones.filter(
    (zone) =>
      (!filters.state || zone.state === filters.state) &&
      (!filters.city || zone.city === filters.city) &&
      matchesText(zone, filters.q),
  );
}

export function filterZones(zones: Zone[], filters: ZoneFilters): Zone[] {
  return filterByLocationAndText(zones, filters).filter(
    (zone) => filters.status === "all" || zone.publicStatus === filters.status,
  );
}

export function countByStatus(zones: Zone[]): Record<StatusFilter, number> {
  const counts: Record<StatusFilter, number> = {
    all: zones.length,
    available: 0,
    scheduled: 0,
    live: 0,
    sold: 0,
  };
  for (const zone of zones) counts[zone.publicStatus] += 1;
  return counts;
}

export interface CityGroup {
  city: string;
  zones: Zone[];
}

export interface StateGroup {
  state: string;
  cities: CityGroup[];
}

/** State -> City, alphabetical, zones in natural order (Zone 2 before Zone 10). */
export function groupZones(zones: Zone[]): StateGroup[] {
  const byState = new Map<string, Map<string, Zone[]>>();

  for (const zone of zones) {
    const cities = byState.get(zone.state) ?? new Map<string, Zone[]>();
    const list = cities.get(zone.city) ?? [];
    list.push(zone);
    cities.set(zone.city, list);
    byState.set(zone.state, cities);
  }

  const byName = (a: string, b: string) =>
    a.localeCompare(b, "en", { sensitivity: "base" });

  return [...byState.keys()].sort(byName).map((state) => {
    const cities = byState.get(state)!;
    return {
      state,
      cities: [...cities.keys()].sort(byName).map((city) => ({
        city,
        zones: [...cities.get(city)!].sort((a, b) =>
          a.name.localeCompare(b.name, "en", { numeric: true }),
        ),
      })),
    };
  });
}

/* -------------------------------------------------------------------------
 * Text helpers
 * ----------------------------------------------------------------------- */

/** "Bengaluru · Zone 2" */
export function zoneTitle(zone: Zone): string {
  return `${zone.city} · ${zone.name}`;
}

/** Replaces `{token}` placeholders in copy from lib/franchise-content.ts. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/* -------------------------------------------------------------------------
 * Dates (always India time, fixed locale so server and client agree)
 * ----------------------------------------------------------------------- */

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * "4 Dec 2026" for the "Last updated" line. Accepts `2026-12-04` or a full
 * ISO date-time. Returns null when missing or unreadable (then nothing is shown).
 */
export function formatAsOf(asOf: string | null): string | null {
  if (!asOf) return null;
  const dateOnly = DATE_ONLY.test(asOf);
  const time = Date.parse(dateOnly ? `${asOf}T00:00:00Z` : asOf);
  if (Number.isNaN(time)) return null;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    // A plain date has no time of day, so do not shift it across time zones.
    timeZone: dateOnly ? "UTC" : "Asia/Kolkata",
  }).format(time);
}

/** "10 Dec 2026, 10:00 am IST" */
export function formatIst(iso: string): string {
  const text = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(Date.parse(iso));
  return `${text} IST`;
}
