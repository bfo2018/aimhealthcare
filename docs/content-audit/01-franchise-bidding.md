# 01 – Franchise Bidding Platform: content audit

Read-only audit for the AIM marketing website. Source folder: `/Users/admin/Desktop/Franchise Bidding Platform/` (shortened to `FBP/` below). Paths are relative to it.

**Not opened (path only):** `FBP/backend/.env`, `FBP/backend/.env.docker`, `FBP/franchise-bidding-platform/.env`, `FBP/backend/secrets/`, and the database exports `FBP/biddingplatform.*.json` (admins, users, bids, otps, payments, wallet and deposit exports). The example `.env.*.example` files, `dist/`, `dist.zip` and `Franchise Bidding Platform.zip` were not opened either.

**How to read the evidence:** a statement with a file path is from that file. "Not confirmed" means the code or docs do not settle it. Where the docs and the code disagree, both are given (see section 9).

---

## 1. Purpose and target visitor

**Purpose (one sentence):** The Franchise Bidding Platform is where people apply to become an AIM Franchise Partner, bid in live online auctions for exclusive "zones" (a city or area with pincode coverage), pay for the zones they win, and then run AIM's services in that zone. (Evidence: `docs/ELIGIBILITY_CONTENT.md`, `docs/PRODUCT_DEMO_CONTENT.md`, `docs/ROLES_AND_RESPONSIBILITIES_CONTENT.md`, `docs/Zone-Auction-Policies.md`.)

**Target visitor:** a prospective franchise partner. `docs/ELIGIBILITY_CONTENT.md` names four ideal profiles: healthcare professionals, entrepreneurs, medical representatives and local business owners. These are people who can recruit doctors and nurses and run a zone day to day. They are not patients.

**Important access fact:** there is no self-registration. A person must already exist in the main AIM system. Login checks an AIM ID (`INC…`) or a 10-digit mobile number, then a verification code. (`docs/FRANCHISER_USER_FLOW_ANALYSIS.md` section 2.1; `franchise-bidding-platform/src/app/features/franchise/auth/franchise-login.ts`; `backend/controllers/aimAuthController.js`.) The public website can therefore advertise the opportunity, but it cannot offer a sign-up form that creates a bidding account. How a new person first gets an AIM ID is Not confirmed.

---

## 2. Franchise journey

Routes are in `franchise-bidding-platform/src/app/features/franchise/franchise-routing.module.ts` unless stated. The screen order is taken from `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` section 28 and checked against the routing file.

| # | Step | What happens | Evidence (file paths) |
|---|---|---|---|
| 1 | **Sign in with AIM identity** | Enter AIM ID or mobile, then a 4–8 digit code. The app checks the AIM system, then creates or updates a bidding account and issues a token (about 1 hour). | `/franchise/login`; `features/franchise/auth/franchise-login.ts`, `franchise-auth.service.ts`; `backend/routes/authRoutes.js` (`POST /api/auth/aim-login`); `backend/controllers/aimAuthController.js`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 3.1 |
| 2 | **Franchise application** | First-time users go to `/franchise/complete-profile`. The form collects identity, contact, address, ID proof, experience and acceptance of terms. Saving it sets `terms_accepted`. **No fee is charged here.** | `features/franchise/registration-form/registration-form.ts`; `PUT /api/users/me` in `backend/routes/userRoutes.js`; `docs/TERMS_AND_CONDITIONS_CONTENT.md` section 1 |
| 3 | **Learn the model** (education pages) | Product Demo (`/franchise/product-demo`), Eligibility (`/franchise/eligibility-requirements`), Roles & Responsibilities (`/franchise/roles-responsibilities`), Investment & Earnings (`/franchise/investment-earnings`), Terms & Conditions (`/franchise/contract`), Policies (`/franchise/policies`). | `franchise-routing.module.ts`; docs `PRODUCT_DEMO_CONTENT.md`, `ELIGIBILITY_CONTENT.md`, `ROLES_AND_RESPONSIBILITIES_CONTENT.md`, `INVESTMENT_AND_EARNINGS_CONTENT.md`, `TERMS_AND_CONDITIONS_CONTENT.md`, `Zone-Auction-Policies.md` |
| 4 | **Eligibility checks** | Content only: graduate preferred, 1–3 years sales/healthcare/local business experience, ability to onboard doctors and nurses, "indicative" financial readiness. There is no automated eligibility test. The only hard gates in code are: application submitted (`terms_accepted`) and registration plus zone deposit paid. Admin review status is stored but does **not** block bidding. | `features/franchise/requirements-education/requirements-education.ts`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 3.5; `backend/services/biddingUserApproval.js`; `backend/services/cartCheckoutService.js` |
| 5 | **Registration fee** (one time) | Charged at the **first zone participation checkout**, not on the form. Non-refundable. Default ₹500 + 18% GST = ₹590 (live value comes from Configuration). | `docs/Zone-Auction-Policies.md` section 2; `backend/models/AuctionGlobalSettings.js` (`registrationFeeInr`, `registrationGstPercent`); `backend/utils/registrationPayment.js` |
| 6 | **Zone selection** | On `/franchise/place-bid`, tab "Select Zones". Filter by State, City and Area; select one or several zones. Zones are grouped State -> City. A zone can be joined while it is scheduled or live and before its end time. | `features/franchise/place-bid/place-bid.html`, `place-bid.ts`, `place-bid-zones.service.ts`; `GET /api/bidding/zones/live` in `backend/routes/biddingRoutes.js`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` sections 5–6 |
| 7 | **Cart / checkout** | The separate Zone Cart and Select Zone routes now **redirect to Place Bid** (`{ path: 'zone-cart', redirectTo: 'place-bid' }`). Checkout happens in a dialog on Place Bid. Cart APIs and the `ZoneCart` model still exist in the backend. | `franchise-routing.module.ts`; `features/franchise/zone-cart/`, `features/franchise/select-zone/` (legacy components); `backend/models/ZoneCart.js`; `backend/routes/biddingRoutes.js` (`/cart…`) |
| 8 | **Zone security deposit** | Per zone, paid at the same checkout (wallet first, rest through Razorpay). Default ₹2,000 + GST. Refunded to wallet if you lose or never bid; applied to the winning amount if you win. | `docs/Zone-Auction-Policies.md` section 3; `backend/controllers/zoneParticipationDepositController.js`; `backend/models/ZoneSecurityDeposit.js` |
| 9 | **Live bidding** | In the "Place Bid" tab, bids go over Socket.IO (`join-zone`, `place-bid`, `bid-updated`). Each bid must beat the current high bid by at least the zone's minimum increment. Bids are accepted only in the live window and not while paused. | `backend/socket/biddingSocket.js`; `backend/services/biddingRedis.js`; `docs/Zone-Auction-Policies.md` section 6 |
| 10 | **Auction close and result** | A job closes live auctions after their end time (checks every 2 seconds by default), writes the outcome and tells the winner. The "Auction Results" tab shows won, lost, no-bid, forfeited and re-assigned. | `backend/jobs/auctionCloseJob.js`; `backend/services/auctionOutcomePublisher.js`; `backend/models/AuctionOutcome.js` |
| 11 | **Winning payment** | Winner pays (winning bid − deposit) + 18% GST, in full, online (Razorpay), within the payment window (default 360 hours = 15 days). Wallet balance is not applied to this payment. Miss it and the win is forfeited and may go to the next bidder. | `backend/services/zoneWinPaymentService.js`; `backend/controllers/zoneWinPaymentController.js`; `backend/jobs/winPaymentDeadlineJob.js`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` sections 16–18 |
| 12 | **AIM subscription** | The Investment & Earnings page says the AIM subscription is bought on AIM admin **after** the winning payment. The subscription is not part of this platform's checkout. Prices differ between docs and code (section 9). | `features/franchise/pricing/pricing.ts` (`subscriptionPlans`); `docs/INVESTMENT_AND_EARNINGS_CONTENT.md` |
| 13 | **Contract / agreement** | There is no digital signature or generated contract in the code. The "Contract" page (`/franchise/contract`) is the Terms & Conditions text, and acceptance happens by ticking terms on the application form. A separate franchise agreement is Not confirmed. | `features/franchise/contract/contract.ts`; `docs/TERMS_AND_CONDITIONS_CONTENT.md`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 2.5 |
| 14 | **Zone ownership and My Zones** | After the winning payment the zone is shown as owned in "My Zones" (tabs Owned / Surrendered). Franchisers can raise a zone surrender (release) request, handled as an AIM support ticket. | `features/franchise/my-zones/my-zones.html`; `GET /api/bidding/my-zones`; `POST /api/bidding/zones/:externalZoneId/surrender`; `backend/services/zoneSurrenderService.js` |
| 15 | **Dashboard** | `/franchise/home` is only a static feature page (cards and blurbs). The real working hub is Place Bid plus My Wallet. | `features/franchise/dashboard/franchise-dashboard.ts`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` section 4 |

Also in the app: wallet (balance, activity, withdraw to bank or UPI) in `layout/franchise-wallet-dialog/`; support tickets at `/franchise/support`.

---

## 3. Source documents: what is safe to publish and what is sensitive

"Safe" means general, stable, non-financial statements that describe the opportunity. "Sensitive" means money, percentages, penalties, refund rules or anything legal. Do not publish the sensitive items without owner approval. Legal text is quoted, not rewritten.

### 3.1 `docs/ELIGIBILITY_CONTENT.md`

**Summary:** Four pillars (qualification, experience, business readiness, regional fit), what the company looks for, indicative financial readiness, and four ideal profiles.

| Looks safe to publish | Internal or sensitive |
|---|---|
| "Graduate preferred; MBA adds weight. Strong communication is essential." | "Initial investment: ₹2–5 Lakhs (indicative range)": a money figure. It also conflicts with the auction figures in other docs (section 9). |
| "1–3 years in sales, healthcare, or local business with proven execution." | "Working capital: Ready for 3–6 months of operating runway": a financial expectation. |
| "Open markets in select zones. We match you where demand is active." | "finals are shared during application review": implies a review step that the code does not enforce (admin review does not gate bidding). |
| The four ideal profiles (healthcare professionals, entrepreneurs, medical representatives, local business owners). | |

### 3.2 `docs/INVESTMENT_AND_EARNINGS_CONTENT.md`

**Summary:** Auction-side costs (registration, per-zone deposit, winning-amount settlement), seven earning services, a monthly earnings planner, subscription plans and formulas. It states the figures are loaded from live Configuration and that the planner is "directional" and not a guarantee.

| Looks safe to publish | Internal or sensitive |
|---|---|
| The structure of costs: "one-time registration, per-zone deposit, and winning-amount settlement" (no amounts). | Registration "₹500 + 18% GST (₹90) = ₹590", deposit "₹2,000 + 18% GST = ₹2,360". Defaults, can change at runtime. |
| "There is no separate franchise package on this platform. What you pay to keep a zone is the winning bid settlement for that auction." | "Winning bid − deposit, plus 18% GST", "Default payment window: 15 days". |
| "Zone-exclusive earnings": you earn from services delivered in your allocated zone. | "Illustrative split below (5% / 10% / 85%)" and, in the planner, "Franchiser 80% / Company 20%" of a pool, "Platform Fee 10% of doctor fee", "PG 2.5%". These are earnings percentages and are described as illustrative; two different models appear on one page. |
| Seven services listed (Personal, Audio, Video, Home Visit, Nurse, Physiotherapist, Emergency). | Subscription "Half year ₹300, Yearly ₹600, 2 year ₹1,200". Contradicted by the code (section 9). |
| "Planner figures are illustrative estimates, not guarantees of income or payback." | "Illustrative payback", "Est. monthly share", planner default winning bid ₹50,000 and ₹10,000–₹5,00,000 range: income-style claims, a regulatory and legal risk if published as numbers. |
| | Own accuracy note: "do not hard-code fee values into marketing without checking policy." |

### 3.3 `docs/Zone-Auction-Policies.md`

**Summary:** Twelve sections covering registration, deposit, zones, participation, bidding, results, winning payment, forfeit and re-assign, wallet refunds, fair use. Marked "Document for client / stakeholder review".

| Looks safe to publish | Internal or sensitive |
|---|---|
| The four-rule journey in general terms: register once, deposit to participate, bid fairly, unpaid wins can be re-assigned. | All amounts in "Default figures": "Registration fee ₹500 … not refundable", "Zone security deposit ₹2,000 … refundable if you do not win", "Winner payment window 360 hours", "Winning GST 18%". |
| "Bids are accepted only while the auction status is live and the current time is within the configured start–end window." | Refund and forfeit rules (legal): "The registration fee … is not refunded if you lose auctions, withdraw from zones, or stop using the platform." and "If a winner misses the 360-hour payment window, the zone may move to the next highest unique bidder." |
| "Highest bid wins" at a high level, plus "Paying a deposit does not place a bid for you." | Worked example (₹1,00,000 bid -> ₹1,15,640 due): a real-looking figure. |
| Fair-use and conduct expectations (no collusion). | Admin powers (pause, extend, force-close, re-assign) and the re-assign ladder: operational detail. |

### 3.4 `docs/PRODUCT_DEMO_CONTENT.md`

**Summary:** A six-step guided deck: About, Market potential, Core services (8), Why AIM stands out, Revenue & audience, Investment outlook. Written for franchise partners and investors.

| Looks safe to publish | Internal or sensitive |
|---|---|
| Mission: "To make healthcare accessible within minutes…" and the five platform pillars. | Naming: "AIM — **All India Medicos**" (the owner decided "All India Medic"). Fix before reuse. |
| The service descriptions and how each works (audio, video, home visit, nurse, physio, pharmacy, emergency, personal consultation). | It lists **eight** services (adds Personal Consultation), while the website brief has seven. |
| "Challenges AIM addresses" and "Platform goals". | Claims like "Home healthcare is a rapidly growing sector with strong long-term demand" and "Telemedicine adoption continues to grow globally": market claims with no source. |
| | "Revenue streams", "Subscription-based healthcare plans", "Insurance integration", "Investment opportunity sectors": a business-model and investor-style content, and some items are future plans. Not confirmed which exist today. |

### 3.5 `docs/AIM_EXTERNAL_APIS.md`

**Summary:** A list of calls the bidding platform makes to the main AIM system (zones list, states and cities, franchise details, tickets, payouts). **Entirely internal.**

| Looks safe to publish | Internal or sensitive |
|---|---|
| Nothing for a marketing page. | A hard-coded base URL with a raw IP address, also set as `DEFAULT_AIM_API_BASE` in `backend/services/aimZoneCatalogService.js`. Not copied here. Do not publish. |
| | Endpoint paths, request bodies, and the note that backend ticket calls send a shared key header. |
| | Business rules that leak: direct-purchase zones (`directbuy`, `amount_charge`), "GST on the dashboard is 18% of that purchase price". |

### 3.6 `docs/Bidding_System_API_Integration.md`

**Summary:** How the bidding system calls AIM ticket APIs (zone release ticket, comments) using a shared key, plus a Kafka event for wallet credit on zone release. **Entirely internal.**

| Looks safe to publish | Internal or sensitive |
|---|---|
| Nothing for a marketing page. | A shared-key scheme and an example key value in the `.env` snippet (not copied). |
| | Sample payloads with names and ids (all samples, not copied). |
| | **Legally sensitive:** the Kafka section says wallet credit on zone release is "active = 75%, inactive = 96.5%" of the winning bid (`creditPercent`). That is a surrender refund rule. Do not publish. Where that rule is configured is outside this repo (Not confirmed). |

---

## 4. Zone data model

Zones live in **two places**. The zone list itself (name, city, pincodes, ownership) belongs to the main AIM system. The bidding database stores only the auction settings for a zone, linked by `external_zone_id`.

### 4.1 Bidding database: `BiddingZoneConfig`

File: `backend/models/BiddingZoneConfig.js` (collection per zone; one row per zone, reused across rounds).

| Field | Type / rule |
|---|---|
| `external_zone_id` | String, required, unique. The AIM zone id. |
| `name`, `city`, `state` | Strings |
| `base_price_snapshot` | Number, required, min 0 (starting price in INR) |
| `bid_start_time`, `bid_end_time` | Dates, required |
| `min_bid_increment` | Number, required, default 1000, min 1 |
| `reminder_before_close_minutes` | Number, default 30 |
| `auto_extend_enabled`, `auto_extend_minutes`, `auto_extend_on_bid_within`, `max_extensions`, `extensions_used` | Auto-extend snapshot (not enforced, section 5) |
| `auction_round_id` | Number, default 1. Increases on each relaunch. |
| `area_type` | Enum: `'Urban'`, `'Non-Urban'`, `'Rural'`, `''` |
| `status` | Enum, see below |
| `createdAt`, `updatedAt` | Timestamps |

### 4.2 Exact status values defined in code

| Where | Values | File |
|---|---|---|
| Stored zone auction status (`BiddingZoneConfig.status`) | `scheduled`, `live`, `paused`, `closed`, `cancelled` (default `live`) | `backend/models/BiddingZoneConfig.js` |
| Zone listing status shown to admins (`toZoneListingStatus`) | `available`, `scheduled`, `returned`, `live`, `pause`, `completed` (plus deprecated `open`) | `backend/controllers/adminBiddingZoneStatusController.js`; `features/admin/auctions/shared/auction.types.ts` (`ZoneListingDisplayStatus`) |
| Admin UI zone status | `not_configured`, `configured`, `active`, `closed` | `features/admin/auctions/shared/auction.types.ts` (`ZoneStatus`) |
| Live auction card status | `scheduled`, `active`, `closing_soon`, `paused`, `extended`, `closed` | `auction.types.ts` (`LiveAuction`); `backend/controllers/adminLiveAuctionsController.js` (`apiStatusFromConfig`) |
| Winning-payment status (`AuctionOutcome.win_payment_status`) | `not_required`, `pending`, `partial`, `completed`, `forfeited` | `backend/models/AuctionOutcome.js` |
| Franchiser lifecycle labels | `WON`, `PAYMENT_PENDING`, `PAYMENT_COMPLETED`, `FORFEITED`, `LOST`, `NO_BID` | `backend/services/zoneLifecycleService.js` (as listed in `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 13.4) |
| Security deposit status | `active`, `refunded`, `adjusted` | `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 13.5; `backend/models/ZoneSecurityDeposit.js` |
| Zone surrender status | `pending`, `in_progress`, `completed`, `rejected`, `cancelled` | `features/franchise` service `core/services/zone-surrender.service.ts` |
| My Zones ownership | `owned`, `surrendered` | `core/services/franchise-my-zones.service.ts` |

**How the listing status is derived** (`toZoneListingStatus`, same controller):
- `available`: no auction configured yet, or none that applies.
- `scheduled`: configured, window has not started.
- `live`: inside the bid window.
- `pause`: admin paused it.
- `completed`: auction ended with at least one bid and a winner (zone taken).
- `returned`: ended with no bids, force-closed, cancelled with no winner, forfeited, or winning payment overdue (zone free for a new auction).

There is **no** value literally named "sold", "in auction" or "reserved". The closest are `completed` (taken) and `live` (in auction).

### 4.3 Main AIM zone record (not in this repo)

Fields the bidding code reads from the AIM `getzonesList` response (`backend/services/aimZoneCatalogService.js`, `features/admin/auctions/shared/auction.types.ts` `ExternalZone`): zone id (`_id`), `name`, `state`, `city`, pincode coverage (`pincodes`, `pincodeData`, `pincodeDetails`, `pincodesRef`), area type (Urban / Non-Urban), `amount_charge` (base price), `franchiser_id` (owner; empty means free), `directbuy` (purchased directly, cannot be auctioned). The full AIM schema is Not confirmed because that code is not in the workspace.

### 4.4 Related outcome record: `AuctionOutcome`

`backend/models/AuctionOutcome.js`: `external_zone_id`, `auction_round_id`, `winner_user_id`, `winning_amount`, `total_bids`, `total_bidders`, `base_price_snapshot`, `min_bid_increment`, `bid_start_time`, `bid_end_time`, `closed_at`, `force_closed`, `win_payment_status`, `zone_deposit_applied_inr`, `winning_gst_percent`, `winning_gst_inr`, `total_with_gst_inr`, `initial_payment_due_at`, `full_payment_paid_at`, `win_payment_forfeited_at`, `forfeited_winners[]`, `reassignment_exhausted_at`. (Contains winner and payment data: internal.)

---

## 5. Auction lifecycle

### 5.1 States and transitions

```
(no config) -- admin launches --> live   [bid window may start later: shown as "scheduled"]
live  -- admin pause  --> paused  -- admin resume --> live
live/paused -- admin extend --> same status, bid_end_time + N minutes
live  -- bid_end_time passed (close job) --> closed  -> outcome written
live  -- admin force close (only if zero bids) --> closed (no winner, zone "returned")
live  -- missed close (more than ~1 hour late) --> cancelled (no winner)   [see note]
closed with winner --> win payment: pending -> completed  | forfeited
forfeited --> re-assign to next unique bidder (manual, or automatic if enabled) | zone "returned" for relaunch
```

Evidence: `backend/controllers/adminAuctionLaunchController.js`; `backend/controllers/adminLiveAuctionsController.js` (actions `pause`, `resume`, `close`, `extend`); `backend/jobs/auctionCloseJob.js`; `backend/services/auctionOutcomePublisher.js` (`finalizeAuctionForConfig`, sets `cancelled` at line ~301); `backend/services/auctionLifecycleGuards.js` (close catch-up window default 1 hour, `AUCTION_CLOSE_MAX_LAG_MS`); `backend/jobs/winPaymentDeadlineJob.js`; `backend/services/zoneReassignService.js`.

**Notes:**
- Launching always writes `status: 'live'`, even if the start time is in the future. The "scheduled" label is derived from the dates (`apiStatusFromConfig`, `toZoneListingStatus`). The value `scheduled` is allowed by the schema but no launch path sets it.
- Each relaunch of the same zone increases `auction_round_id`. Deposits and bids belong to one round.
- Admin force close is allowed only while no accepted bid exists (`docs/Zone-Auction-Policies.md` section 6).

### 5.2 How start and end times are set

- Admin launches one or many zones with one `bidStartTime`, `bidEndTime` and `minBidIncrement` (`POST /api/admin/auctions/launch`, `backend/controllers/adminAuctionLaunchController.js`).
- Validation: start and end cannot be in the past (1 minute skew allowed) and end must be at least **5 minutes** after start. Base price must be above zero.
- A zone cannot be launched if it was bought directly, is already won and owned, or already has a running auction.
- Admin UI: `features/admin/auctions/zone-setup/` (bulk launch) and `.../auction-config/`.
- Fallback helper: `backend/services/biddingZoneService.js` auto-creates a bidding row if none exists, with start = now and end = now + `BIDDING_DEFAULT_WINDOW_HOURS` (default **168 hours**). The comment says this is until a bidding admin exists. Whether it is still used in production is Not confirmed.
- Admin can extend a running auction by 1–180 minutes (default 15) (`adminLiveAuctionsController.js`).

### 5.3 What the auction global settings control

Singleton document `AuctionGlobalSettings` (`backend/models/AuctionGlobalSettings.js`; endpoints `GET/PUT /api/admin/auction-settings` in `backend/routes/auctionGlobalSettingsRoutes.js`; admin screen `features/admin/auctions/auction-config/`). Defaults in the model:

| Setting | Default | Controls |
|---|---|---|
| `defaultDurationMinutes` | 10080 (7 days) | Default auction length offered in admin |
| `reminderBeforeCloseMinutes` | 30 | Reminder before close |
| `minIncrementDefault` | 25000 | Default minimum bid step offered at launch |
| `autoExtendEnabled`, `autoExtendMinutes`, `autoExtendOnBidWithin`, `maxExtensions` | true, 15, 10, 3 | Auto-extend rules copied into each launched zone. **Not enforced anywhere in the code**; the model comment says "enforce in a future job / socket hook" (`BiddingZoneConfig.js`; `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 13.3). |
| `registrationFeeInr`, `totalRegistrationInr` | 500, 500 | One-time registration fee |
| `registrationGstPercent` | 18 | GST on registration and deposit |
| `zoneAuctionDepositInr` | 2000 | Per-zone deposit |
| `winPaymentWindowMinutes` | 21600 (15 days) | Time to pay after a win or re-assign (max 525600 = 365 days) |
| `autoReassignOnForfeit` | false | Auto-assign the next bidder on forfeit |
| `reassignMaxPlace` | 3 | How far down the bidder ladder a zone can be re-assigned |

Winning GST (18%) is hard-coded (`backend/services/zoneWinPaymentService.js`, per `docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 17.1), not a setting. The minimum bid step used at bid time falls back to 1000 if a zone has none (`backend/utils/biddingIncrement.js`).

---

## 6. API endpoints for public zone and auction data

### 6.1 Is there a public, unauthenticated zones or auctions endpoint today?

**No.** All zone and auction endpoints in the bidding backend require a login token (`authMiddleware`, JWT in the `Authorization` header). Socket.IO also requires a token (`io.use` in `backend/socket/biddingSocket.js`).

The only unauthenticated bidding route that returns platform data is `GET /api/bidding/platform-policy` (fees, deposit, GST, payment window). It returns no zones. It also sits behind an open `cors()` (all origins, `backend/server.js`).

### 6.2 Existing endpoints

Base path `/api`. All routers are mounted in `backend/server.js`. "Auth" means a Bearer JWT is required. Admin routes need an admin-type token.

| Method | Path | Auth | What it returns (main fields) | Source |
|---|---|---|---|---|
| GET | `/bidding/platform-policy` | **None** | `policy`: `registrationFeeInr`, `registrationGstPercent`, `registrationGstInr`, `amountPayableInr`, `zoneAuctionDepositInr`, `winPaymentWindowMinutes`, `reassignMaxPlace`, `updatedAt` | `backend/controllers/platformPolicyController.js` |
| GET | `/bidding/zones/live` | Franchiser | `zones[]` (live, paused, scheduled): `id`, `name`, `state`, `city`, `areaType`, `pincodeAreas`, `pincodes`, `basePrice`, `currentBid`, `minBidIncrement`, `biddersCount`, `bidsCount`, `lastBidAt`, `bidStartTime`, `bidEndTime`, `status`, `auctionRoundId`, `withinWindow`, `canBid`, `paymentRequired`, `userParticipated`, `leaderboard` (**bidder info, not public**); also `areaOptions`, `total` | `backend/controllers/biddingController.js` (`getLiveZonesCatalog`) |
| GET | `/bidding/zones/franchise-catalog` | Franchiser | `zones[]` the user joined: same fields plus `winnerUserId`, `userWon`, win-payment fields | `getFranchisePlaceBidCatalog` |
| GET | `/bidding/zones/auction-results` | Franchiser | Ended auctions with the user's result | `getAuctionResultsCatalog` |
| GET | `/bidding/zones/status` | Franchiser | Per-zone status rows | `getZonesBiddingStatus` |
| GET | `/bidding/history/:externalZoneId` | Franchiser | Bid history for a zone | `getBidHistory` |
| GET | `/bidding/snapshot/:externalZoneId` | Franchiser | Current bidding snapshot | `getZoneBiddingSnapshot` |
| GET | `/bidding/zones/:externalZoneId/auction-activity` | Franchiser | The caller's own journey for a zone, plus leaderboard | `getFranchiseZoneAuctionActivity` |
| GET | `/bidding/my-zones` | Franchiser | The caller's owned and surrendered zones | `franchiseMyZonesController.js` |
| GET | `/bidding/won-zones/payments` | Franchiser | Winning payments due | `zoneWinPaymentController.js` |
| GET | `/bidding/cart`, `/bidding/cart/checkout-summary` | Franchiser | Legacy cart | `zoneCartController.js` |
| GET | `/admin/bidding-zones/status`, `/admin/bidding-zones/details/:id`, `/admin/bidding-zones/listing-details/:id` | Admin | Listing status (`available`…`completed`), bids, deposits, winners | `backend/controllers/adminBiddingZoneStatusController.js` |
| GET | `/admin/auctions/live`, `/admin/auctions/history`, `/admin/auctions/payments` | Admin | Live auctions, history, win payments (winner names and mobiles) | `adminLiveAuctionsController.js`, `adminAuctionHistoryController.js`, `adminAuctionPaymentsController.js` |
| GET/PUT | `/admin/auction-settings` | Admin | Global settings | `auctionGlobalSettingsController.js` |
| GET | `/admin/dashboard/stats` | Special stats auth | Admin dashboard numbers | `backend/middleware/adminDashboardStatsAuth.js` |
| POST | `/auth/aim-login`, `/auth/send-otp`, `/auth/verify-otp` | None (these create the session) | Token and user flags | `backend/routes/authRoutes.js` |

**Zone list in the main AIM system:** the bidding backend gets the full zone list (including areas with no auction yet) from `POST /admin/getzonesList` on the AIM API (`backend/services/aimZoneCatalogService.js`). That call sends only a `Content-Type` header, no token, so it **looks** unauthenticated from the caller's side. Whether the AIM server really accepts anonymous calls is Not confirmed (that server is not in this workspace). The response includes ownership and direct-purchase data, so it should **not** be called from the public website.

### 6.3 Proposal (do not build yet): minimal read-only public endpoints

Principles: GET only, no token, no personal data, cached (for example 60 seconds), rate-limited, and CORS limited to the website origin instead of all origins. Never return winner ids or names, bidder lists, leaderboard, deposits, payment fields, `franchiser_id`, or `directbuy` amounts.

**1. `GET /api/public/zones`**

Query: `state`, `city`, `status` (optional), `page`, `limit`.

Per zone, return exactly:
- `id` (a public-safe id; reuse `external_zone_id` only if the owner agrees it is not sensitive)
- `name`
- `state`
- `city`
- `areaType` (`Urban` | `Non-Urban` | `Rural` | null)
- `listingStatus` (one of `available`, `scheduled`, `live`, `completed`, `returned`; map `pause` to `live` or hide it)
- `pincodeCount` (number only; add the pincode list only if the owner approves)
- `basePrice` (INR) **only if** the owner approves publishing prices. Otherwise omit.

Response also: `total`, `updatedAt`.

**2. `GET /api/public/auctions/upcoming`**

Returns auctions with `scheduled` or `live` status, soonest first.

Per auction, return exactly: `zoneId`, `zoneName`, `city`, `state`, `areaType`, `status` (`scheduled` | `live` | `closing_soon`), `bidStartTime`, `bidEndTime` (ISO, UTC), `basePrice`, `minBidIncrement`, `biddersCount`, `bidsCount`. Optional `currentBid` for live auctions only if the owner approves.

**3. `GET /api/public/zones/summary`** (optional, good for a homepage counter)

Return counts only: `totalZones`, `availableZones`, `liveAuctions`, `upcomingAuctions`, `completedZones`, `statesCovered`, `citiesCovered`, `updatedAt`.

**4. Policy:** keep the existing `GET /api/bidding/platform-policy` (already unauthenticated) or alias it as `GET /api/public/platform-policy`. Only expose it publicly if the owner approves showing fees.

Data source note: `available` zones exist only in the main AIM system, while `scheduled`, `live`, `completed` and `returned` come from the bidding database. A public "zones" endpoint therefore needs a server-side join of the two. Because the website must never call AIM directly, the join belongs in the bidding backend.

---

## 7. Franchise earnings

All earning percentages found are in the **frontend planner** and the docs. The bidding backend does not compute franchiser earnings. No settlement code for franchiser percentages is in this repo.

**Where the percentages are configured**
- Hard-coded constants in `franchise-bidding-platform/src/app/features/franchise/pricing/pricing.ts` (for example `franchiserSharePct = 80`, `companySharePctFixed = 20`, `platformFeePct = 10`, `gstPctOnPlatformFee = 18`, `paymentGatewayPct = 2.5`, pharmacy commission 10%, emergency slab tables). They are labelled "Illustrative … contract may vary" in the code comments.
- Registration, deposit, GST and payment window come from Configuration (`FranchisePlatformPolicy` in `core/models/franchise-platform-policy.model.ts`, loaded from `GET /api/bidding/platform-policy`).
- The real revenue-sharing settings are Not confirmed. `backend/models/User.js` has string fields `franchiser_commission` and `admin_commission`, so a per-franchise commission appears to be stored on the user record, but their meaning and values are Not confirmed. Actual payout logic lives in the main AIM system (not in this workspace).

**Logic as described (no amounts)**
- Consultation services (audio, video, home visit, nurse, physiotherapist): the doctor/nurse/physio keeps the consultation fee. A platform fee of 10% of that fee is added. After estimated payment-gateway cost (only when paid online) and, for audio and video, third-party call cost, the remaining pool is split 80% franchiser and 20% company.
- Personal consultation: a fixed small amount per completed session token, split 80/20.
- Emergency: private ambulance agencies pay a fixed amount by trip-cost slab; hospital ambulances pay 10% of a distance-based trip charge.
- Pharmacy: franchiser earns 10% of each order's value.
- Monthly figure in the planner = sum over services of (appointments per day × estimated franchiser amount) × working days (default 26). "Illustrative payback" = amounts paid today ÷ estimated monthly share.
- `docs/INVESTMENT_AND_EARNINGS_CONTENT.md` also shows an older "5% company / 10% franchiser / 85% provider" split. The current planner code does not contain it (section 9).

**Public-use note:** these are projections, not guaranteed income. Publishing percentages or payback estimates creates regulatory and legal risk. Show them only after owner and legal approval, and always as "illustrative".

---

## 8. Screens worth showing as screenshots (franchise side)

Existing demo videos for the services are in `franchise-bidding-platform/src/assets/demos/*.mp4`. A folder of manual screenshots exists at `/Users/admin/Desktop/Franchiser User Manual Screenshots` (not opened, contents Not confirmed). Use demo or dummy data only. Real user data must not appear.

| # | Screen | Route | Component file |
|---|---|---|---|
| 1 | Franchise application (registration form) | `/franchise/franchise-application` (first time: `/franchise/complete-profile`) | `src/app/features/franchise/registration-form/registration-form.html` |
| 2 | Select Zones (zone discovery with State / City / Area filters) | `/franchise/place-bid`, tab "Select Zones" | `src/app/features/franchise/place-bid/place-bid.html` |
| 3 | Place Bid (live bidding card with countdown and current bid) | `/franchise/place-bid`, tab "Place Bid" | `src/app/features/franchise/place-bid/place-bid.html` |
| 4 | Auction Results and winning payment dialog | `/franchise/place-bid`, tab "Auction Results" | `place-bid.html`, `place-bid/won-zones-payment-dialog/` |
| 5 | My Zones (owned zones) | `/franchise/my-zones` | `src/app/features/franchise/my-zones/my-zones.html` |
| 6 | Investment & Earnings (planner) | `/franchise/investment-earnings` | `src/app/features/franchise/pricing/pricing.html` |

Why these six: they cover the real flow (apply -> pick zone -> bid -> win and pay -> own the zone) plus the commercial overview. Alternatives: Terms & Conditions (`/franchise/contract`, `features/franchise/contract/contract.html`) and Product Demo (`/franchise/product-demo`, `features/franchise/product-demo/product-demo.html`). The dashboard at `/franchise/home` is a static feature page and is a weak choice. There is **no map-based zone picker** in the franchise screens (zone selection is a filtered list).

---

## 9. Needs owner confirmation

**Naming and scope**
1. Product name: `docs/PRODUCT_DEMO_CONTENT.md` and `features/franchise/product-demo/product-demo.html` say "All India **Medicos**". Owner decision is "All India Medic". Confirm which is right and fix the app copy.
2. Service count: the Product Demo lists **eight** services (including Personal Consultation); the website brief has **seven**.
3. How a new person gets an AIM ID before they can log in to the bidding platform. Not confirmed.
4. Whether there is a separate franchise agreement or contract signature beyond ticking terms on the application form. Not confirmed.
5. Whether the BiddingZone auto-create fallback (`backend/services/biddingZoneService.js`) is still used.

**Conflicts between docs and code**
6. **Subscription plans and prices.** The doc lists Half year ₹300, Yearly ₹600, 2 year ₹1,200 (`docs/INVESTMENT_AND_EARNINGS_CONTENT.md`). The code lists Free (first 3 months), 3 months ₹300, 6 months ₹500, 1 year ₹800, 2 years ₹1,500 (`pricing.ts`, `subscriptionPlans`). Which is current is Not confirmed.
7. **Earning split.** The doc shows "5% / 10% / 85%" per service plus an "80/20" planner. The code only contains 80/20 plus a 10% platform fee, 10% pharmacy and slab-based emergency amounts. The doc is probably outdated, Not confirmed.
8. **Investment size.** `docs/ELIGIBILITY_CONTENT.md` says "Initial investment ₹2–5 Lakhs (indicative range)". The planner in `pricing.ts` uses illustrative winning bids of ₹1,00,000 (Urban) and ₹50,000 (Non-Urban) with a slider up to ₹5,00,000, plus registration, deposit and GST. These do not obviously match.
9. **Installments.** `docs/INVESTMENT_AND_EARNINGS_CONTENT.md` says there is no instalment plan; `docs/Zone-Auction-Policies.md` section 8 says "where installment / partial plans are enabled…"; the code only accepts a full payment (`docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 17.3). Treat as full payment only, but confirm.
10. **Payment window units.** 360 hours, 15 days and 21600 minutes are the same period. The model default is in minutes (`AuctionGlobalSettings.js`). Confirm the public wording.
11. **Minimum bid increment.** Zone default 1000 (`BiddingZoneConfig.js`), global default 25000 (`AuctionGlobalSettings.js`), and 1000 fallback at bid time. Confirm the real value to quote, if any.

**Rules that need a business or legal decision**
12. Winner's deposit GST: the code keeps it and does not refund it; whether that is intended is Not confirmed (`docs/FRANCHISER_USER_FLOW_ANALYSIS.md` 27.3).
13. Wallet cannot be used for the winning payment; confirm that is intended.
14. Admin approval does not block bidding in code, while the Eligibility copy implies an application review. Confirm.
15. Auto-extend settings exist but are not enforced; do not promise "automatic time extension" on the website until confirmed.
16. Zone surrender credit: the Kafka doc says 75% (active) or 96.5% (inactive) of the winning bid is credited on release (`docs/Bidding_System_API_Integration.md`). Where that is set and whether it can be public is Not confirmed.
17. Terms say unpaid wins forfeit the zone deposit (`docs/TERMS_AND_CONDITIONS_CONTENT.md`, the "Win pay or forfeit" row and the payment-window section). Confirm the refund and forfeit wording before any public use.

**Public data**
18. Whether zone names, base prices, bid windows and bidder counts may be shown publicly, and whether `external_zone_id` is safe to expose.
19. Whether the main AIM `getzonesList` endpoint is truly open without authentication (section 6.2).
20. Where real franchiser commission is configured and settled (`franchiser_commission` and `admin_commission` on the user record, plus the main AIM system). Not confirmed.
21. Market claims in the Product Demo ("rapidly growing", "continues to grow globally"). No source is given.
22. Contact details, support phone and email for franchise enquiries: not found in the bidding docs (the site keeps placeholders for now).
23. Real counts (zones, cities, states, active franchisers) for any public counters: not available in the files read, and the database exports were not opened.

**Operational and risk items**
24. The docs and `backend/services/aimZoneCatalogService.js` contain a hard-coded raw-IP AIM API base URL over plain `http://`. Treat as internal. Confirm it is not production traffic over an unencrypted link.
25. `docs/Bidding_System_API_Integration.md` includes an example shared-key value. Confirm that it is not a real key.
