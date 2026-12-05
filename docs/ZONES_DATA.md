# Zone availability data: how to update it by hand

The public pages `/franchise/zones` and `/franchise/zones/[id]` and the upcoming-auction banner read zones from the live AIM API when `AIM_API_BASE_URL` is set (see "The live AIM API" below) and from these two JSON files otherwise (`data/zones.json` is the local-dev fallback):

| File | What it holds |
|---|---|
| `data/zones.json` | Every zone and its public status. |
| `data/auctions.json` | Upcoming or running auctions (for the banner). Empty means no banner. |

Pages never read these files directly. They call `getZones()` (`lib/zones.ts`) and `getUpcomingAuctions()` (`lib/auctions.ts`). Both validate the files, so a typo makes `npm run build` fail with a message that names the file and the field, instead of publishing wrong data.

**After every edit:** run `npm run build` (or deploy). The data is baked into the pages at build time.

**Never add** prices, base amounts, bid amounts, fees, percentages, or the name of a zone's owner. The public site must not show them, and `getZones()` drops any field it does not know.

---

## `data/zones.json`

```json
{
  "asOf": "2026-12-04",
  "zones": [
    {
      "id": "karnataka-bengaluru-zone-2",
      "name": "Zone 2",
      "state": "Karnataka",
      "city": "Bengaluru",
      "region": "Bengaluru",
      "areaType": "Urban",
      "pincodes": ["562125"],
      "areas": ["Kugur", "Sarjapura", "Neriga"],
      "publicStatus": "available"
    }
  ]
}
```

### Top level

| Field | Required | Rules |
|---|---|---|
| `asOf` | No | The "Last updated" date. Format `YYYY-MM-DD` (for example `2026-12-04`). Use `null` to hide the line. Update it every time you change a status. |
| `zones` | Yes | A list of zones. Keep at least one zone. |

### Each zone

| Field | Required | Rules |
|---|---|---|
| `id` | Yes | Unique. Lowercase letters, numbers and single hyphens only. Used in the page address, so **do not change it later**. Suggested pattern: `state-city-zone-N`. |
| `name` | Yes | For example `Zone 2`. Cards show it as `City · Zone 2`. |
| `state` | Yes | Spell it the same way for every zone in that state, because the State filter and the grouping match on exact text. |
| `city` | Yes | Same rule. Zones are grouped State, then City. |
| `region` | No | Wider region or district (for example `Tumakuru`). Shown on the zone page and searchable. |
| `areaType` | No | `Urban`, `Non-Urban` or `Rural`. Leave it out or use `""` if unknown (no badge is shown). |
| `pincodes` | Yes | A list of text values, for example `["600104", "600113"]`. Always quote them. |
| `areas` | Yes | A list of area names. Cards show the first 3 and "+N more". The zone page shows all. |
| `publicStatus` | Yes | One of the four values below. |

### Allowed `publicStatus` values

| Value | Shown as | Meaning | "Register to bid" button |
|---|---|---|---|
| `available` | Available (green) | The zone is free. | Yes |
| `scheduled` | Auction scheduled (amber) | An auction is set but has not started. | No |
| `live` | Live (blue, pulsing dot) | An auction is running now. | No |
| `sold` | Sold (grey) | The zone has a winner. | No |

Any other value (even `Available` with a capital A) stops the build.

Mapping from the bidding platform's admin listing statuses (`docs/content-audit/01-franchise-bidding.md`, section 4.2): `available` and `returned` become `available`; `scheduled` stays `scheduled`; `live` and `pause` become `live`; `completed` becomes `sold`. The platform has no status literally called "sold".

---

## `data/auctions.json`

Empty (no banner anywhere):

```json
{ "asOf": null, "auctions": [] }
```

With auctions:

```json
{
  "asOf": "2026-12-04",
  "auctions": [
    {
      "zoneId": "karnataka-bengaluru-zone-2",
      "startsAt": "2026-12-10T10:00:00+05:30",
      "endsAt": "2026-12-17T10:00:00+05:30",
      "title": "December zone auction"
    }
  ]
}
```

| Field | Required | Rules |
|---|---|---|
| `zoneId` | Yes | Must match a zone `id` in `data/zones.json`. An unknown id is skipped (that zone just does not appear in the banner). |
| `startsAt` | Yes | India time **with the offset**: `YYYY-MM-DDTHH:mm:ss+05:30`. Without `+05:30` the build fails. |
| `endsAt` | Yes | ISO date-time with an offset, later than `startsAt`. |
| `title` | No | Heading for the banner. If missing, "Zone auction on the bidding platform" is used. |

How the banner behaves:

- One entry per zone. Entries with the **same** `startsAt` and `endsAt` are shown together as one banner listing all those zones.
- Before `startsAt` it shows a live countdown (days, hours, minutes, seconds). At `startsAt` it flips to "Live now". After `endsAt` that auction disappears. When no auction is left, the banner renders nothing.
- It is shown on `/franchise` and at the top of `/franchise/zones`.
- When you start an auction, also set that zone's `publicStatus` to `scheduled` (and to `live` when it starts), and update `asOf` in `zones.json`. The two files are not linked automatically.
- Remove finished auctions from the file when convenient. The banner already hides them, but the list stays tidy.

---

## The live AIM API (current behaviour)

`getZones()` in `lib/zones.ts` is still the only switch point. Which source it uses depends on one environment variable.

| Situation | What happens |
|---|---|
| `AIM_API_BASE_URL` **set** and the API answers | Zones come from the AIM Website Zone API, cached for about 60 seconds. "Last updated" shows when the data was fetched. The interest form is on. |
| `AIM_API_BASE_URL` **set** but the API fails | The zones page shows a friendly error with a "Try again" button. It does **not** fall back to `data/zones.json` (that file could be stale). A failure is cached for only a few seconds. |
| `AIM_API_BASE_URL` **not set** (local dev) | Zones come from `data/zones.json`. The page shows "Interest form is not configured in this environment" and nobody can submit interest. |

`npm run build` never fails because the API is unreachable (zone pages are then pre-rendered from the ids in `data/zones.json` and refresh on the next revalidation).

### Environment variables (server only, never `NEXT_PUBLIC`)

| Name | Meaning |
|---|---|
| `AIM_API_BASE_URL` | Base URL including `/api`, for example `http://host/api`. |
| `AIM_WEBSITE_API_KEY` | Bearer key for the website endpoints. Never commit or log it. |

Only the names are in `.env.example`.

### API flow

All calls are made by the server (`lib/aim-api.ts`) with `Authorization: Bearer <key>`, `x-source: website`, a 10 second timeout, and no logging of personal data or keys.

1. `POST {base}/administrative/website/getzonelist` with `page` and `tabsize: 50`. All pages are fetched (stops at `totalLen`, at a short page, or after 20 pages).
2. `POST {base}/administrative/website/zone-interest/submit` with only `name`, `email`, `mobile_number`, `zoneIds` (API ids) and `message`. It is called from `app/api/franchise/interest/route.ts` only.

The interest **list** endpoint is not used (privacy) and no bidding-platform API is called.

An error is a non-2xx status **or** `success:false`. It is classified from the message text (case-insensitive): "already have an interest" is a duplicate; "invalid or not available" is unavailable; "api key" is a configuration error; anything else is generic. The browser only ever sees friendly wording.

### Mapping from the API to the public `Zone`

Only these fields are copied (an allowlist): `id`, `name`, `state`, `city`, `region`, `areaType`, `pincodes`, `areas`, `publicStatus`. `amount_charge`, `status`, `current_zone_status`, franchise data and the API `_id` are never sent to the browser.

- **Slug (`id`):** `slug(state)-slug(city)-zone-N`, for example `tamil-nadu-hosur-zone-3`. Names such as `Zone3`, `Zone 3` and `zone-03` all become `zone-3`. If two zones produce the same slug, the later one (sorted by API id) gets `-` plus the last 6 characters of its API id.
- **Display name:** `Zone N`.
- **Status:** `soldOut === false` **and** `availabilityStatus === "Available"` gives `available`. Anything else, including unknown values, gives `sold`. The API has no scheduled/live state, so those two never appear in API mode.
- **Area names:** taken from the API item if it has any of `areas`, `area`, `area_names` or `pincodeData[].area`. Otherwise `areas` from `data/zones.json` when the slug matches. Otherwise empty (the Areas block is then hidden). Search matches pincode, area, city, zone name, region and state.
- **Slug to API id:** `getZonesWithApiIds()` (server only) returns slug to `_id`. Only the interest route uses it.

### Temporary safety override

`lib/zone-overrides.ts` lists `forcedSoldSlugs` (`tamil-nadu-chennai-zone-4`, `karnataka-bengaluru-zone-1`). They are suspended zones and are always shown as **sold** and rejected by the interest route, whatever the API says. **Remove the override once the AIM API returns `soldOut: true` for suspended zones.**

### Express interest

Visitors select available zones (kept in the page and in `sessionStorage`), then fill in name, mobile, email, an optional message and a consent box. The route validates with zod, checks a hidden honeypot field, a minimum 3 second fill time and a limit of 5 submissions per IP per 10 minutes (in memory; a captcha such as Cloudflare Turnstile is the recommended next step). The API message is the visitor's note followed by a consent line with the date.

### Open API items

- The API is on plain HTTP: it needs an HTTPS base URL.
- Suspended zones must come back with `soldOut: true` (then remove the override).
- Area names are not in the zone list yet (JSON areas are used where the slug matches).
- HTTP status codes and error codes are undocumented, so errors are matched by message text.
- The maximum length of `message` is not documented (we send under 600 characters).

---

## Switching to the real API later

Done: see "The live AIM API" above. Only `lib/zones.ts` (`getZones()`) and `lib/auctions.ts` (`getUpcomingAuctions()`) read zone data. `data/zones.json` is now only the local-dev fallback and the source of area names. `data/auctions.json` is unchanged.
