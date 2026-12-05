# 05 – Pharmacy Driver app: content audit

Read-only audit for the AIM marketing website. Source folder: `/Users/admin/Desktop/Pharmacy Driver App 08-12-25/driver/` (shortened to `DRV/` below). Unless a path starts with something else, paths are relative to `DRV/src/app/`.

**Not opened (path only):**
- `DRV/src/environments/environment.ts` and `DRV/src/environments/environment.prod.ts`
- Any `.env*`, `capacitor.config*`, `google-services*`, or `GoogleService*` files (none found in root glob; none opened)

**Data and secrets seen by accident (not copied here):**
- `DRV/package.json` (line 127) contains a `GOOGLE_API_KEY_FOR_ANDROID` value inside `cordova.plugins`. Key not repeated here.
- A grep for secret prefixes (`rzp_`, `AIza`, `sk_live`, `sk_test`, `BEGIN PRIVATE KEY`, webmail) matched `DRV/src/index.html` and `src/app/services/validation.service.ts`. Keys are not repeated here.
- A 10-digit Indian phone-number regex matched `Login/signIn/login.page.ts`, `Login/login_pin/login_pin.page.ts`, and `Login/forgetPassword/forget-password.page.ts` (and `DRV/src/assets/delete.svg`). Values are not copied here.
- `pharmacyOrderView/pharmacyOrderView.ts` (lines 98–116; commented out in `.html` lines 52–74) contains a dummy `companyInfo` object for AIM Healthcare (address, phone, email, GSTIN); not repeated here.

**How to read the evidence:** Every claim below cites the route or component file verified in code. `"Not confirmed"` marks anything missing from this client codebase (notably driver self-signup, KYC document uploads, vehicle types/RC details, and backend commission rules).

**Names and branding seen in code:** `DRV/src/index.html` has `<title>Ionic App</title>`, `Login/login_pin/login_pin.page.html:11` renders `AIMLOGO_shop.png`, unrouted `Login/home/auth.page.ts:64` still shows PetHub/pawprint legacy references (`"Am new"` / `pawprint-1.svg`), and `myWallet/myWallet.html:360-463` contains patient/doctor wallet FAQ text (`Audio call`, `Video call`, `Home visit`, `Nurse appointment`, `minimum KYC`).

---

## 1. Purpose and target user

**One sentence:** The Driver app lets AIM-provisioned delivery drivers go online in their assigned zone, accept pharmacy medicine deliveries and customer return pickups, follow multi-stop shop-to-customer routes with OTP/UPI-QR verification, stream live foreground GPS, and withdraw delivery earnings. (`dashboard/home.page.ts`, `pharmacyOrderList/pharmacyOrderList.ts`, `pharmacyOrderView/pharmacyOrderView.ts`, `services/location-tracking.service.ts`, `Redeem/redeem.ts`)

**Target user:** An existing AIM delivery driver account provisioned outside this app with a `userId` (AIM ID), `drivername`, assigned `zoneinfo` (`id`, `name`, `pincodes`), and 4-digit `medicalauthcode` (`dashboard/home.page.ts:137-316`, `Login/login_pin/login_pin.page.html`).

---

## 2. Who can join, onboarding journey, documents, and vehicle requirements

### 2.1 Who can join

Based on `app-routing.module.ts`, `Login/login_pin/login_pin.page.html`, and `dashboard/home.page.ts`:

- **Self-registration in this app:** **No.** There is **no** signup route in `app-routing.module.ts` and **no** `"Sign up"` / `"Register"` button on `Login/login_pin/login_pin.page.html` (only Mobile Number, 4-box Password, `Login`, and `Forgot Password ?`). *(Unrouted `Login/home/auth.page.ts` is unused legacy code.)*
- **Provisioned Drivers:** **Yes.** Drivers sign in using credentials created externally (likely by AIM Admin/operations — exact provisioning workflow is **Not confirmed** in `DRV/`).

### 2.2 Step-by-step driver login & profile setup journey

Because driver self-onboarding does not exist in `DRV/`, the in-app journey begins after account creation:

1. **Receive credentials outside the app** — **Not confirmed** (no registration flow inside `DRV/`).
2. **Sign in with Mobile Number + 4-character Password (`/login-pin`)** — `Login/login_pin/login_pin.page.ts` + `.html`
   - Also supports SIM/phone autofill suggestions if present and OTP password recovery (`/forget-password`).
3. **First-time password & security setup (`/firestResetPassword`)** — `Login/firestResetPassword/firestResetPassword.ts` + `.html`
   - If flagged for initial reset, driver sets a new 4-character password (`Change Password`) plus a Security Question and Security Answer (`driver/updateprofile/:userId`).
4. **Review & update personal profile & addresses (`/EditOwnerProfile`, `/addAddress`, `/newAddress`)** — `Registration/EditOwnerProfile/editOwnerInfo.component.ts` + `.html`, `Registration/addAddress/addAddress.ts`, `Registration/newAddress/newAddress.page.ts`
   - Update profile photo (`driver/profileupload`), bio, email, OTP-verified phone updates, password, and security question/answer (`driver/updateprofile/:userId`).
   - Add or edit personal/active addresses on an India-restricted Google Map (`country: 'India'`, Door No., Street, Landmark, State, City, Pincode).
5. **View zone assignment & go Online (`/home`)** — `dashboard/home.page.ts` + `.html`
   - Dashboard shows `drivername`, AIM ID (`userId`), assigned delivery zone (`zoneinfo.name` / `zoneinfo.pincodes`), and the driver's 4-digit `medicalauthcode`.
   - Driver toggles the **Online/Offline** switch (`PUT driver/updatestatus`). While Offline (`!userData.status`), `enableToggleMsg()` blocks opening Orders, Wallet, Notifications, Profile, and Support (`dashboard/home.page.ts:416-692`). If the driver tries to go Offline with an active job (`order_count == 1`), `offlineAlert()` warns them before switching off (`home.page.ts:340-365`).

### 2.3 Required onboarding documents & vehicle requirements

A full-codebase grep in `DRV/src/app` for `license`, `licence`, `aadhar`, `aadhaar`, `vehicle`, `RC`, `pan card`, and `driving` returned **zero matches**.

| Item | Present in `DRV/` code? | Status for marketing website |
|---|---|---|
| **Onboarding documents (Driving Licence, Aadhaar, PAN, Police Verification, Selfie KYC, etc.)** | **No** (no document upload screens or fields exist in `DRV/src/app/`) | **Not confirmed** — must be confirmed with owner / checked in Admin portal before claiming document checks. |
| **Vehicle types or requirements (2-wheeler, EV, cycle, van, RC, insurance, helmet, bag)** | **No** (no vehicle selector, RC field, or vehicle check exists in `DRV/src/app/`) | **Not confirmed** — must be confirmed with owner before mentioning bike/scooter/vehicle rules. |
| **Driver details visible inside `DRV/`** | Mobile Number, Password, Security Question & Answer, Profile Photo, Bio, Email, Address (India), Zone (`zoneinfo`), 4-digit `medicalauthcode`, Bank/UPI Fund Account for payouts (`/Redeem`). | **Confirmed** (`dashboard/home.page.ts`, `Registration/`, `Redeem/`). |

---

## 3. What a driver can do (delivery flow, returns, tracking & statuses)

### 3.1 How delivery requests arrive and are accepted (`/home`, `/pharmacyOrderList`, `/pharmacyOrderView`)

- **Request Arrival:**
  - Zone-filtered polling via `POST driver/getorderlists` with `{ zone_id: this.userData.zoneinfo.id }` (`dashboard/home.page.ts:270`, `pharmacyOrderList/pharmacyOrderList.ts:528`).
  - Real-time Socket.IO events (`order_refresh`, `pharmacy_order_recive_refresh`, `receive_order_refresh`, `home.page.ts:201`) and FCM push notifications (`PharmacyOrder` via notification channel `driver_notifi`).
  - Order cards display an SLA progress bar driven by server-supplied `driver_timer` minutes across 4 color stages (`#53ba4c -> #ecca00 -> #ec9b00 -> #ec5300`, `pharmacyOrderList.ts:231-288, 831-843`).
- **Accepting or Skipping:**
  - Driver taps **`PickUp`** (`PUT driver/orderaccept`, `pharmacyOrderView/pharmacyOrderView.ts:1150`) to claim the order, moving it to `DriverAssigned`. (Legacy list-level `PUT driver/orderskip` exists in `pharmacyOrderList.ts`.)
  - Dashboard enforces a single-active-order warning (`order_count == 1`, `home.page.ts:107, 363`).

### 3.2 Forward delivery flow steps (`/pharmacyOrderView`, `services/location-tracking.service.ts`)

1. **Sequential Multi-Shop Route Preview:** `loadRouteLegs()` (`pharmacyOrderView.ts:906, 2434`) builds sequential Google Directions legs (`Driver GPS -> Shop 1 -> ... -> Customer`), showing leg distance/ETA, external Google Maps `Direction` launch, and tap-to-call buttons. For multi-pharmacy orders, shop stops unlock sequentially (`shouldShowShopStop`, `pharmacyOrderView.ts:2595`).
2. **Shop Pickup & Handover OTP (`DriverHandovered`):** At each pharmacy, the driver shows their 4-digit `medicalauthcode` (from `/home` or `/pharmacyOrderView` lines `585, 2573`). The shop enters that code in the Shop app, marking that shop `pickup_status = 'DriverHandovered'`. Customer address/delivery section remains locked until all shops have handed over (`DriverHandoveredOrders.length == availableItemInfo.length`, `pharmacyOrderView.ts:957`).
3. **Start Delivery & Live Foreground GPS (`OutForDelivery`):** Once all shops hand over, the driver taps **`I have Received All - Ready For Delivery`** (`PUT driver/orderoutfordelivery`, `pharmacyOrderView.ts:1023`), transitioning the order to `OutForDelivery`.
   - `LocationTrackingService` (`services/location-tracking.service.ts`) tracks active `DriverAssigned` / `OutForDelivery` orders via one foreground `Geolocation.watchPosition` watcher and posts `POST driver/storelivelocation` when **elapsed >= 7s AND moved >= 15m**, or force-pings every **45s** (**`sensitive`**). *(Explicitly comments at line 10: `"Does NOT install a background GPS plugin"`.)*
4. **Unpaid Order Collection via UPI QR (if `!customerpaid`):** When the customer has not prepaid (`!orderDetails.customerpaid` while `OutForDelivery` on forward orders, `pharmacyOrderView.ts:668-814`), the driver taps **`Show QR`** (`POST driver/orderpaymentqr`), displays a zoomable (`100%–250%`) UPI QR code, and polls `PUT driver/orderqrpaid` every **4 seconds** (**`sensitive`**) until `customerpaid === true`.
5. **Customer Handover OTP (`Delivered`) OR Driver Return / Handover:**
   - **Normal completion:** Driver collects the customer's 4-digit `customer_pin` and submits `PUT driver/orderdelivered` (`pharmacyOrderView.ts:1054-1081`), moving the order to `Delivered` (`"Order Delivered Successfully"`).
   - **Undeliverable / Driver-initiated Return:** Driver selects a return reason and taps **`Return`** (`POST driver/orderreturn`, `pharmacyOrderView.ts:1217`).
   - **Reassign / Handover to another driver or shop:** Driver can enter a 4-digit handover OTP via `PUT driver/handoverorder` (`pharmacyOrderView.ts:1535-1548`).

### 3.3 Customer return pickup flow steps (`orderreturn && orderreturnby === 'Customer'`)

1. **Customer Pickup & OTP:** Driver goes to the customer first, enters the customer's 4-digit `customer_pin` via `PUT user/returnverifycustomer` (`pharmacyOrderView.ts:1327-1341`).
2. **Mandatory Return Evidence Photos — `sensitive`:** Driver must capture/upload **minimum 1, maximum 4 photos** of the collected medicines via `/driver/returnorderimages` (`pharmacyOrderView.ts:85, 2228-2323`) before returning items to pharmacies.
3. **Sequential Return Shop Handover:** Approved return pharmacies unlock sequentially (`isNextReturnShop`, `pharmacyOrderView.ts:2607-2632`). At each shop, the driver enters the shop's 4-digit `Pharmacy_pin` (shared by the pharmacy as `medicalauthcode`) via `PUT driver/returnshoporderdelivered` (`pharmacyOrderView.ts:1275-1311`), then completes the entire return via `PUT driver/returnorderdelivered` (`"All Return Items Submitted to Pharmacy"`, line 1110).

### 3.4 Delivery statuses (exact values in code)

From `pharmacyOrderList/pharmacyOrderList.ts:191-212, 560` and `pharmacyOrderView/pharmacyOrderView.ts:142-161, 388-411, 2070`:

- **Order `status` values:** `Approved`, `Inprogress`, `Sent_To_Doctor`, `ShopTimeDecide`, `ReadyToPickup`, `PartialCompleted`, `DriverAssigned`, `OutForDelivery`, `Delivered`, `Accepted`, `Completed`, `ReturnPending`, `Cancelled`, `CustomerCancelled`, `Rejected`.
- **Order list tabs & display labels (`/pharmacyOrderList`):**
  - Forward orders (`DriverAssigned` -> `Ready For Pickup` / `Assigned`, `OutForDelivery` -> `Out For Delivery`, `Delivered` -> `Delivered` / `Completed`, `Pending` / `Skipped`).
  - Return orders (`ReturnPending` -> `Return Pending`, `DriverAssigned` -> `Return Pickup`, `Delivered` -> `Returned`, `tracking_status === 'Return Completed'` -> `Return Completed`).
- **Per-shop `pickup_status` values:** `ReadyToPickup`, `PickedUp`, `DriverHandovered` (`Collected`), `PharmacyHandovered`.

### 3.5 Other capabilities (`/myWallet`, `/Redeem`, `/Notifications`, `/Ticket`)

- **Wallet & Payouts (`/myWallet`, `/Redeem`):** View balance (`unpaidorgamount`), filter earnings vs payout ledger, manage Bank/UPI accounts, and withdraw.
- **Notifications & Support (`/Notifications`, `/Ticket`, `/createTicket`, `/ViewTicket`):** View notification inbox and create/track support tickets (`Support/createTicket/ticket-form.page.html` includes a `Payout` topic requesting `Withdrawal ID`).
- **Absent / Disabled features:** `chatsList/` and `inbox-chat/` folders exist on disk but are **unrouted** in `app-routing.module.ts`; delivery date/time reschedule UI (`Change Delivery Date & Time`) is disabled/commented out in `pharmacyOrderView`.

---

## 4. Earnings and payout logic

> **Logic only:** **No fixed per-km rate, base delivery pay, or driver commission percentage exists in `DRV/` code.** Commission and delivery fee values (`orderDetails.driver_commision`, `orderDetails.delivery_cost`) are computed on the backend and merely displayed/forwarded in `pharmacyOrderView.ts:372, 1056-1108`.

- **Wallet Accumulation:** Completed forward deliveries (`driver/orderdelivered`) and completed returns (`driver/returnorderdelivered`) pass `driver_commision` and `delivery_cost` back to the server and credit `userData.unpaidorgamount` (`myWallet/myWallet.html:16-43`).
- **Payout Mechanics (`Redeem/redeem.ts:860-1000`, `Redeem/redeem.html:90-185, 735-752`):** Identical to the Shop app — links Bank Accounts (9–16 digits + IFSC via `user/validateifsc`) and UPI IDs via Razorpay Fund Accounts (`user/fundcreate`, `user/funddeactivate`) and submits via `user/payout`:
  - **Immediate Transfer (`IMPS` / `UPI`):**
    - **Cap — `sensitive`:** Available **only for amounts strictly less than `₹10,000`** (`withdrawalAmount >= 10000` blocks Immediate transfer and forces Bank `NEFT`; `redeem.ts:920-946`, `redeem.html:752`).
    - **Fee logic — `sensitive`:** Checks `data > 6` (`redeem.ts:929`), then reads slabs from server `employeeConfig.payout` (`redeem.ts:898-907`), or uses hardcoded fallback brackets (`redeem.ts:909-916` — **`sensitive`**):
      - `< ₹500` -> **`₹10`**
      - `₹500–₹1,000` -> **`₹15`**
      - `<= ₹10,000` -> **`₹50`**
      - Deducted from payout (`Actual Amount - Service Charge`).
  - **Standard Transfer (`Within 3-4 Working Days` / `NEFT`, Bank Account only):**
    - Mandatory for **`>= ₹10,000`** (`redeem.ts:921-927`); UPI is hidden.
    - **Fee — `sensitive`:** **`₹0`** extra charge (`paymentCharges = 0`, `redeem.ts:935, 965`).
    - *(Same UI/backend mismatch as Shop app: UI says `"Within 3-4 Working Days"` at `redeem.html:109, 735`, while `redeem.ts` posts `within24hours` and `myWallet.ts` shows `"within 24hrs"`.)*

---

## 5. Recommended screens for website screenshots (6 screens)

| # | Screen Name | Route (`app-routing.module.ts`) | Component File(s) (`DRV/src/app/...`) | Needs Demo Account? | Why show on website |
|---|---|---|---|---|---|
| 1 | **Driver Sign-In** | `/login-pin` | `Login/login_pin/login_pin.page.ts` + `.html` | **No** (public login screen) | Clean AIM Driver login screen showing mobile number + 4-box password entry. |
| 2 | **Driver Live Dashboard** | `/home` | `dashboard/home.page.ts` + `.html` | **Yes** (provisioned Driver account) | Shows Online/Offline shift toggle, assigned delivery zone (`zoneinfo`), 4-digit `medicalauthcode`, and active job alert counts. |
| 3 | **Zone Order & Return Queue** | `/pharmacyOrderList` | `pharmacyOrderList/pharmacyOrderList.ts` + `.html` | **Yes** (online Driver account with zone orders) | Highlights Assigned, Out For Delivery, Delivered, and Return Pickup tabs with 4-stage color SLA countdown timers. |
| 4 | **Multi-Stop Delivery Route & OTP Handover** | `/pharmacyOrderView` | `pharmacyOrderView/pharmacyOrderView.ts` + `.html` | **Yes** (Driver account with an active forward order) | Demonstrates Google Directions stop sequence (Shop -> Customer), Google Maps `Direction` launch, Shop `medicalauthcode` handover, and Customer 4-digit `customer_pin` completion. |
| 5 | **Cashless Doorstep UPI QR & Return Photo Proof** | `/pharmacyOrderView` *(UPI QR modal / Return pickup state)* | `pharmacyOrderView/pharmacyOrderView.ts` + `.html` | **Yes** (Driver account with an unpaid `OutForDelivery` order or `Return` order) | Proves doorstep company UPI QR collection (auto-confirmed on payment) and 1–4 photo evidence capture on customer returns. |
| 6 | **Driver Wallet & Payouts** | `/myWallet` *(and `/Redeem`)* | `myWallet/myWallet.ts` + `.html` *(and `Redeem/redeem.ts` + `.html`)* | **Yes** (Driver account with sample `driver_commision` earnings & bank/UPI saved) | Shows per-delivery commission ledger and choice of Immediate (`IMPS`/`UPI`) or zero-fee Bank (`NEFT`) withdrawal. |

---

## 6. Benefits for drivers supported by code

| Benefit | Proof in code |
|---|---|
| **Work inside an assigned delivery zone** | Driver orders are filtered to the driver's assigned `zoneinfo.id` / pincodes (`POST driver/getorderlists`, `dashboard/home.page.ts:270`, `pharmacyOrderList.ts:528`), and drivers control availability with a single Online/Offline switch (`driver/updatestatus`). |
| **Step-by-step multi-shop routing & one-tap navigation** | `loadRouteLegs()` (`pharmacyOrderView.ts:2434`) sequences multiple pharmacy pickups before the customer drop-off, unlocks stops in order (`shouldShowShopStop`, `isNextReturnShop`), calculates distance/ETA, and opens turn-by-turn Google Maps directions plus one-tap calling. |
| **Protected doorstep payment collection via company UPI QR** | For unpaid orders (`!customerpaid`), drivers show a company UPI QR code (`driver/orderpaymentqr`) with automatic server confirmation polling (`driver/orderqrpaid`, `pharmacyOrderView.ts:754-814`)—no personal UPI transfers needed. |
| **Clear OTP and photo proof for dispute protection** | Every forward handover uses 4-digit shop (`medicalauthcode`) and customer (`customer_pin`) codes, and every customer return requires 1–4 photos of collected medicines (`driver/returnorderimages`) plus shop `Pharmacy_pin` confirmation before closing. |
| **Fast or zero-fee withdrawals** | Drivers view earned `driver_commision` in `/myWallet` and withdraw via Immediate `IMPS`/`UPI` (`< ₹10,000`) or zero-fee Bank `NEFT` (`Redeem/redeem.ts`, `Redeem/redeem.html`). |

---

## 7. Trust and safety points safe to claim publicly

1. **Closed driver onboarding (pre-provisioned accounts):** Unlike open-signup apps, `DRV/` has no self-registration screen; only pre-created AIM driver accounts assigned to a specific zone (`zoneinfo`) can sign in and toggle Online (`Login/login_pin/login_pin.page.html`, `dashboard/home.page.ts`).
2. **Shift-gated visibility & active-order lock:** Drivers must toggle Online to access active delivery queues (`enableToggleMsg()`, `dashboard/home.page.ts:416-692`), and an active-order guard alerts if attempting to go Offline while an order is in progress (`offlineAlert()`, `order_count == 1`, lines 340–365).
3. **End-to-end 4-digit OTP chain of custody:** Shop pickup verifies the driver's 4-digit `medicalauthcode`; customer details stay locked until all shops hand over; final delivery requires the customer's 4-digit `customer_pin` (`driver/orderdelivered`); and returns verify both customer OTP (`user/returnverifycustomer`) and shop `Pharmacy_pin` (`driver/returnshoporderdelivered`).
4. **Live foreground GPS tracking during active deliveries:** When the driver has `DriverAssigned` or `OutForDelivery` orders, `LocationTrackingService` publishes GPS coordinates (`driver/storelivelocation`) to keep customers and shops updated (`services/location-tracking.service.ts`). *(Note: foreground only while app is open/resumed; no background GPS plugin.)*
5. **Mandatory photo proof on returns:** Drivers cannot finalize a customer return without uploading 1–4 photos of the returned medicines (`driver/returnorderimages`, `pharmacyOrderView.ts:85, 2228-2323`), which pharmacies inspect before settling return costs.
6. **Cashless QR verified server-side:** Unpaid COD/pay-on-delivery orders use an official server-generated UPI QR (`driver/orderpaymentqr`) polled automatically (`driver/orderqrpaid`) before unlocking final `Delivered` confirmation.

---

## 8. Needs owner confirmation (and risks / leftovers noticed)

### 8.1 Needs owner confirmation

1. **How drivers are recruited, vetted & onboarded:** Because `DRV/` has no registration flow, document upload, or vehicle fields, confirm with the owner:
   - Where drivers apply / get onboarded (Admin portal, offline, or separate app?),
   - Which KYC documents are checked (Driving Licence, Aadhaar, PAN, Police Clearance, etc.), and
   - Which vehicle types are supported/required (2-wheeler, EV, etc.) and whether drivers bring their own vehicle.
2. **Driver payout & per-order earnings formula:** `DRV/` receives `driver_commision` and `delivery_cost` from the server with zero formula in client TypeScript. Confirm how driver pay works (fixed per order, distance-based, zone incentives, return pay) before publishing any earning claims.
3. **Official withdrawal fees, thresholds & timing:** Confirm live `employeeConfig.payout` fee slabs (vs `₹10`/`₹15`/`₹50` fallback), minimum withdrawal amount (`data > 6` check in code), `< ₹10,000` immediate cap, and whether standard NEFT takes `24 hours` or `3–4 working days`.
4. **Foreground-only GPS limitation:** `LocationTrackingService` explicitly documents that no background GPS plugin is installed (`services/location-tracking.service.ts:10`). Confirm whether background tracking is planned or if drivers keep the app open during active trips.
5. **Single-order cap (`order_count == 1`) & driver handover feature:** Confirm whether drivers are strictly capped at 1 active order at a time and how `driver/handoverorder` works operationally.
6. **Reschedule & chat features:** Confirm that `chatsList/` / `inbox-chat/` (unrouted) and Delivery Date/Time Reschedule (disabled in `pharmacyOrderView`) are intentionally inactive.

### 8.2 Risky or surprising findings in source

- **Dummy AIM company info hardcoded in source:** `pharmacyOrderView/pharmacyOrderView.ts:98-116` contains a dummy `companyInfo` object (address, phone, email, GSTIN), commented out in `.html:52-74`.
- **Hardcoded secrets & phone numbers:** `DRV/package.json` (`GOOGLE_API_KEY_FOR_ANDROID`), `DRV/src/index.html`, and `src/app/services/validation.service.ts` matched key/secret checks; `Login/signIn/login.page.ts`, `Login/login_pin/login_pin.page.ts`, and `Login/forgetPassword/forget-password.page.ts` matched 10-digit phone numbers (not copied here).
- **Copy-paste wallet & auth leftovers:** `myWallet/myWallet.html:360-463` retains Patient/Doctor wallet help copy (`Audio call`, `Video call`, `Home visit`, `Nurse appointment`, `minimum KYC`), `DRV/src/index.html` still has `<title>Ionic App</title>`, and unrouted `Login/home/auth.page.ts` has PetHub / pawprint leftovers.
