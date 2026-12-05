# 04 – Pharmacy Shop app: content audit

Read-only audit for the AIM marketing website. Source folder: `/Users/admin/Desktop/Pharmacy Shop App 06-10-26/pharmacyshop/` (shortened to `SHOP/` below). Unless a path starts with something else, paths are relative to `SHOP/src/app/`.

**Not opened (path only):**
- `SHOP/src/environments/environment.ts` and `SHOP/src/environments/environment.prod.ts`
- Any `.env*`, `capacitor.config*`, `google-services*`, or `GoogleService*` files (none found in root glob; none opened)

**Data and secrets seen by accident (not copied here):**
- `SHOP/package.json` (line 124) contains a `GOOGLE_API_KEY_FOR_ANDROID` value inside `cordova.plugins`. Key not repeated here.
- A grep for secret prefixes (`rzp_`, `AIza`, `sk_live`, `sk_test`, `BEGIN PRIVATE KEY`, webmail) matched `SHOP/src/index.html`, `src/app/services/validation.service.ts`, and an unrouted duplicate `src/app/Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.ts`. None of these secret values are repeated here (and `EditProfile/` was not opened).
- A 10-digit Indian phone-number regex matched `Login/signIn/login.page.ts`, `Login/login_pin/login_pin.page.ts`, and `Login/forgetPassword/forget-password.page.ts` (and `SHOP/src/assets/delete.svg`). Values are not copied here.

**How to read the evidence:** Every claim below cites the route or component file verified in code. `"Not confirmed"` marks logic owned by the backend (`employeeConfig`, `PharmacyConfig`, payout settlement) or absent from the active client UI.

**Names and branding seen in code:** `SHOP/src/index.html` still has `<title>Ionic App</title>` and unrouted `Login/home/auth.page.ts` + `onboarding-tour/` contain legacy PetHub / `"Health app"` references, whereas active screens use AIM branding (`AIMLOGO_shop.png` on `Login/login_pin/login_pin.page.html`) and issue AIM IDs (`INC100000001` placeholder in `add-employee/add-employee.page.html`).

---

## 1. Purpose and target user

**One sentence:** The Pharmacy Shop app lets retail pharmacy owners and owner-added shop staff in India onboard and verify their medical store, accept and bill incoming prescription medicine orders, hand off deliveries and returns to AIM drivers, and withdraw shop earnings to a bank account or UPI ID. (`Onboard-app/onboard-shop/onboard-shop.page.ts`, `dashboard/home.page.ts`, `pharmacyOrderView/pharmacyOrderView.ts`, `add-employee/add-employee.page.ts`, `Redeem/redeem.ts`)

**Target user:** An Indian pharmacy owner aged **22 to 100** at signup (`Onboard-app/onboard-shop/onboard-shop.page.ts:1224`) with a `+91` mobile number, Indian shop address, Shop Registration proof, and valid Pharmacy Licence, plus optional shop staff added by the owner (`add-employee/add-employee.page.ts`).

---

## 2. Who can join, onboarding journey, and required documents

### 2.1 Who can join

Based on `app-routing.module.ts`, `Onboard-app/onboard-shop/onboard-shop.page.ts`, `add-employee/add-employee.page.ts`, and `dashboard/home.page.html`:

| Role / Type | Can self-register in this app? | How it appears in code | What they can do |
|---|---|---|---|
| **Pharmacy Shop Owner (`Pharmacy`)** | **Yes** (only signup type on `/onboard-shop`) | `onboardType = 'Pharmacy'` (`Onboard-app/onboard-shop/onboard-shop.page.ts:41, 278, 1723`) | Complete store & licence onboarding, toggle store Online/Offline, manage employees (`/add-employee`), accept/prepare/bill orders (`/pharmacyOrderList`, `/pharmacyOrderView`), trigger standalone delivery requests (`/delivery-request`), track drivers (`/live-tracking`), handle returns, view wallet & withdraw payouts (`/myWallet`, `/Redeem`). |
| **Shop Employee (`user_type == 'employee'`)** | **No** (added only by an owner in `/add-employee`) | Owner searches existing AIM user by ID via `GET pharmacy/getemployee/:id`, sets 4-char password (`^\d{3}[!@#$%^&*]$`) and permissions (`admin`, `toggle`), and saves via `POST pharmacy/employeeaction` (`add-employee/add-employee.page.ts:154-225, 363-397`). | Process assigned/incoming orders. Access is permission-gated on `/home` and `/pharmacyOrderView`: `permissions?.toggle` is required to toggle Shop Online/Offline (`dashboard/home.page.html:18`); `permissions?.admin` is required to access Wallet, Employees, and Delivery Request (`dashboard/home.page.html:49, 294`); `dropdownpermission` controls employee order assignment (`pharmacyOrderView/pharmacyOrderView.ts:1364`). |
| **Others** | **No** | Unrouted `Onboard-app/onboard-shop` route params check `doctor`/`nurse` strings from shared template heritage (`onboard-shop.page.ts:261-265`), and legacy `Login/home/auth.page.ts` shows `"Am new"` / `"Have been here"` with PetHub copy. | Not active shop partner roles. |

### 2.2 Step-by-step onboarding journey

1. **Register shop owner account (`/onboard-shop`)** — `Onboard-app/onboard-shop/onboard-shop.page.ts` + `.html`
   - Supports manual form entry or `"Use Q&A Mode"` (`onboard-ai-assist.service.ts`).
   - Enter Shop Name, Salutation, Owner Name, DOB (must be **22–100 years**, `DATEDOB()`, line 1224 — **`sensitive`**), Gender, `+91` Mobile Number + 4-digit OTP (`doctor/sendOtp/`, `doctor/validOtp/`), and a 4-character password (`@`, `#`, or `$` rule via `helper.passwordvalid`).
   - Calls `POST partner/signup` -> `POST pharmacy/signin` -> routes to `/home` (or `/firestResetPassword` if password reset flagged).
2. **Track onboarding checklist (`/EditOwnerProfile`)** — `Registration/EditOwnerProfile/editOwnerInfo.component.ts` + `.html`
   - Displays weighted profile completion progress (`calculateProgress()`, lines 685–716 — **`sensitive`**: `personalCheckbox` `10%`, `shopInfoCheckbox` `10%`, `addressCheckbox` `10%`, `passwordCheckbox` `10%`, `educationcheckbox` `50%` [comment says 20%, code adds `0.50`], `workhoursCheckbox` `10%`) and lists missing sections (`Personal Information`, `Shop Information`, `Address`, `Password`, `Certificate`, `Working Hours`).
3. **Complete Owner Personal Information & Government ID (`/personalinfo`)** — `personalinfo/personalinfo.page.ts` + `.html`
   - Upload owner profile photo (`pharmacy/profileupload`), enter bio, email, OTP-verified mobile updates, owner name, and select + upload **Government Identity Card** (`Aadhar Card`, `Passport`, `Driving Licence`, `PAN Card`, or `Others`).
4. **Complete Shop Details & Registration Proof (`/shopinfo`)** — `shopinfo/shopinfo.page.ts` + `.html`
   - Upload shop photo, inspect read-only Shop Name, enter Shop Email and Shop Phone, enter **Shop Registration Number** (`shopregisterId`) and upload **Shop Registration Proof** (`shopregisterProof` via `/doctor/logofileupload`), and save via `pharmacy/profileupdate/:userId`.
5. **Pin Shop & Owner Addresses (`/addAddress`)** — `Registration/addAddress/addAddress.ts` + `.html`
   - Supports Manual and Q&A modes with India-restricted Google Maps pin (`country: 'IN'`). Enter Door no., Street, Landmark, Country, State, City/District, Zip Code, and flag as `Shop Address` (`shop`) or `Owner Address` (`owner`).
6. **Upload Education, Experience & Pharmacy Licence (`/certification`)** — `certification/certification.page.ts` + `.html`
   - Add Education entries (HSC, Diploma, UG, PG, Other + certificate), Work Experience entries (+ optional certificate), and **Pharmacy License Details** (supports Q&A mode): `Pharmacy License No.`, `License Expiry Date`, `Issuing Authority`, and `Pharmacy License Certificate` upload (`license_certificate`).
7. **Set Weekly Working Hours & Holidays (`/nurseSlotDetails`, `/holiday`)** — `Registration/nurseSlotDetails/nurseSlotDetails.ts` (active component starts line 1728; legacy commented lines 1–1727) & `Registration/Holiday/holiday.ts`
   - Configure daily opening/closing slot hours (`pharmacy/update`) and Government / Personal Holidays (`pharmacy/getpharmacyholidays`, `pharmacy/extraNonWorking`).
8. **Admin Verification Gate & Going Live (`/home`)** — `dashboard/home.page.ts:1263-1328` + `.html`
   - Toggling the Online switch calls `pharmacy/updatestatus`, which runs `adminVerifyPopUp()`:
     - Blocks going live with `"Profile incomplete"` if address, email, description, `shopregisterId`/`shopregisterProof`, `license_certificate`, education certificates, or at least one weekly slot is missing.
     - Shows `"Waiting for verification"` while `!userData.verified && userData.shopstatus != 'active'`.
     - Shows `"Waiting for Approval"` while `userData.verified && userData.shopstatus != 'active'`.
   - Once verified and `shopstatus == 'active'`, the shop can go Online and displays its 4-box `Verification code` (`userData.medicalauthcode`) for driver handover verification.

### 2.3 Required details & documents (names only)

| Category | Fields & Documents Collected (Names Only) | Proof in Code |
|---|---|---|
| **Owner Identity** | Salutation, Owner Name, DOB (22–100 yrs), Gender, `+91` Mobile Number (4-digit OTP), Owner Bio, Email, Profile Photo, **Government Identity Card** (`Aadhar Card` Front & Back, `Driving Licence` Front & Back, `Passport` single, `PAN Card` single, or `Others` + ID number + document photo) | `onboard-shop.page.ts`, `personalinfo.page.ts:202, 3413-3416`, `personalinfo.page.html:305-376` |
| **Shop Details** | Shop Name, Shop Photo, Shop Email, Shop Phone, **Shop Registration Number**, **Shop Registration Proof** photo | `shopinfo.page.ts:1534-1570`, `shopinfo.page.html:247-260` |
| **Address** | Map coordinates + Door No., Street, Landmark, Country, State, City/District, Zip Code (tagged as Shop Address / Owner Address) | `Registration/addAddress/addAddress.ts` |
| **Qualifications & Pharmacy Licence** | School/College Education (`HSC`, `Diploma`, `UG`, `PG`, `Other` + certificate), Work Experience (+ optional certificate), **Pharmacy License No.**, **License Expiry Date**, **Issuing Authority**, **Pharmacy License Certificate** photo | `certification.page.ts:67, 362-537, 5677-5703`, `certification.page.html:205-336` |
| **Schedule** | Weekly Shop Working Hours (`slot_mon`–`slot_sun`), Government & Personal Holidays | `dashboard/home.page.ts:1271`, `Registration/nurseSlotDetails/nurseSlotDetails.ts`, `Registration/Holiday/holiday.ts` |
| **Payout Setup (optional during onboarding, required for withdrawal)** | Bank Account (Account No. 9–16 digits + IFSC validated via `user/validateifsc`) and/or UPI ID | `Redeem/redeem.ts`, `Redeem/redeem.html` |
| **Tax / GST Registration** | **No separate GSTIN number or GST certificate upload field exists in `/shopinfo` or `/certification`.** (Only a billing note on orders says `Total Cost (Includes all applicable GST charges)`.) | `shopinfo.page.html`, `certification.page.html`, `pharmacyOrderView.html:2027-2028` |

---

## 3. What a shop can do

### 3.1 Order arrival, acceptance, preparation & billing (`/home`, `/pharmacyOrderList`, `/pharmacyOrderView`)

- **Real-time Order Arrival:** Incoming orders arrive via Socket.IO and FCM push notifications (`PharmacyOrder`, `app.component.ts`), appearing under `/home` Running Orders and `/pharmacyOrderList`. Orders in `Inprogress` / `Approved` show an SLA countdown timer configured from `PharmacyConfig` (`approvedtime`, `pendingstatetime`, `pendingstateextendtime`), and shops can request a time extension via `PUT pharmacy/updateextenedprocesstime` (`pharmacyOrderList/pharmacyOrderList.ts:271-305, 817-1008, 1318`). `/pharmacyOrderList` supports search, date filtering, and order status tabs.
- **Accept or Reject:** Shops accept (`PUT pharmacy/orderapproved`) or skip/decline (`PUT pharmacy/orderskip`) orders on `pharmacyOrderView/pharmacyOrderView.ts:2466-2647`. Admins/authorized staff can also assign an order to a specific employee (`POST pharmacy/employeeorderassign`, `pharmacyOrderView.ts:1496-1532`).
- **Prescription Inspection & Partial/Delay Preparation:** On `/pharmacyOrderView`, staff can zoom uploaded/selected Front & Back prescription images (`showPrescriptionImage`, `pharmacyOrderView.html:330-347, 767-788`), record medicine availability (`availabe_qty`), and send partial-availability or dispatch-window notifications (`With In 6 / 9 / 12 / 24 Hours`) to the customer via `PUT pharmacy/sendcustomernotification` and `PUT pharmacy/notifiycustomer` (`pharmacyOrderView.ts:2433, 2534, 3192`).
- **Bill Creation (`pharmacyOrderView.ts:2255-2376`, `.html:2027-2064`):**
  - Enter **`Total Cost`** labeled `"(Includes all applicable GST charges)"`.
  - Optionally enter **`Discount (%)`** (`0–100%`), which auto-computes **`Sub Total`** (`product_cost = total - total * discount / 100`). *(Note: separate client-side `gst` and `service_amount` fields at `pharmacyOrderView.ts:2263-2266` are commented out.)*
  - Upload a mandatory **`Bill Image`** (`pharmacy/uploadFileImages`).
  - Confirm via `POST pharmacy/shopOrderConfirm`, moving the order to `ReadyToPickup` (all medicines available) or `PartialCompleted` (split/partial order).

### 3.2 Delivery model & standalone delivery requests (`/pharmacyOrderView`, `/pharmacyDeliveryDocument`, `/delivery-request`, `/live-tracking`)

- **AIM Drivers Only (No Own-Delivery Option):** There is **no** shop self-delivery / own-fleet dispatch option in `pharmacyOrderView.ts` or `.html`. Once confirmed (`ReadyToPickup` or `PartialCompleted`), an AIM driver accepts the job.
- **Driver Handover Verification:** Shops view assigned driver & route details on `/pharmacyDeliveryDocument` (routed to `pharmacyOrderView.module`) and complete handover by entering the driver's Verification Code (`driver_pin`) to call `PUT pharmacy/shoporderdelivered` (`pharmacyOrderView.ts:2556-2561, 2725`). *(Code note: `pharmacyOrderView.ts:2255` generates a 6-digit `driver_pin`, whereas the shop handover UI `pharmacyOrderView.html:2981-2994` renders 4 pin boxes and enables submit when `driver_pin.length >= 4`.)*
- **Live Driver Tracking (`/live-tracking`):** Once `orderdriver_assigned` is true and status is `DriverAssigned` or `OutForDelivery`, the shop can open live GPS tracking on `/live-tracking` (`driver_livelocation`, `pharmacyOrderList.ts:1112`, `pharmacyOrderView.ts:127`).
- **Standalone Delivery Request (`/delivery-request`):** Shops with owner/admin permission (`permissions?.admin`) can create a standalone AIM driver delivery request for a customer by looking up the customer (`POST user/checkdeliveryuser`), entering total medicine count and total cost, uploading the bill image, and calling `POST pharmacy/deliveryrequest` (`delivery-request/delivery-request.page.ts:398-472`).

### 3.3 Returns (`/pharmacyOrderView`)

- When a customer initiates a return (`ReturnPending`), the shop can Accept or Decline via `PUT pharmacy/returnorderaction` (`pharmacyOrderView.ts:2864`).
- Once approved and a driver picks up from the customer, the shop shares its 4-digit `medicalauthcode` (`Shop Verification Code`, `pharmacyOrderView.html:489-504`) so the driver verifies return drop-off via OTP (`"Return amount is submitted after OTP, not before"`).
- After handover, the shop inspects driver-uploaded `Collected medicines photos`, enters `Return Product COST`, and submits `PUT pharmacy/returnorderamount` along with the backend-supplied `delivery_bearer` (`'Customer'` or `'Shop'`, `pharmacyOrderView.ts:2891-2935`).

### 3.4 Order statuses (exact values in code)

From `pharmacyOrderList/pharmacyOrderList.ts:193-220, 301-410` and `pharmacyOrderView/pharmacyOrderView.ts:127-196, 1001-1158`:

- **Order `status` values:** `Approved`, `Inprogress`, `Sent_To_Doctor`, `PartialCompleted`, `ShopTimeDecide`, `ReadyToPickup`, `DriverAssigned`, `OutForDelivery`, `Delivered`, `Completed`, `Accepted`, `ReturnPending`, `Return`, `Cancelled`, `Cancel`, `CustomerCancelled`, `Rejected`.
- **Tracking / Return status:** `tracking_status: 'Return Completed'`, `tracking_status: 'Driver Accepted Order'`.
- **Per-shop `pickup_status` values:** `ReadyToPickup`, `DriverHandovered`, `PharmacyHandovered`, `PickedUp`.
- **Active tabs shown on `/pharmacyOrderList`:** `Inprogress` (badge label `In Progress` / `Pending`), `ReadyToPickup`, `OutForDelivery`, `Delivered`, `Return`, `Cancelled` (`Approved` and `ShopTimeDecide` tabs are commented out in `pharmacyOrderList.html:267-358`, while still handled in TypeScript status label maps).

### 3.5 Employees, wallet, notifications & support

- **Employees (`/add-employee`):** Owner searches AIM ID -> sets 4-char password -> toggles `Admin` (`admin`) and `Shop On/Off` (`toggle`) -> creates/updates/deactivates via `pharmacy/employeeaction` (`add-employee/add-employee.page.ts`).
- **Wallet & Payouts (`/myWallet`, `/Redeem`):** View ledger (`unpaidorgamount` vs `Payout` rows filtered in `myWallet.ts:312-316`), save/deactivate Bank or UPI Razorpay Fund Accounts (`user/fundcreate`, `user/validateifsc`, `user/funddeactivate`), and withdraw via `user/payout`.
- **Notifications & Support (`/Notifications`, `/Ticket`, `/createTicket`, `/ViewTicket`):** View/clear push notifications (`Notifications/`) and create/track support tickets (`Support/`). *(Note: `chatsList/` and `inbox-chat/` folders exist on disk but are **not routed** in `app-routing.module.ts`.)*
- **Profile & Password Management (`/profile-view`, `/updatepassword`, `/reset-password`, `/firestResetPassword`, `/forget-password`):** View shop profile, change 4-char password, or recover via OTP.

---

## 4. Earnings and payout logic

> **Logic only:** Commission rates, platform fee splits, and dynamic withdrawal fee slabs are owned by backend configuration (`employeeConfig`, server order settlement) and are not hardcoded in active client TypeScript. Exact thresholds and fallback charges found in source are marked **`sensitive`**.

- **Order Earnings:** Confirmed and delivered orders credit the shop's withdrawable balance (`userData.unpaidorgamount` in `myWallet/myWallet.ts:401`). On `/pharmacyOrderView`, the shop enters `Total Cost` (inclusive of applicable GST), applies an optional `Discount (%)` (`0–100%`), and computes `Sub Total` (`product_cost`). **No hardcoded platform commission percentage is active in client TypeScript** (note: `pharmacyOrderList.html:110-114` contains commented-out legacy display copy referencing `gst` and `Tax (Service Tax 10%)` — **`sensitive`**, inactive in UI).
- **Return Delivery Cost Bearer:** On returns, the server determines `delivery_bearer` (`'Customer'` or `'Shop'`); if `'Shop'`, the shop bears the return delivery fee when `pharmacy/returnorderamount` settles (`pharmacyOrderView.ts:50, 1246, 2898-2925`).
- **Payout Methods (`Redeem/redeem.ts:760-1005`, `Redeem/redeem.html:90-185, 735-752`):** Saved via Razorpay Fund Accounts (`user/fundcreate`, `user/funddeactivate`, `user/validateifsc`) and withdrawn via `user/payout`:
  - **Immediate Transfer (`IMPS` / `UPI`):**
    - **Cap — `sensitive`:** Available **only for amounts strictly less than `₹10,000`** (`withdrawalAmount >= 10000` blocks Immediate transfer and auto-switches to Bank `NEFT`; `redeem.ts:479, 762, 857, 955-982`, `redeem.html:752`).
    - **Fee logic — `sensitive`:** Checks `amount > 6` (`redeem.ts:963`), then reads range slabs from server `employeeConfig.payout` (`redeem.ts:933-942`), or uses hardcoded fallback brackets (`redeem.ts:944-951` — **`sensitive`**):
      - `< ₹500` -> **`₹10`**
      - `₹500–₹1,000` -> **`₹15`**
      - `<= ₹10,000` -> **`₹50`**
      - Charge is deducted from payout (`Actual Amount - Service Charge`).
  - **Standard Transfer (`Within 3-4 Working Days` / `NEFT`, Bank Account only):**
    - Mandatory when balance is **`>= ₹10,000`** (`redeem.ts:955-962`); UPI is hidden/excluded (`mainAccountType = 'bank'`).
    - **Fee — `sensitive`:** **`₹0`** extra charge (`paymentCharges = 0`, `redeem.ts:970, 1000`).
    - *(Code/copy mismatch: UI shows `"Within 3-4 Working Days"` at `redeem.html:109, 735`, while `redeem.ts:873` submits `transactionOption: 'within24hours'` and `myWallet.ts:119` still displays `"will be processed within 24hrs"`.)*

---

## 5. Recommended screens for website screenshots (7 screens)

| # | Screen Name | Route (`app-routing.module.ts`) | Component File(s) (`SHOP/src/app/...`) | Needs Demo Account? | Why show on website |
|---|---|---|---|---|---|
| 1 | **Shop Owner Signup (Manual + Q&A)** | `/onboard-shop` | `Onboard-app/onboard-shop/onboard-shop.page.ts` + `.html` | **No** (public signup screen) | Shows fast shop registration with `+91` OTP verification and optional Q&A guided mode. |
| 2 | **Shop Verification & Licence Checklist** | `/EditOwnerProfile` *(or `/certification`)* | `Registration/EditOwnerProfile/editOwnerInfo.component.ts` + `.html` *(and `certification/certification.page.ts` + `.html`)* | **Yes** (shop account with onboarding in progress or completed) | Proves structured compliance: Government ID, Shop Registration proof, Pharmacy Licence No./Expiry/Certificate, and Store Hours. |
| 3 | **Live Shop Dashboard** | `/home` | `dashboard/home.page.ts` + `.html` | **Yes** (verified & `active` Shop Owner account) | Shows Online/Offline store toggle, running order alerts, quick links (Orders, Wallet, Employees, Delivery Request), and Shop Verification Code. |
| 4 | **Order Queue & SLA Countdown List** | `/pharmacyOrderList` | `pharmacyOrderList/pharmacyOrderList.ts` + `.html` | **Yes** (verified shop with sample `Inprogress` / `ReadyToPickup` / `Delivered` orders) | Demonstrates live order tabs, SLA progress timers, +10 min extension control, search, and status badges. |
| 5 | **Order Review, Prescription Zoom & Bill Builder** | `/pharmacyOrderView` | `pharmacyOrderView/pharmacyOrderView.ts` + `.html` | **Yes** (verified shop with an active prescription order) | Highlights front/back prescription preview, medicine availability toggles, customer notification presets, discount/subtotal calculation, and bill upload. |
| 6 | **Staff Management & Standalone Delivery Request** | `/add-employee` *(and `/delivery-request`)* | `add-employee/add-employee.page.ts` + `.html` *(and `delivery-request/delivery-request.page.ts` + `.html`)* | **Yes** (Owner or Admin-permitted account) | Shows how a pharmacy delegates order handling with granular permissions (`Admin`, `Shop On/Off`) and dispatches AIM drivers for walk-in/phone bills. |
| 7 | **Shop Wallet & Instant/Bank Payouts** | `/myWallet` *(and `/Redeem`)* | `myWallet/myWallet.ts` + `.html` *(and `Redeem/redeem.ts` + `.html`)* | **Yes** (Owner account with sample earnings & linked Bank/UPI) | Demonstrates transparent order settlements, payout history, and flexible `IMPS`/`UPI` vs zero-fee `NEFT` bank withdrawals. |

---

## 6. Benefits for shops supported by code

| Benefit | Proof in code |
|---|---|
| **No need to maintain your own delivery fleet** | Orders confirmed in `/pharmacyOrderView` (`ReadyToPickup` / `PartialCompleted`) and standalone bills submitted in `/delivery-request` (`pharmacy/deliveryrequest`) automatically dispatch AIM drivers, with OTP handover (`pharmacy/shoporderdelivered`) and live driver map tracking (`/live-tracking`). |
| **Handle partial stock & custom prep times cleanly** | Shops can mark item availability (`availabe_qty`), alert patients of partial availability or `With In 6 / 9 / 12 / 24 Hours` delays (`pharmacy/sendcustomernotification`, `pharmacy/notifiycustomer`), extend pending prep SLAs (`pharmacy/updateextenedprocesstime`), and process partial orders (`PartialCompleted`). |
| **Simple digital billing with discounts & bill upload** | Built-in bill builder calculates `Sub Total` from `Total Cost` and `Discount (%)` (`0–100%`) and attaches a photo of the store bill (`pharmacy/shopOrderConfirm`). |
| **Guided onboarding with Q&A mode** | Both shop signup (`/onboard-shop`) and Pharmacy Licence entry (`/certification`) include a `"Use Q&A Mode"` step-by-step assistant (`onboard-ai-assist.service.ts`), alongside pincode/map assistance in `/addAddress`. |
| **Delegate safely to store staff with role permissions** | Owners add staff by AIM ID (`/add-employee`), assign individual orders (`pharmacy/employeeorderassign`), and restrict sensitive controls like Store On/Off (`permissions?.toggle`), Wallet, Staff, and Delivery Request (`permissions?.admin`). |
| **Clear OTP-verified returns** | Shops choose whether to accept/decline a return (`pharmacy/returnorderaction`), verify driver drop-off using the shop's 4-digit `medicalauthcode`, inspect driver photos of collected medicines, and submit returned product cost (`pharmacy/returnorderamount`). |
| **Transparent ledger & flexible withdrawals** | Dedicated Wallet (`/myWallet`) and Payout (`/Redeem`) screens separate earnings from payout history and offer Immediate `IMPS`/`UPI` (`< ₹10,000`) or zero-fee Bank `NEFT` (`Within 3-4 Working Days`). |

---

## 7. Trust and safety points safe to claim publicly

1. **Multi-layer store & licence verification before going live:** Every pharmacy must submit owner Government ID (Aadhaar, Driving Licence, Passport, PAN, or Others), Shop Registration Number and Proof, Pharmacy Licence Number, Issuing Authority, Expiry Date, and Licence Certificate (`personalinfo.page.ts`, `shopinfo.page.ts`, `certification.page.ts`).
2. **Hard admin approval gate on shop availability:** The Shop Online switch cannot remain active until all required profile sections are complete AND `userData.verified === true` and `userData.shopstatus === 'active'` (`dashboard/home.page.ts:1263-1328`).
3. **Dual-party OTP verification on pickups & returns:** Forward driver pickups require the shop to enter the driver's Verification Code (`pharmacy/shoporderdelivered`), while customer return handoffs back to the store require the driver to verify the shop's 4-digit `medicalauthcode` before return amounts are finalized (`pharmacyOrderView.html:489-504`).
4. **Role-based employee access control:** Store staff cannot self-register; owners explicitly grant or revoke `Admin` and `Shop On/Off` permissions and can deactivate staff accounts via `pharmacy/employeeaction` (`add-employee.page.ts`, `dashboard/home.page.html:18, 49, 294`).
5. **High-resolution prescription inspection before billing:** Shops can zoom into uploaded or patient-selected Front and Back prescription pages and confirm item availability before generating a bill (`pharmacyOrderView.html:330-347, 767-788`).
6. **Return photo evidence:** Shops view driver-uploaded photos of returned medicines on `/pharmacyOrderView` before confirming the returned medicine cost.

---

## 8. Needs owner confirmation (and risks / leftovers noticed)

### 8.1 Needs owner confirmation

1. **GST registration collection:** Neither `/shopinfo` nor `/certification` collects a GSTIN number or GST certificate upload, while `/pharmacyOrderView` notes `Total Cost (Includes all applicable GST charges)`. Confirm whether GSTIN is collected offline/by Admin during KYC or if it is optional/unrequired for onboarding.
2. **Shop commission / platform fee & settlement split:** Active client code has no hardcoded platform commission percentage (only commented-out GST/10% Service Tax UI in `pharmacyOrderList.html:110-114`). Confirm the real fee/commission model with the owner before writing financial copy.
3. **Official withdrawal timing & charge slabs:** `Redeem/redeem.html` displays `"Within 3-4 Working Days"`, while `redeem.ts:873` posts `transactionOption: 'within24hours'` and `myWallet.ts:119` says `"processed within 24hrs"`. Confirm actual bank/IMPS/UPI SLAs, whether `< ₹10,000` immediate cap and `₹10` / `₹15` / `₹50` fallback charges apply in production (vs dynamic `employeeConfig.payout`), and what minimum withdrawal balance applies (code only checks `> 6` before fee calculation).
4. **4-digit vs 6-digit `driver_pin` handover check:** `pharmacyOrderView.ts:2255` generates a 6-digit `driver_pin` on order confirm, while the handover UI (`pharmacyOrderView.html:2981-2994`) only provides 4 input boxes and checks `length >= 4`. Confirm actual driver PIN length enforced by the backend.
5. **Progress bar weight bug in `/EditOwnerProfile`:** `editOwnerInfo.component.ts:696-705` adds `0.50` (50%) for `educationcheckbox` while code comments say `20%` and `shopinfo` / `workhours` say `20%` while adding `10%`. Confirm if `calculateProgress()` is scheduled for cleanup.
6. **In-app chat status:** `chatsList/` and `inbox-chat/` folders exist on disk but have no routes in `app-routing.module.ts`. Confirm whether shop-driver or shop-customer chat is intentionally disabled.
7. **Shop-side PDF prescription rendering:** Patient app supports uploading PDF prescriptions, but `pharmacyOrderView.html:335-344, 769-784` renders `front_image` / `select_front_image` inside `<img>` tags without PDF handling. Confirm whether PDFs are converted on backend or unsupported in shop view.

### 8.2 Risky or surprising findings in source

- **Secret & phone-number leftovers:** `SHOP/package.json` (`GOOGLE_API_KEY_FOR_ANDROID`), `SHOP/src/index.html`, `src/app/services/validation.service.ts`, and unrouted `src/app/Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.ts` matched key/secret checks; `Login/signIn/login.page.ts`, `Login/login_pin/login_pin.page.ts`, and `Login/forgetPassword/forget-password.page.ts` matched hardcoded 10-digit phone numbers (not copied here).
- **Duplicate unrouted folders & legacy copy:** `src/app/Registration/EditProfile/` duplicates routed `src/app/Registration/EditOwnerProfile/`; `Registration/nurseSlotDetails/nurseSlotDetails.ts` carries ~1,727 commented-out legacy lines; `SHOP/src/index.html` retains `<title>Ionic App</title>`; unrouted `Login/home/auth.page.ts` and `onboarding-tour/` carry PetHub / generic `"Health app"` copy.
