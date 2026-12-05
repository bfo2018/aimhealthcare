import { NextResponse } from "next/server";
import { AimApiError, isAimApiConfigured, submitInterest } from "@/lib/aim-api";
import { zoneInterestContent } from "@/lib/franchise-content";
import {
  MIN_SUBMIT_SECONDS,
  interestRequestSchema,
  normaliseMobile,
  type InterestErrorCode,
  type InterestResponse,
} from "@/lib/zone-interest-schema";
import { forcedSoldSlugs } from "@/lib/zone-overrides";
import { fill } from "@/lib/zone-utils";
import { getZones, getZonesWithApiIds, type Zone } from "@/lib/zones";

const messages = zoneInterestContent.apiMessages;

/* -------------------------------------------------------------------------
 * Rate limit: 5 submissions per IP per 10 minutes, in memory.
 * This resets on restart and is per server instance. A captcha such as
 * Cloudflare Turnstile is the recommended next step.
 * ----------------------------------------------------------------------- */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Records an attempt. Returns false when the IP is over the limit. */
function allowAttempt(ip: string, now: number): boolean {
  for (const [key, times] of hits) {
    const recent = times.filter((time) => now - time < RATE_WINDOW_MS);
    if (recent.length === 0) hits.delete(key);
    else hits.set(key, recent);
  }
  const recent = hits.get(ip) ?? [];
  if (recent.length >= RATE_LIMIT) return false;
  hits.set(ip, [...recent, now]);
  return true;
}

/** The API "message": the visitor's note (if any) plus a consent line. */
function buildInterestMessage(note: string, now: Date): string {
  const consent = fill(zoneInterestContent.consentLine, {
    date: now.toISOString(),
  });
  const cleanNote = note.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
  return (cleanNote ? `${cleanNote}\n\n${consent}` : consent).slice(0, 600);
}

function reply(
  status: number,
  code: InterestErrorCode,
  extra: Partial<InterestResponse> = {},
) {
  const body: InterestResponse = {
    ok: false,
    code,
    message: {
      validation: messages.validation,
      too_fast: messages.tooFast,
      rate_limited: messages.rateLimited,
      duplicate: messages.duplicate,
      unavailable: messages.unavailable,
      not_configured: messages.notConfigured,
      generic: messages.generic,
    }[code],
    ...extra,
  };
  return NextResponse.json(body, { status });
}

/** "Hosur · Zone 3, Tamil Nadu" */
function displayName(zone: Zone): string {
  return `${zone.city} · ${zone.name}, ${zone.state}`;
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return reply(400, "validation");
  }

  // Honeypot: bots fill the hidden field. Pretend it worked, send nothing.
  if (
    typeof raw === "object" &&
    raw !== null &&
    typeof (raw as { website?: unknown }).website === "string" &&
    (raw as { website: string }).website !== ""
  ) {
    return NextResponse.json({ ok: true, addedCount: 0 } satisfies InterestResponse);
  }

  const parsed = interestRequestSchema.safeParse(raw);
  if (!parsed.success) return reply(400, "validation");
  const input = parsed.data;

  const now = Date.now();
  const elapsed = now - input.startedAt;
  if (elapsed < MIN_SUBMIT_SECONDS * 1000) return reply(400, "too_fast");

  if (!isAimApiConfigured()) return reply(503, "not_configured");

  if (!allowAttempt(clientIp(request), now)) return reply(429, "rate_limited");

  // Slugs -> API ids, server side. Anything not currently available is dropped.
  const [{ zones }, idsBySlug] = await Promise.all([
    getZones(),
    getZonesWithApiIds(),
  ]);
  const bySlug = new Map(zones.map((zone) => [zone.id, zone]));
  const slugs = [...new Set(input.selectedZoneIds)];

  const nameByApiId = new Map<string, string>();
  const zoneIds: string[] = [];
  const dropped: string[] = [];
  for (const slug of slugs) {
    const zone = bySlug.get(slug);
    const apiId = idsBySlug[slug];
    if (
      !zone ||
      !apiId ||
      zone.publicStatus !== "available" ||
      forcedSoldSlugs.includes(slug)
    ) {
      if (zone) dropped.push(displayName(zone));
      continue;
    }
    zoneIds.push(apiId);
    nameByApiId.set(apiId, displayName(zone));
  }
  if (zoneIds.length === 0) {
    return reply(409, "unavailable", { noLongerAvailable: dropped });
  }

  const mobile = normaliseMobile(input.mobile);
  if (!mobile) return reply(400, "validation");

  try {
    const result = await submitInterest({
      name: input.name,
      email: input.email,
      mobile_number: mobile,
      zoneIds,
      message: buildInterestMessage(input.note, new Date(now)),
    });

    const skipped = new Set(result.skippedIds);
    const unavailable = new Set(result.unavailableIds);
    const names = (ids: string[]) =>
      ids.flatMap((id) => {
        const name = nameByApiId.get(id);
        return name ? [name] : [];
      });

    const body: InterestResponse = {
      ok: true,
      addedCount: result.addedCount,
      // If the API does not echo ids, everything not skipped/unavailable was added.
      added: names(
        result.addedIds.length > 0
          ? result.addedIds
          : zoneIds.filter((id) => !skipped.has(id) && !unavailable.has(id)),
      ),
      alreadyRequested: names([...skipped]),
      noLongerAvailable: [...dropped, ...names([...unavailable])],
    };
    return NextResponse.json(body);
  } catch (error) {
    const kind = error instanceof AimApiError ? error.kind : "generic";
    if (kind === "duplicate") {
      return reply(409, "duplicate", { alreadyRequested: allNames(nameByApiId) });
    }
    if (kind === "unavailable") {
      return reply(409, "unavailable", { noLongerAvailable: allNames(nameByApiId) });
    }
    // Config (key) and network problems: never reveal why.
    return reply(502, "generic");
  }
}

function allNames(map: Map<string, string>): string[] {
  return [...map.values()];
}
