# 00 – Workspace map

Scope: Step 1 (A) of the content audit. Everything below was read from source files only (package.json, capacitor/config files, routing modules, templates). No `.env` files, keys, secrets or data files were opened. Paths are relative to `/Users/admin/Desktop/`.

## Projects

| Project folder | What it is | Tech stack (framework, language) | Main entry points | App/product name shown to users | Confidence |
|---|---|---|---|---|---|
| `aim-website` | This marketing website (the only project being modified) | Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion | `app/` (`page.tsx`, `services/`, `apps/`, `pharmacy/`, `emergency/`, `about/`, `contact/`) | "AIM" (per project brief) | High |
| `Patient App 23-07-25/customer_ capacitor_dev_branch/humanconsultationappcustomer` | **Patient** (customer) app. Also contains Emergency / ambulance-agency and receptionist screens. | Ionic 7 + Angular 17 + Capacitor 8, TypeScript (npm package name `Patient`) | `src/app/app-routing.module.ts`. Screens in `src/app/*`: `Login`, `Registration`, `dashboard`, `my-appointments`, `homeVisit`, `videoConsultant`, `audiocall`, `nurseAppointment`, `physio-booking`, `physio-doctors-list`, `emergency*`, `pharmacy`, `myWallet`, `ai-assistant`, `live-tracking`, `Support` | Config says **"Healthcare"** (`capacitor.config.ts` `appName`, Android `app_name`, bundle id `com.kervetech.healthcare`). Login screens show the AIM logo. In-app text uses "AIM Healthcare" and "AIM ID". Store listing name: Not confirmed | High |
| `Doctor App 23-07-25/doctor_capacitor_dev_branch/humanconsultationappdoctor` | **Doctor / Partner** app (doctors, nurses, physios, clinics, receptionists, per its routes) | Ionic 7 + Angular 17 + Capacitor 8, TypeScript (npm package name `Partner`) | `src/app/app-routing.module.ts`. Screens in `src/app/*`: `Login`, `Onboard-app` (`onboard-doctor`), `doctorDashboard`, `partnerDashboard`, `Doctor`, `Nurse`, `homeVisit`, `videoConsultant`, `audiocall`, `nurseAppointment`, `clinic-record`, `profile-view`, `myWallet`, `pharmacy` | Config says **"Healthcare Partner"** (bundle id `com.kervetech.healthcarepartner`). Store listing name: Not confirmed | High |
| `Pharmacy Shop App 06-10-26/pharmacyshop` | **Pharmacy Shop** app (shopkeeper receives and fulfils medicine orders) | Ionic 7 + Angular 17 + Capacitor 8, TypeScript (npm package name `pharmacyShop`) | `src/app/app-routing.module.ts`. Screens in `src/app/*`: `Login`, `Onboard-app` (`onboard-shop`), `home`, `dashboard`, `pharmacyOrderList`, `pharmacyOrderView`, `delivery-request`, `shopinfo`, `add-employee`, `live-tracking`, `myWallet` | Config says **"Shopkeeper"** (bundle id `com.kervetech.shopkeeper`). Store listing name: Not confirmed | High |
| `Pharmacy Driver App 08-12-25/driver` | **Driver** (delivery) app. Looks like a trimmed copy of the Shop app. | Ionic 7 + Angular 17 + Capacitor 8, TypeScript (npm package name `driver`) | `src/app/app-routing.module.ts`. Screens in `src/app/*`: `Login`, `home`, `dashboard`, `flash-screen`, `pharmacyOrderList`, `pharmacyOrderView`, `myWallet`, `Notifications`, `Support` | Config says **"Driver"** (bundle id `com.kervetech.driver`). Error-monitoring code uses `aim-driver-android`. Store listing name: Not confirmed | High |
| `GitHub Healthcare Admin 20-08-25/healthcare-admin` | **AIM Admin** (back-office portal for AIM staff) | Angular 13 (Angular CLI web app, Tailwind config present), TypeScript 4.6 (npm package name `admin`) | `src/app/app-routing.module.ts`. Routes: `login`, `dashboard`, `partner-dashboard`, `appointment`, `order`, `tickets`, `doctor`, `nurse`, `physiotherapist`, `shop`, `patient`, `pharmacist`, `driver`, `franchiser`, `*-withdraw`, `transaction-management/payout`, `emergency-dashboard`, `private-ambulance*`, `admin-user-*`, `plan`, `setup`, `alert-center`, `system-monitoring`. Page components in `src/app/pages/*` | **"All India Medic Portal"** (page title and login screen). Logo alt text: "AIM Logo" / "AIM Healthcare Logo" | High |
| `Franchise Bidding Platform/franchise-bidding-platform` | **Bidding platform** (franchise partners register, bid on zones, pay, manage wallet). Frontend for the franchise area and the Bidding admin area. | Angular 21, TypeScript 5.9 (Angular CLI web app, Vercel config present) | `src/app/app-routing.module.ts` (`/franchise` and `/admin` lazy modules, default redirect `/franchise/login`). Franchise screens: `src/app/features/franchise/*` (`auth`, `registration-form`, `select-zone`, `zone-cart`, `place-bid`, `my-zones`, `orders`, `pricing`, `contract`, `product-demo`, `support`, `dashboard`). Layout: `src/app/layout/franchise-side-layout` | Browser tab title is the placeholder "FranchiseBiddingPlatform". In-app text: "AIM Franchise Bidding", "Apply to become an AIM Franchise Partner", "AIM ID". | High |
| `Franchise Bidding Platform/franchise-bidding-platform` (same project, admin area) | **Bidding admin** (AIM staff manage auctions, users and settings for bidding). It is not a separate folder: it is the `/admin` module of the Bidding frontend. | Same as above | `src/app/features/admin/*` (`auth`, `dashboard`, `auctions` [`zone-setup`, `zone-listing`, `live-auctions`, `auction-config`, `auction-history`, `auction-payments`], `users`, `reports`, `settings`). Layout: `src/app/layout/admin-layout` | Sidebar shows "Admin / Franchise Bidding" with a "FB" mark. Default admin name in code: "AIM Admin" | High (that it is a module, not its own project) |
| `Franchise Bidding Platform/backend` | **Bidding backend API** (not one of the 7 expected apps, but part of the Bidding platform) | Node.js, Express 5, Mongoose 9 (MongoDB), JavaScript. Also has Kafka, socket, Razorpay and Docker files | `server.js` | Not applicable (no UI) | High |

## Projects expected but not found

Expected: 8 in total (aim-website + 7 others).

Found as separate folders: aim-website + Patient + Doctor + Pharmacy Shop + Driver + AIM Admin + Bidding platform = **7 folders**.

- **Bidding admin: no separate folder.** It exists as the `/admin` module inside `Franchise Bidding Platform/franchise-bidding-platform`. If you expected a standalone Bidding admin project, it is Not found.
- Nothing else is missing from the list you gave. The workspace has no separate "Emergency" or "Receptionist" app. Those features live inside the Patient app (`src/app/emergency*`, `src/app/Receptionist`, `src/app/receptionistDashboard`) and the Doctor app.
- Other folders exist on the Desktop but are not in this workspace and were not examined: `Healthcare Onboarding`, `healthcare_onboard`, `FBP Backup`, `doctor side pending files to push`, `ecomm_customer_priya`, and others.

## Bidding platform backend / API base route files

File paths only, under `Franchise Bidding Platform/backend/`:

- `server.js` – mounts all routers
  - `/api/users` -> `routes/userRoutes.js`
  - `/api/auth` -> `routes/authRoutes.js`
  - `/api/admin/auth` -> `routes/adminAuthRoutes.js`
  - `/api/admin` -> `routes/adminUserRoutes.js`, `routes/auctionGlobalSettingsRoutes.js`, `routes/adminAuctionLaunchRoutes.js`, `routes/adminBiddingZoneStatusRoutes.js`, `routes/adminLiveAuctionsRoutes.js`, `routes/adminDashboardRoutes.js`
  - `/api/payment` -> `routes/paymentRoutes.js`
  - `/api/wallet` -> `routes/walletRoutes.js`
  - `/api/bidding` -> `routes/biddingRoutes.js`
  - `/email-assets` -> static folder `public/email-assets/`
- Other backend folders that may hold API logic: `controllers/`, `services/`, `models/`, `middleware/`, `socket/`, `kafka/`, `jobs/`, `config/` (`db.js`, `razorpay.js`)
- Frontend API configuration (paths only): `Franchise Bidding Platform/franchise-bidding-platform/src/environments/`
- Backend docs worth reading in the feature audit: `Franchise Bidding Platform/docs/` (for example `AIM_EXTERNAL_APIS.md`, `Bidding_System_API_Integration.md`, `PRODUCT_DEMO_CONTENT.md`, `ELIGIBILITY_CONTENT.md`, `INVESTMENT_AND_EARNINGS_CONTENT.md`, `Zone-Auction-Policies.md`)

## Notes and risks found while mapping

- `capacitor.config.ts` in the Patient, Doctor, Pharmacy Shop and Driver apps contains hard-coded Google Maps API keys in plain text. They are not repeated here. Consider moving them out of source control and restricting them in Google Cloud.
- `Franchise Bidding Platform/` contains MongoDB export files (`biddingplatform.*.json`) that look like real database data. They were not opened.
- `.env` files exist in `Franchise Bidding Platform/backend/` and `Franchise Bidding Platform/franchise-bidding-platform/`. They were not opened.
- The Patient/Doctor/Shop/Driver apps all still have `<title>Ionic App</title>` in `src/index.html` (default).
- Brand naming is inconsistent across projects: "Healthcare", "Healthcare Partner", "Shopkeeper", "Driver", "All India Medic Portal", "FranchiseBiddingPlatform", "AIM". Treat "AIM" as the product name only after you confirm it.
- The Patient and Doctor apps have different names inside the code (`Patient`, `Partner`) than on the device.
