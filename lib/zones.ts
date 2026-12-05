/**
 * Public zone availability data.
 *
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │ getZones() is the ONLY function that reads zone data for display.     │
 * │ Pages, the sitemap and the auction banner all call it and nothing     │
 * │ else. It is the single switch point between the live API and JSON.    │
 * │                                                                      │
 * │ - AIM_API_BASE_URL set  -> AIM Website Zone API (lib/aim-api.ts),     │
 * │   cached for about 60 seconds. If the API fails we do NOT fall back   │
 * │   to the JSON (it could be stale): `loadFailed` is true instead.      │
 * │ - AIM_API_BASE_URL unset (local dev) -> data/zones.json, and the      │
 * │   interest form is switched off (`source` is "json").                 │
 * │                                                                      │
 * │ API zones are mapped with an ALLOWLIST (see mapApiZones): amount,     │
 * │ status, franchise data and the API _id never reach the browser. The  │
 * │ _id is only available through getZonesWithApiIds() (server only).     │
 * │ See docs/ZONES_DATA.md.                                              │
 * └──────────────────────────────────────────────────────────────────────┘
 */

import { cacheLife } from "next/cache";
import zonesFile from "@/data/zones.json";
import { AimApiError, fetchAllApiZones, isAimApiConfigured } from "@/lib/aim-api";
import { forcedSoldSlugs } from "@/lib/zone-overrides";

/** The only statuses the public website understands. */
export type PublicStatus = "available" | "scheduled" | "live" | "sold";

export type AreaType = "Urban" | "Non-Urban" | "Rural";

/**
 * A zone as shown publicly. Deliberately has NO owner, price, fee or bid
 * fields: the public site must never show who owns a zone or any amount.
 */
export interface Zone {
  /** URL-safe, unique, e.g. "karnataka-bengaluru-zone-2". */
  id: string;
  /** e.g. "Zone 2". */
  name: string;
  state: string;
  city: string;
  /** Wider region or district, e.g. "Tumakuru". Optional. */
  region?: string;
  areaType: AreaType | null;
  pincodes: string[];
  areas: string[];
  publicStatus: PublicStatus;
}

/** The shape of data/zones.json. */
export interface ZonesFile {
  /**
   * "Last updated": when the data was fetched (API) or the `asOf` date
   * (JSON). ISO date or date-time, or null when unknown.
   */
  asOf: string | null;
  zones: Zone[];
}

export interface ZonesData extends ZonesFile {
  /** Where the zones came from. "json" means local dev: interest is off. */
  source: "api" | "json";
  /** True when the API is configured but could not be read (zones is empty). */
  loadFailed: boolean;
}

const PUBLIC_STATUSES: readonly PublicStatus[] = [
  "available",
  "scheduled",
  "live",
  "sold",
];
const AREA_TYPES: readonly AreaType[] = ["Urban", "Non-Urban", "Rural"];
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(path: string, problem: string): never {
  throw new Error(`data/zones.json: ${path} ${problem}`);
}

function readString(value: unknown, path: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    fail(path, "must be a non-empty string");
  }
  return value.trim();
}

function readStringList(value: unknown, path: string): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    fail(path, "must be a non-empty list of text values");
  }
  return value.map((item, index) => readString(item, `${path}[${index}]`));
}

/**
 * Validates one zone and copies ONLY the public fields. Anything else in the
 * source (an owner, a price, an internal id…) is dropped here on purpose.
 */
function parseZone(raw: unknown, index: number): Zone {
  const path = `zones[${index}]`;
  if (typeof raw !== "object" || raw === null) fail(path, "must be an object");
  const item = raw as Record<string, unknown>;

  const id = readString(item.id, `${path}.id`);
  if (!ID_PATTERN.test(id)) {
    fail(
      `${path}.id`,
      `"${id}" must use only lowercase letters, numbers and single hyphens`,
    );
  }

  const status = item.publicStatus;
  if (!PUBLIC_STATUSES.includes(status as PublicStatus)) {
    fail(
      `${path}.publicStatus`,
      `"${String(status)}" is not allowed. Use one of: ${PUBLIC_STATUSES.join(", ")}`,
    );
  }

  const areaType = item.areaType;
  if (
    areaType !== undefined &&
    areaType !== null &&
    areaType !== "" &&
    !AREA_TYPES.includes(areaType as AreaType)
  ) {
    fail(
      `${path}.areaType`,
      `"${String(areaType)}" is not allowed. Use one of: ${AREA_TYPES.join(", ")} (or leave it empty)`,
    );
  }

  const region =
    typeof item.region === "string" && item.region.trim() !== ""
      ? item.region.trim()
      : undefined;

  return {
    id,
    name: readString(item.name, `${path}.name`),
    state: readString(item.state, `${path}.state`),
    city: readString(item.city, `${path}.city`),
    ...(region ? { region } : {}),
    areaType: areaType ? (areaType as AreaType) : null,
    pincodes: readStringList(item.pincodes, `${path}.pincodes`),
    areas: readStringList(item.areas, `${path}.areas`),
    publicStatus: status as PublicStatus,
  };
}

/** Validates the whole file (or, later, an API response of the same shape). */
export function parseZones(raw: unknown): ZonesFile {
  if (typeof raw !== "object" || raw === null) fail("root", "must be an object");
  const file = raw as Record<string, unknown>;

  if (!Array.isArray(file.zones)) fail("zones", "must be a list");
  const zones = file.zones.map(parseZone);

  const seen = new Set<string>();
  for (const zone of zones) {
    if (seen.has(zone.id)) fail("zones", `has a duplicate id "${zone.id}"`);
    seen.add(zone.id);
  }

  const asOf =
    typeof file.asOf === "string" && file.asOf.trim() !== ""
      ? file.asOf.trim()
      : null;

  return { asOf, zones };
}

/* -------------------------------------------------------------------------
 * AIM Website Zone API -> public Zone (ALLOWLIST mapping)
 * ----------------------------------------------------------------------- */

const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const ZONE_NAME = /^\s*zone[\s_-]*0*(\d+)\s*$/i;

/** "Zone1" / "Zone 1" / "zone-01" -> { slug: "zone-1", label: "Zone 1" }. */
function zoneNameParts(raw: string): { slug: string; label: string } {
  const match = ZONE_NAME.exec(raw);
  if (match) return { slug: `zone-${match[1]}`, label: `Zone ${match[1]}` };
  return { slug: slugify(raw), label: raw.trim() };
}

function text(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function normaliseAreaType(value: unknown): AreaType | null {
  const key = text(value).toLowerCase().replace(/[\s_]+/g, "-");
  return AREA_TYPES.find((type) => type.toLowerCase() === key) ?? null;
}

/** Collects area names from any of the field shapes the API might use. */
function readAreaNames(item: Record<string, unknown>): string[] {
  const names: string[] = [];
  const add = (value: unknown) => {
    if (typeof value === "string") {
      value.split(",").forEach((part) => names.push(part.trim()));
    } else if (Array.isArray(value)) {
      value.forEach(add);
    } else {
      const record = asRecord(value);
      if (record) add(record.name ?? record.area ?? record.area_name);
    }
  };
  add(item.areas);
  add(item.area);
  add(item.area_names);
  if (Array.isArray(item.pincodeData)) {
    for (const entry of item.pincodeData) add(asRecord(entry)?.area);
  }
  return [...new Set(names.filter(Boolean))].slice(0, 200);
}

interface Snapshot {
  source: "api" | "json";
  loadFailed: boolean;
  /** ISO date-time of the fetch (API) or the JSON `asOf`. */
  asOf: string | null;
  zones: Zone[];
  /** slug -> API _id. Server only: never returned by getZones(). */
  ids: Record<string, string>;
}

function jsonAreas(): Map<string, string[]> {
  return new Map(
    parseZones(zonesFile).zones.map((zone) => [zone.id, zone.areas]),
  );
}

export function mapApiZones(items: unknown[]): {
  zones: Zone[];
  ids: Record<string, string>;
} {
  const fallbackAreas = jsonAreas();
  const rows = items
    .map(asRecord)
    .filter((item): item is Record<string, unknown> => item !== null)
    .filter((item) => text(item._id) !== "")
    // Stable order so a duplicate-slug suffix never moves between fetches.
    .sort((a, b) => text(a._id).localeCompare(text(b._id)));

  const zones: Zone[] = [];
  const ids: Record<string, string> = {};

  for (const item of rows) {
    const apiId = text(item._id);
    const state = text(item.state);
    const city = text(item.city);
    const rawName = text(item.name);
    if (!state || !city || !rawName) continue;

    const parts = zoneNameParts(rawName);
    let id = [slugify(state), slugify(city), parts.slug]
      .filter(Boolean)
      .join("-");
    if (!id) continue;
    if (id in ids) {
      id = `${id}-${apiId.toLowerCase().replace(/[^a-z0-9]/g, "").slice(-6)}`;
      if (id in ids) continue;
    }

    const region = text(item.region);
    const pincodes = Array.isArray(item.pincodes)
      ? [...new Set(item.pincodes.map(text).filter(Boolean))]
      : [];
    const apiAreas = readAreaNames(item);

    // Anything but an explicit "not sold out AND Available" counts as sold.
    let publicStatus: PublicStatus =
      item.soldOut === false && item.availabilityStatus === "Available"
        ? "available"
        : "sold";
    // Temporary safety override (see lib/zone-overrides.ts).
    if (forcedSoldSlugs.includes(id)) publicStatus = "sold";

    ids[id] = apiId;
    zones.push({
      id,
      name: parts.label,
      state,
      city,
      ...(region ? { region } : {}),
      areaType: normaliseAreaType(item.area_type),
      pincodes,
      areas: apiAreas.length > 0 ? apiAreas : (fallbackAreas.get(id) ?? []),
      publicStatus,
    });
  }
  return { zones, ids };
}

/**
 * Development-only data source check (never runs in production). Logs counts,
 * field NAMES of the first API item and the forced-sold zones' status values.
 * No keys, URLs, headers or personal data.
 */
function logDevSnapshot(
  source: "api" | "json-fallback",
  zones: Zone[],
  raw: unknown[] = [],
  ids: Record<string, string> = {},
) {
  if (process.env.NODE_ENV !== "development") return;
  const items = raw.map(asRecord).filter((i): i is Record<string, unknown> => i !== null);
  let soldTrue: number;
  let soldFalse: number;
  if (source === "api") {
    soldTrue = items.filter((item) => item.soldOut === true).length;
    soldFalse = items.filter((item) => item.soldOut === false).length;
  } else {
    soldTrue = zones.filter((zone) => zone.publicStatus === "sold").length;
    soldFalse = zones.length - soldTrue;
  }
  const parts = [
    `source=${source}`,
    `total=${zones.length}`,
    `soldOut:true=${soldTrue}`,
    `soldOut:false=${soldFalse}`,
  ];
  if (source === "api") {
    parts.push(`fields=[${items[0] ? Object.keys(items[0]).join(",") : ""}]`);
    const forced = forcedSoldSlugs.map((slug) => {
      const item = items.find((entry) => text(entry._id) === ids[slug]);
      return item
        ? `${slug}{soldOut:${String(item.soldOut)},availabilityStatus:${String(item.availabilityStatus)}}`
        : `${slug}{not found in API}`;
    });
    parts.push(`forced=${forced.join(" ")}`);
  }
  console.log(`[zones] ${parts.join(" ")}`);
}

/** One cached read, shared by getZones() and getZonesWithApiIds(). */
async function loadSnapshot(): Promise<Snapshot> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });

  if (!isAimApiConfigured()) {
    const file = parseZones(zonesFile);
    logDevSnapshot("json-fallback", file.zones);
    return {
      source: "json",
      loadFailed: false,
      asOf: file.asOf,
      zones: file.zones,
      ids: {},
    };
  }

  try {
    const raw = await fetchAllApiZones();
    const { zones, ids } = mapApiZones(raw);
    logDevSnapshot("api", zones, raw, ids);
    return {
      source: "api",
      loadFailed: false,
      asOf: new Date().toISOString(),
      zones,
      ids,
    };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      const reason = error instanceof AimApiError ? error.kind : "unexpected";
      console.log(`[zones] api error: ${reason}`);
    }
    // Do not keep a failure for long, and never fall back to the JSON.
    cacheLife({ stale: 0, revalidate: 5, expire: 30 });
    return { source: "api", loadFailed: true, asOf: null, zones: [], ids: {} };
  }
}

/** The one and only way pages read zones. See the note at the top of this file. */
export async function getZones(): Promise<ZonesData> {
  const { source, loadFailed, asOf, zones } = await loadSnapshot();
  return { source, loadFailed, asOf, zones };
}

/**
 * Slug -> API _id, for the interest submit route ONLY. Never pass the result
 * to a component or return it from a route.
 */
export async function getZonesWithApiIds(): Promise<Record<string, string>> {
  return (await loadSnapshot()).ids;
}

/** Build-time safety net for generateStaticParams when the API is down. */
export function getFallbackZoneIds(): string[] {
  return parseZones(zonesFile).zones.map((zone) => zone.id);
}
