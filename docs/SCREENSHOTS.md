# App screenshots on the AIM website

Original JPEGs live in `source-screens/` (gitignored). Processed WebPs are committed under `public/screens/`. Re-run with:

```bash
node scripts/process-screens.mjs
```

Processing for every file: crop Android status bar (≈60px @720 / ≈45px @540; compact app-home dumps trim thin letterbox strips only) and bottom system navigation bar; resize to max width 720px; export WebP quality ≈80. Patient service screens also get a 480px `*-sm.webp` (under 45 KB, quality ≈80) for the home services grid phone peeks (enough pixels for a ~230px phone at 2×).

The four AppsTabs / `/apps` home screens are normalised to a shared **720×1256** frame (extra height cropped from the bottom) so the phone looks the same on every tab.

## AppsTabs / `/apps` — one home screen per app

| Output | Source | Crop | Blurred | Where used |
| --- | --- | --- | --- | --- |
| `public/screens/patient-home.webp` | `patient-home.jpeg` | status + nav; bottom-normalised to 720×1256 | four verification-code boxes | AIM Patient App tab / `/apps` |
| `public/screens/practitioner-home.webp` | `practitioner-doctor-home.jpeg` | status + nav; bottom-normalised to 720×1256 | none | AIM Practitioner App tab / `/apps` |
| `public/screens/pharmacy-home.webp` | `pharmacy-home.jpeg` | thin letterbox + bottom-normalised to 720×1256 | verification-code digits; customer name + order number on each running-order card | AIM Pharmacy App tab / `/apps` |
| `public/screens/driver-home.webp` | `driver-home.jpeg` | thin letterbox + bottom-normalised to 720×1256 | verification-code digits | AIM Driver App tab / `/apps` |

### What remains visible (owner review)

Blur only covers the private regions listed above. Everything else stays as in the demo app. Do not change website copy because of what the screens show.

| Screen | Still visible (not blurred) |
| --- | --- |
| `patient-home.webp` | Profile avatar; display name; menu icon; "Verification code" label (digits blurred); Emergency control; Aim AI control; "NO APPOINTMENT FOR TODAY"; service tile grid; "Book Appointment" side tab |
| `practitioner-home.webp` | Profile avatar; practitioner display name; menu icon; Online toggle; Personal / Audio / HomeVisit / Video service tiles with toggles; Follow Up and Med. Records shortcuts |
| `pharmacy-home.webp` | Pharmacy avatar; pharmacy name ("T Medical"); Online toggle; menu; "Verification code" label (digits blurred); "Running Order" heading and count badge; each card’s time/date, item count, and "Click" button; bottom nav (Home, My Order, Wallet, Notification, Settings) |
| `driver-home.webp` | Profile avatar; driver display name; Online toggle; menu; "Verification code" label (digits blurred); "Running Order" heading and count; empty-state illustration and "Running order is empty"; bottom nav (Home, My Order, Wallet, Notification) |

Phone frame for these four: small punch-hole camera (not a wide dynamic island) so the app title bar stays readable; screen aspect `720/1256` (~9:15.7, matching the cropped homes); image `object-cover` / `object-position: top`. Soft accent circle behind the phone is unchanged. Caption: **Sample screen with demo data.**

## Other processed files (hero, services, peeks)

| Output | Source | Crop | Blur | Where used |
| --- | --- | --- | --- | --- |
| `public/screens/patient/services-hub.webp` | `patient-services-hub.jpeg.jpeg` | status + nav | none | Home hero phone |
| `public/screens/patient/home.webp` | `patient-home.jpeg` | status + nav | four verification-code boxes | (source asset; AppsTabs uses root `patient-home.webp`) |
| `public/screens/patient/audio-call.webp` | `patient-video-new.jpeg` | edge flood-fill: white canvas → transparent; served `unoptimized` so alpha is kept | none | `/services` Audio "In the app" |
| `public/screens/patient/audio-call-sm.webp` | (from `audio-call.webp`) | same | same | Home "Our services" Audio card |
| `public/screens/patient/video-call.webp` | `patient-audio-new.jpeg` | edge flood-fill: white canvas → transparent; served `unoptimized` so alpha is kept | none | `/services` Video "In the app" |
| `public/screens/patient/video-call-sm.webp` | (from `video-call.webp`) | same | same | Home "Our services" Video card |
| `public/screens/patient/home-visit-mock.webp` | `patient-home-visit-new.jpeg` | edge flood-fill transparent; served `unoptimized` | none | Home "Our services" + `/services` Home-Visit |
| `public/screens/patient/home-visit-mock-sm.webp` | (from `home-visit-mock.webp`) | same | same | Home "Our services" Home-Visit card |
| `public/screens/patient/nurse-mock.webp` | `patient-nurse-new.jpeg` | edge flood-fill transparent; served `unoptimized` | none | Home "Our services" + `/services` Nurse |
| `public/screens/patient/nurse-mock-sm.webp` | (from `nurse-mock.webp`) | same | same | Home "Our services" Nurse card |
| `public/screens/patient/physio-mock.webp` | `patient-physio-new.jpeg` | edge flood-fill transparent; served `unoptimized` | none | Home "Our services" + `/services` Physiotherapy |
| `public/screens/patient/physio-mock-sm.webp` | (from `physio-mock.webp`) | same | same | Home "Our services" Physiotherapy card |
| `public/screens/patient/emergency-mock.webp` | `patient-emergency-new.jpeg` | edge flood-fill transparent; served `unoptimized` | none | Home "Our services" + `/services` Emergency |
| `public/screens/patient/emergency-mock-sm.webp` | (from `emergency-mock.webp`) | same | same | Home "Our services" Emergency card |
| `public/screens/patient/pharmacy-mock.webp` | `patient-pharmacy-new.jpeg` | edge flood-fill transparent; served `unoptimized` | none | Home "Our services" + `/services` Pharmacy |
| `public/screens/patient/pharmacy-mock-sm.webp` | (from `pharmacy-mock.webp`) | same | same | Home "Our services" Pharmacy card |
| `public/screens/practitioner/doctor-home.webp` | `practitioner-doctor-home.jpeg` | status + nav | none | (source asset; AppsTabs uses root `practitioner-home.webp`) |
| `public/screens/practitioner/nurse-home.webp` | `practitioner-nurse-home.jpeg` | status + nav | patient names + ID numbers on appointment cards | Kept for possible future use (**approved by owner**) |
| `public/screens/practitioner/physio-home.webp` | `practitioner-physio-home.jpeg` | status + nav | none | Kept for possible future use |

### Captions

- Under every real screenshot on `/apps` and `/services`: **Sample screen with demo data.**
- Under the home "Our services" grid (once, not per card): **App screens shown with demo data.**

### Home services card peeks

Each regular service card and the Emergency card show a phone frame of the matching `*-sm.webp` on that service’s soft accent tint (`color-mix` ≈18% of the base over white). The phone is centred, about **52–58%** of the tint width (min 150px / max 230px), anchored to the bottom and **clipped** so about **75–80%** of the device height shows (rising from the bottom). Screen uses `object-cover` / `object-position: top`; hover/focus pans up ~15%. The old story poster remains the fallback if a screen file is missing. Personal Consultation is not used.

**Tint note:** card utilities (`bg-tone-soft`, `text-tone-ink`, …) must re-bind `--color-tone-*` on `[data-accent]`. Otherwise `@theme` resolves those colours once on `:root` to the primary teal and every card looks the same.

## Owner-approved screens — what is still visible

These four were approved by the owner for use on services / peeks. Blur only covers the private regions listed above; the rest stays as in the app.

| Screen | Visible (not blurred) |
| --- | --- |
| `patient-emergency` | "Available 24/7 with trained paramedic staff on board"; "Premium service" |
| `patient-pharmacy` | Real-looking shop names; delivery charges; delivery time estimates (e.g. "< 27 min"); teal-grey header (real look — Pharmacy accent on the site remains green `#29AA4D`) |
| `patient-home` | "Aim AI" button; user name |
| `practitioner-nurse-home` | Sample appointment types and durations |

## Deliberately not used

| Source | Why |
| --- | --- |
| `patient-personal.jpeg` | Personal Consultation (clinic) is in the app but is **not** one of the seven website services |

## Screens still needed (from a demo account)

- Additional Pharmacy App order / detail screens (beyond home)
- Additional Driver App screens (beyond home)
- Bidding platform and franchise screens
- Cleaner Patient home / Emergency / Pharmacy retakes if the owner later wants the visible demo claims removed from marketing assets

(Pharmacy App home, Driver App home, Emergency, Patient home, and nurse home screens above are already processed for current use.)
