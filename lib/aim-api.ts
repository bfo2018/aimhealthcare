import "server-only";

/**
 * Server-only client for the AIM Website Zone APIs.
 *
 * - Credentials come from AIM_API_BASE_URL (includes /api) and
 *   AIM_WEBSITE_API_KEY. Neither is ever NEXT_PUBLIC or sent to the browser.
 * - Nothing here logs request bodies, personal data or the key.
 * - Errors are mapped to a small set of kinds so callers never need to look
 *   at (or reveal) server messages.
 */

const REQUEST_TIMEOUT_MS = 10_000;
const PAGE_SIZE = 50;
const MAX_PAGES = 20;

export type AimApiErrorKind =
  | "config" // missing/invalid base URL or API key
  | "duplicate" // every selected zone already has an interest request
  | "unavailable" // a selected zone is invalid or not available
  | "network" // timeout, DNS, unreadable response
  | "generic";

export class AimApiError extends Error {
  readonly kind: AimApiErrorKind;
  constructor(kind: AimApiErrorKind) {
    // Deliberately no server message: it could carry details we must not show.
    super(`AIM API error: ${kind}`);
    this.name = "AimApiError";
    this.kind = kind;
  }
}

/** True when the API base URL is set (otherwise we are in local-dev JSON mode). */
export function isAimApiConfigured(): boolean {
  return Boolean(process.env.AIM_API_BASE_URL?.trim());
}

/** Classifies a server message. Case-insensitive text match (codes are undocumented). */
export function classifyApiMessage(message: unknown): AimApiErrorKind {
  const text = typeof message === "string" ? message.toLowerCase() : "";
  if (text.includes("already have an interest")) return "duplicate";
  if (text.includes("invalid or not available")) return "unavailable";
  if (text.includes("api key")) return "config";
  return "generic";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function postJson(path: string, body: unknown): Promise<Record<string, unknown>> {
  const base = process.env.AIM_API_BASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.AIM_WEBSITE_API_KEY?.trim();
  if (!base || !key) throw new AimApiError("config");

  let response: Response;
  try {
    response = await fetch(`${base}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "x-source": "website",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new AimApiError("network");
  }

  let json: unknown = null;
  try {
    json = await response.json();
  } catch {
    // Not JSON: handled below.
  }
  const data = isRecord(json) ? json : null;

  // Status codes are not documented: a non-2xx status OR success:false is an error.
  if (!response.ok || !data || data.success === false) {
    const kind = classifyApiMessage(data?.message);
    if (kind !== "generic") throw new AimApiError(kind);
    if (response.status === 401 || response.status === 403) {
      throw new AimApiError("config");
    }
    throw new AimApiError(data ? "generic" : "network");
  }
  return data;
}

/**
 * Fetches EVERY page of zones (tabsize 50, at most 20 pages). Returns the raw
 * items: callers must map them with an allowlist.
 */
export async function fetchAllApiZones(): Promise<unknown[]> {
  const items: unknown[] = [];
  let total = Infinity;

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const data = await postJson("/administrative/website/getzonelist", {
      page,
      tabsize: PAGE_SIZE,
    });
    const content = Array.isArray(data.content) ? data.content : [];
    if (typeof data.totalLen === "number" && Number.isFinite(data.totalLen)) {
      total = data.totalLen;
    }
    items.push(...content);
    if (content.length < PAGE_SIZE || items.length >= total) break;
  }
  return items;
}

export interface InterestSubmission {
  name: string;
  email: string;
  mobile_number: string;
  zoneIds: string[];
  message?: string;
}

export interface InterestResult {
  addedCount: number;
  /** API _id values. */
  addedIds: string[];
  skippedIds: string[];
  unavailableIds: string[];
}

function idList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (typeof entry === "string") return [entry];
    if (isRecord(entry)) {
      const id = entry.zoneId ?? entry.zone_id ?? entry._id ?? entry.id;
      if (typeof id === "string") return [id];
    }
    return [];
  });
}

export async function submitInterest(
  submission: InterestSubmission,
): Promise<InterestResult> {
  const data = await postJson("/administrative/website/zone-interest/submit", {
    name: submission.name,
    email: submission.email,
    mobile_number: submission.mobile_number,
    zoneIds: submission.zoneIds,
    ...(submission.message ? { message: submission.message } : {}),
  });

  const addedIds = idList(data.added);
  return {
    addedCount: typeof data.addedCount === "number" ? data.addedCount : addedIds.length,
    addedIds,
    skippedIds: idList(data.skippedZoneIds),
    unavailableIds: idList(data.unavailableZoneIds),
  };
}
