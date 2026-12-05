# 03 – Doctor / Partner app: content audit

Read-only audit for the AIM marketing website. Source folder: `/Users/admin/Desktop/Doctor App 23-07-25/doctor_capacitor_dev_branch/humanconsultationappdoctor/` (shortened to `DOC/` below). Unless a path starts with something else, paths are relative to `DOC/src/app/`.

**Not opened (path only):**
- `DOC/capacitor.config.ts`
- `DOC/google-services.json`
- `DOC/src/environments/environment.ts` and `DOC/src/environments/environment.prod.ts`
- Any `.env` file (none opened)
- `DOC/QA_ORDER_SIMULATION/`, `DOC/QA_REPORTS/`, and `DOC/patient side reference code/` (reference/QA folders at project root, not opened)

**Data and secrets seen by accident (not copied here):**
- `DOC/src/index.html` (line 32) contains a plain-text Google Maps JavaScript API key in the `<script>` tag. Key not repeated here.
- `DOC/package.json` (line 206) contains a `GOOGLE_API_KEY_FOR_ANDROID` value inside `cordova.plugins`. Key not repeated here.
- A grep for Razorpay / Google key prefixes matched `src/app/services/validation.service.ts` (line 33, Razorpay test key) plus 8 customer-side/pharmacy files inside `DOC/src/app/` (`pharmacy/orderViewDetails/orderViewDetails.ts`, `Notifications/Notifications.page.ts`, `nurseAppointment/nurseSchedulePayment/nurseSchedulePayment.ts`, `nurseAppointment/nurseInstantAppointment/nurseInstantAppointment.ts`, `nurseAppointment/booknursingAppointment/booknursingAppointment.ts`, `videoConsultant/bookVideoConsultant/bookVideoConsultant.ts`, `telephoneCall/bookAudioConsultant/bookAudioConsultant.ts`, `homeVisit/homevisitAppointment/homevisitAppointment.ts`) and additional Google Maps key references across `src/`. Exact keys are not copied here.
- No hard-coded doctor/patient phone numbers or email addresses were found in `DOC/src/app/` during targeted searches.

**How to read the evidence:** Every claim below points to the route or component file verified in code. `"Not confirmed"` marks anything governed by server configuration (`employeeConfig`, `NurseConfigTimer`, backend policies), commented-out UI, or separate apps not covered in this audit.

**Names and branding seen in code:** `DOC/src/index.html` still has `<title>Ionic App</title>`. `Login/home/auth.page.html` shows legacy `"Am new"` / `"Have been here"` buttons alongside pawprint SVGs (`assets/bg/pawprint-1.svg`), and `onboarding-tour/onboarding-tour.page.html` shows `"Health app — Your Complete Healthcare in Your Hand"`. Inside the active partner flows, partners receive an `AIM` ID (for example `AIM...` / placeholder `INC100000001` in `Registration/EditProfile/addReceptionist/addReceptionist.html`), while `splash/` and `onboarding-tour/` carry unbranded/legacy assets.

---

## 1. Purpose and target user

**One sentence:** The Doctor/Partner app lets verified healthcare professionals in India—doctors, nurses, and physiotherapists—onboard their credentials, manage availability, clinics, and fees, handle online and in-person patient consultations with prescriptions and records, and withdraw earnings to their bank account or UPI ID from one mobile app. (`Onboard-app/onboard-doctor/onboard-doctor.page.ts`, `dashboard/home.page.ts`, `Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.html`, `myWallet/myWallet.ts`, `Redeem/redeem.ts`)

**Target user:** An adult practitioner in India aged **22 to 100** at signup (`onboard-doctor.page.ts`: `age < 22 || age > 100` validation) with an Indian mobile number (`+91` default) and Indian 6-digit pincode, holding valid medical, nursing, or physiotherapy qualifications and council registration (`Registration/EditProfile/certification/certification.page.ts`).

---

## 2. Who can join as a partner

Based on `app-routing.module.ts`, `Onboard-app/onboard-doctor/onboard-doctor.page.html`, `Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.html`, and `dashboard/home.page.ts`:

| Role / Type | Can register in this app? | How it appears in routes & screens | What they can do |
|---|---|---|---|
| **Doctor** | **Yes** (selectable on `/onboard-doctor`) | `onboardType === 'Doctor'` across `onboard-doctor.page.html`, `editOwnerInfo.component.html`, `dashboard/home.page.ts` | Offer **Audio**, **Video**, **Home Visit**, and **Personal / Clinic** consultations; manage clinics & schedules; link/manage receptionists; write/speak/upload prescriptions; view & search clinic medical records; manage earnings & payouts. (Emergency code also exists in `Doctor/emergency-appointment-*`, though UI toggles are currently commented out on `dashboard/home.page.html`.) |
| **Nurse** | **Yes** (selectable on `/onboard-doctor`) | `onboardType === 'Nurse'` across `onboard-doctor.page.html`, `editOwnerInfo.component.html`, `dashboard/home.page.ts` | Select nursing procedures/services (`/nurse-services`), configure service radius & working area (`/nurseSetting`), bulk-accept or accept individual home nursing requests (`/home`, `/nurseAppointmentListView`, `/nurseInstantAppointmentView`, `/nurse-appointment-details`), verify patient arrival OTP, record diagnosis (`/nurse-diagnosis`), add incidental charges, and withdraw earnings. |
| **Physiotherapist** | **Yes** (selectable on `/onboard-doctor`) | `onboardType === 'Physiotherapist'` across `onboard-doctor.page.html`, `editOwnerInfo.component.html`, `dashboard/home.page.ts` | Set consultation fee, duration (`30`/`45`/`50` min), radius & working area (`/physioSetting`), set attendance calendar/hours (`/nurseSlotDetails`) & holidays (`/holiday`), accept/reject physiotherapy requests (`/physiotherapistAppointmentListView`, `/physiotherapistInstantAppointmentView`), verify patient arrival OTP, record diagnosis (`/physio-diagnosis`), add incidental charges, and withdraw earnings. |
| **Clinic / Hospital** | **No standalone signup** (managed inside a Doctor/Hospital account) | Managed via `/clinic-list`, `/select-clinic-hospital`, `/clinic-information`, `/view-clinic-details`, plus legacy `/addClinicHospital` and `/hospitalInformation`. Note: runtime code also checks `onboardType === 'Hospital'` (`dashboard/home.page.ts`, `editOwnerInfo.component.html`, `clinic-record/clinic-record.page.ts`) and treats it identically to `Doctor`, though `Hospital` is **not** selectable on `/onboard-doctor`. | As an entity inside a Doctor/Hospital account: holds clinic address, images, lead-time rules, working days/hours, slot duration (`20`/`40`/`60` min), and clinic token queues (`/doctorappointmentList`, `/personalAptRequestListView`). Whether admin creates `Hospital` accounts separately is **Not confirmed**. |
| **Receptionist** | **No** (no signup or receptionist dashboard in this app) | Doctors add, approve, view, and deactivate receptionists inside `/addReceptionist` (`Registration/EditProfile/addReceptionist/addReceptionist.ts` + `.html`) by entering the receptionist's AIM ID (placeholder `INC100000001`). Note: `Receptionist/` and `receptionistDashboard/` live in the Patient app codebase, not here. | Receptionists do not sign in to this app. Inside a Doctor's `/addReceptionist` screen, they appear under `Active`, `Requested`, and `Old` tabs and can be requested (`doctor/approvereceptionist`), approved, or removed/deactivated (`doctor/addreceptionist`). |
| **Others (Legacy / Non-live / Customer-side)** | **No** | 1. `HomeNurse`: checked in `editOwnerInfo.component.html` and `dashboard/home.page.ts` identically to `Nurse`, but its `<ion-select-option>` is commented out in `onboard-doctor.page.html`.<br>2. Unrouted legacy file `Onboard/onBoard.ts` + `.html` still has old PetHub roles (`Hospital`, `PetTrainer`, `PetWalker`, `PetGroomer`).<br>3. Patient & Pharmacy customer routes (`Patient/`, `pharmacy/`, `telephoneCall/`, `videoConsultant/`, `homeVisit/`, `nurseAppointment/`) are bundled in `app-routing.module.ts` so logged-in partners can book care or order medicines as customers, not as pharmacy/ambulance providers. | None as active partner roles on `/onboard-doctor`. Confirm with owner if `HomeNurse` or `Hospital` are still provisioned via admin. |

---

## 3. Onboarding journey and required documents

### 3.1 Step-by-step onboarding journey

1. **Register partner account (`/onboard-doctor`)** — `Onboard-app/onboard-doctor/onboard-doctor.page.ts` + `.html`
   - Select **Onboard Type** (`Doctor`, `Nurse`, or `Physiotherapist`).
   - Enter mobile number (`+91` default) and verify via 4-digit OTP (`doctor/sendOtp/`, `doctor/validOtp/`).
   - Enter salutation, name (3–22 characters), date of birth (must be 22–100 years old), gender, 6-digit pincode (auto-populates city, state, country via `api.postalpincode.in`), 4-character password (requiring `@`, `#`, or `$`), and optional security question, then submit (`partner/signup`).
2. **Sign in, bind device & change initial password if flagged (`/sign-in`, `/firestResetPassword`)** — `Login/sign-in/sign-in.page.ts` + `.html`
   - Sign in with mobile number + 4-character password (`user/signin`). App collects device info (`model`, `platform`, `imei`/UUID, `osVersion`) and requires a push notification (FCM) token.
   - If already signed in on another device, `"Concurrent login detected"` prompts a 2FA OTP flow (`/forget-password?source=2FA Authentication`) before signing out other sessions.
   - If `isPasswordUpdated` is false, redirects to `/firestResetPassword` before entering the app.
3. **Track completion in the Partner Profile hub (`/EditOwnerProfile`)** — `Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.ts` + `.html`
   - Displays the partner's AIM ID, overall profile completion percentage, an alert banner listing incomplete required sections, and role-specific checklist rows with completion status icons.
4. **Complete Personal Information & ID proof (`/personal-information`)** — `Registration/EditProfile/personal-information/personal-information.page.ts` + `.html`
   - Upload profile photo, add bio (`About Yourself`, includes a `"Generate"` helper button), select languages (required for Doctor and Nurse; omitted/not required for Physiotherapist), verify/update email & mobile, upload government ID proof, and (for Doctor/Hospital) upload a prescription letterhead/sample image.
5. **Pin and tag working addresses (`/addAddress`, `/select-address-map`)** — `Registration/EditProfile/addAddress/addAddress.ts` + `.html`, `select-address-map/select-address-map.page.ts`
   - Pin present/permanent/working locations on Google Maps and tag addresses to specific service modes (`isAudio`, `isVideo`, `isHomevisit`, `isNurse`, `isPhysiotherapist`). For a Doctor's first saved address, `addAddress.ts` automatically tags it for Audio, Video, and Home Visit (`isAudio`, `isVideo`, `isHomevisit`).
6. **Upload Education, Council Registration & Work Experience (`/certification`)** — `Registration/EditProfile/certification/certification.page.ts` + `.html`
   - Enter school/degree history, professional medical/nursing/physiotherapy registration details and certificates, plus prior work experience details and optional experience certificates.
7. **Configure role-specific services, fees, clinics & schedules:**
   - **Doctor / Hospital:** Configure consultation fees, coverage radius, working areas, auto-disable timer, and roaming in `/homevisitSetting` (`Registration/EditProfile/homevisitSetting/homevisitSetting.ts`); add/link clinics and set consultation slot timings in `/clinic-list` & `/clinic-information` (`Registration/EditProfile/clinic-list/clinic-list.page.ts`, `clinic-information/clinic-information.page.ts`); set holidays in `/holiday` (`Registration/EditProfile/Holiday/holiday.ts`); optionally link receptionists in `/addReceptionist`.
   - **Nurse:** Select offered nursing care procedures in `/nurse-services` (`Registration/EditProfile/nurse-services/nurse-services.page.ts`); configure working area, coverage radius, roaming, and auto-disable timer in `/nurseSetting` (`Registration/EditProfile/nurseSetting/nurseSetting.ts`). (A `/nurseSlotDetails` route exists for Nurse/Physio calendar & working hours, though `editOwnerInfo.component.html` currently surfaces that row only for Physiotherapist — **Not confirmed** if used by Nurse.)
   - **Physiotherapist:** Set consultation fee, session duration, coverage radius, working area, roaming, and auto-disable timer in `/physioSetting` (`Registration/EditProfile/physioSetting/physioSetting.ts`); set working days/hours and attendance calendar in `/nurseSlotDetails` (`Registration/EditProfile/nurseSlotDetails/nurseSlotDetails.ts`); set holidays in `/holiday`.
8. **Admin verification & approval gate (`/home`)** — `dashboard/home.page.ts` + `.html`
   - While profile fields are incomplete, the dashboard displays an incomplete-profile notice (`showApprovalMessage`).
   - Once complete, if `!userData.verified`, the dashboard shows `"awaiting admin verification"`.
   - Once verified (`verified === true`), if the role status (`doctorstatus`, `nursestatus`, or `physiotherapiststatus`) is not `'active'`, it shows `"currently under review and will be made live soon"`.
   - All online availability switches on `/home` remain forced OFF until both `verified === true` and the role status is `'active'`.
9. **Go live & receive verification code (`/home`)** — `dashboard/home.page.ts` + `.html`
   - Verified and active partners toggle individual consultation services Online/Offline on `/home` and receive a 6-digit `medicalauthcode` shown on the dashboard for in-person/pharmacy verification handoffs.

*(Note: Unrouted/legacy files `Onboard-app/onboard-doctor/onboard-setting/` exist in `app-routing.module.ts`, while the active onboarding checklist is `/EditOwnerProfile`.)*

### 3.2 Required details and documents by partner type (names only)

| Partner / Entity Type | Personal & Identity Details / Documents | Education, License & Experience Details / Documents | Practice / Service Configuration Details |
|---|---|---|---|
| **Doctor** *(and Hospital)* | - Salutation, Full Name, DOB (22–100 yrs), Gender, Mobile (OTP), Pincode/City/State/Country (`onboard-doctor.page.ts`)<br>- Profile Photo (JPG/JPEG/PNG, max 5 MB)<br>- Languages Spoken (required)<br>- About Yourself bio & Email (`personal-information.page.ts`)<br>- **Government ID Proof** (max 5 MB image/PDF): Aadhaar Card (Front & Back), Passport, Driving Licence (Front & Back), or Voter ID<br>- **Prescription Image** (required for Doctor/Hospital in `personal-information.page.ts`) | - Higher Secondary (12th/equivalent) & Undergraduate Degree (required); Postgraduate / Other Degree (optional)<br>- **Registration Type** (`Permanent`, `Provisional`, `Temporary`), **Medical Registration Number**, **Medical Council** (MCI / NMC / State Medical Councils), Registration Start/Expiry or `Life Time`<br>- **Registration Certificate** upload<br>- **Work Experience** entries & optional experience certificate (`certification.page.ts`) | - Working Addresses tagged for Audio, Video, Home Visit (`addAddress.ts`)<br>- Audio, Video & Home Visit Fees, Coverage Radius (`20`/`35`/`50` km), Auto-disable Timer, Roaming (`homevisitSetting.ts`)<br>- Clinic/Hospital Details: Name, Address, Clinic Images, Booking Lead Times, Slot Duration (`20`/`40`/`60` min), Working Days/Hours (`clinic-information.page.ts`, `slotDetails.ts`)<br>- Holidays (`/holiday`) & Optional Receptionists (`/addReceptionist`) |
| **Nurse** *(and HomeNurse)* | - Salutation, Full Name, DOB (22–100 yrs), Gender, Mobile (OTP), Pincode/City/State/Country (`onboard-doctor.page.ts`)<br>- Profile Photo (JPG/JPEG/PNG, max 5 MB)<br>- Languages Spoken (required)<br>- About Yourself bio & Email (`personal-information.page.ts`)<br>- **Government ID Proof** (max 5 MB image/PDF): Aadhaar Card (Front & Back), Passport, Driving Licence (Front & Back), or Voter ID | - School / Higher Secondary details<br>- Professional Nursing Qualification (e.g., ANM, DGNM, BSc, Post Basic, MSc)<br>- **Nursing Registration Number**, **Nursing Council** (INC / State Nursing Councils), dates<br>- **Nursing Registration Certificate** upload (required for DGNM / BSc / MSc / Post Basic; skipped if ANM-only per `certification.page.ts`)<br>- **Work Experience** entries & optional certificate | - Nurse Working Area Address (`addAddress.ts`)<br>- Nursing Procedures/Services selected from catalog with optional Suggested Amounts (`/nurse-services`)<br>- Coverage Distance (`5–50 km`), Auto-disable Timer, Roaming (`nurseSetting.ts`)<br>- Working Days/Calendar (`/nurseSlotDetails` — presence in active Nurse flow **Not confirmed**) |
| **Physiotherapist** | - Salutation, Full Name, DOB (22–100 yrs), Gender, Mobile (OTP), Pincode/City/State/Country (`onboard-doctor.page.ts`)<br>- Profile Photo (JPG/JPEG/PNG, max 5 MB)<br>- About Yourself bio & Email (Languages not required per `personal-information.page.ts`)<br>- **Government ID Proof** (max 5 MB image/PDF): Aadhaar Card (Front & Back), Passport, Driving Licence (Front & Back), or Voter ID | - School Qualification (12th / PUC / ISC / CBSE / State Biology)<br>- Professional Qualification (`DPT`, `BPT`, `MPT`, `PhD`)<br>- **Council Type** (`State Council` or `National Council` such as IAP / NPC), **Physiotherapy Registration Number**, Council Name, dates<br>- **Registration Certificate** upload<br>- **Work Experience** entries & optional certificate (`certification.page.ts`) | - Physiotherapy Working Address (`addAddress.ts`)<br>- Session Fee, Session Duration (`30`/`45`/`50` mins), Coverage Distance (`5–50 km`), Auto-disable Timer, Roaming (`physioSetting.ts`)<br>- Attendance Calendar & Working Days/Hours (`/nurseSlotDetails`)<br>- Holidays (`/holiday`) |
| **Clinic / Hospital** *(added inside Doctor account)* | N/A (linked to Doctor account) | N/A | - Clinic/Hospital Name, Country/State/City/Area/Address & Map Pin, Clinic Gallery/Logo Images, Consultation Slot Times (`20`/`40`/`60` min), Working Days/Hours, Advance Booking Window (1–5 days or same-day open time), Delay Buffer (`clinic-information.page.ts`, `clinic-list.page.ts`) |
| **Receptionist** *(linked inside Doctor account)* | Receptionist's existing AIM ID (placeholder `INC100000001`) entered by the Doctor (`addReceptionist.html`) | Managed outside this app (**Not confirmed**) | Doctor assigns/approves/deactivates receptionist link per clinic/account (`addReceptionist.ts`) |

---

## 4. What a partner can do in the app

### 4.1 Consultation types offered

- **Audio Consultation (Doctors):** Instant/scheduled voice consultations conducted in-app over Agora RTC (`Doctor/audiocallDoctorListView/`, `Doctor/audiocallappointmentView/`, `audiocall/`, `Doctor/audiocall-diagnosis/`, `Doctor/audiocallPrescription/`).
- **Video Consultation (Doctors):** Instant/scheduled video consultations conducted in-app over Agora RTC (`Doctor/videocallDoctorListView/`, `Doctor/videoConsultantappointmentView/`, `videoCall/`, `Doctor/videocall-diagnosis/`, `Doctor/videoConsultantPrescription/`).
- **Home-Visit Consultation (Doctors):** On-demand or scheduled doctor visits to the patient's location with travel start selection, live map/directions, arrival OTP check, diagnosis/prescription, and optional incidental charges (`Doctor/homevisitappointmentView/`, `Doctor/homevisit-diagnosis/`, `Doctor/homevisitPrescription/`).
- **Personal / Clinic Consultation (Doctors):** In-clinic queue and token-based consultations at the doctor's registered clinics (`Doctor/doctorHospitalSelect/`, `Doctor/personalAptRequestListView/`, `Doctor/doctorappointmentList/`, `Doctor/view-appointment-token/`, `Doctor/personalapt-diagnosis/`, `Doctor/personalConsultantPrescription/`).
- **Nurse Home Care (Nurses):** Scheduled and instant home nursing visits for selected nursing procedures (`Doctor/nurseAppointmentListView/`, `Doctor/nurseInstantAppointmentView/`, `Doctor/nurse-appointment-details/`, `Doctor/nurse-diagnosis/`).
- **Physiotherapy Sessions (Physiotherapists):** Scheduled and instant physiotherapy sessions (`30`/`45`/`50` mins) with travel tracking, arrival OTP, and diagnosis (`Doctor/physiotherapistAppointmentListView/`, `Doctor/physiotherapistInstantAppointmentView/`, `Doctor/physio-diagnosis/`).
- **Emergency (Status unclear):** Emergency routes and handlers exist (`Doctor/emergency-appointment-details/`, `Doctor/emergency-appointment-view/`, plus `'emergency_request'` socket handler in `dashboard/home.page.ts`), showing blurred patient info until accepted, geolocation checks, symptom images/audio/video attachments, and live map. However, the Emergency online toggle card and alert modal are **commented out** in `dashboard/home.page.html` (lines 519–542, 3185–3215) — **Not confirmed** whether Emergency is active for doctors in production.
- **Not a partner service here (Pharmacy):** Pharmacy delivery is handled in separate Pharmacy Shop and Driver apps. The `pharmacy/` routes inside `DOC/` (`shopList`, `pharmacyOrder`, `orderViewDetails`, `orderStatusTracking`, etc.) are patient-style medicine-ordering features for the logged-in partner, not partner fulfillment screens.

### 4.2 How requests arrive and how partners accept

- **Real-time arrival channels (`app.component.ts`, `dashboard/home.page.ts`):**
  - Push notifications via Firebase Cloud Messaging (FCM).
  - Real-time Socket.IO events (`notification_refresh`, `emergency_request`, `job_refresh`, `receive_audiocall_partner`, `receive_videocall_partner`).
  - Continuous alert ringtone, dashboard notification bell with unread counts, toast notifications, and an off-home booking alert card (`OK` / `VIEW`) when the partner is on another screen.
- **Acceptance & fulfillment workflows by service:**
  - **Audio / Video (`audiocallappointmentView`, `videoConsultantappointmentView`):** Displays patient symptoms, attachments, and a `"Time Left to Call Patient"` countdown (fallback copy notes `"Doctor did not answer within 3 min"` in `videoConsultantappointmentView.html`). Doctor places the Agora RTC call (`PUSH TO CALL` / `CALL AGAIN`), then completes a post-call satisfaction prompt (`satisfactionPopupOpen`: `Yes` unlocks prescription/diagnosis; `No` allows calling again or cancelling if both sides select `No`).
  - **Home Visit (`homevisitappointmentView`):** Before accepting, the doctor selects a Travel Start Time (`Immediate`, `In 5 mins`, `In 10 mins`, or `In 15 mins`). After accepting, the doctor taps `Start Travel` (opening live Google Maps ETA, distance, and `Direction`), taps `I Have Arrived`, verifies the **patient's authentication OTP** (`#homeauthPopup`), writes diagnosis/prescription, and can add post-diagnosis **Incidental Charges** (predefined reasons like extra hours, dressing, gloves, parking, or custom).
  - **Personal / Clinic (`personalAptRequestListView`, `doctorappointmentList`):** New bookings arrive as `Pending` for `Accept` / `Reject`. Confirmed clinic appointments appear on the **Consultation Room** screen (`/doctorappointmentList`) organized into `WaitingRoom`, `DelayRoom`, and `EmergencyRoom` token buckets with `Start`, `Pause`/`Play`, `NEXT`, and drag-and-drop token reordering (`ng2-dragula`).
  - **Nurse / Physiotherapist (`home.page.html`, `nurseInstantAppointmentView`, `physiotherapistInstantAppointmentView`):** Nurses can bulk-select multiple requests on `/home` (`Accept Selected` / `Clear Selection`) or act on the detail screen; Physiotherapists accept/reject individually on `/physiotherapistInstantAppointmentView`. Both follow `Start Travel` -> live map/directions -> `I Have Arrived` -> **4-digit patient OTP verification** (`#nurseInstantauthPopup`) -> `Write Diagnosis` + optional **Incidental Charges**.

### 4.3 Availability and schedule settings

- **Live Online/Offline Service Toggles (`/home`):** Separate toggles per service (`Audio`, `Video`, `Home Visit`, `Personal`/`Clinic` status, `Nurse`, `Physio`), locked until admin verification + active status (`dashboard/home.page.ts`).
- **Auto-Disable Timer & Roaming (`/homevisitSetting`, `/nurseSetting`, `/physioSetting`):** Partners can set an auto-offline timer so they do not stay marked online indefinitely, and toggle **Roaming** mode on/off to accept requests based on their moving location rather than only fixed working addresses.
- **Coverage Radius & Working Areas (`/addAddress`, `/homevisitSetting`, `/nurseSetting`, `/physioSetting`):** Doctors set Home Visit coverage (`20`, `35`, or `50` km); Nurses and Physiotherapists set coverage radius (`5–50 km` in 5 km steps). Each service type can be mapped to a specific saved address.
- **Clinic Slots & Blockers (`/clinic-information`, `/slotDetails`, `/blockslots`, `/viewblockslots`):** Configure clinic working days/hours, slot duration (`20`, `40`, or `60` min), advance booking window (1–5 days or same-day open time), delay buffers, and manually block specific slots.
- **Nurse / Physio Calendar (`/nurseSlotDetails`, `/nurseWorkingDaysCalendar`):** Multi-date attendance calendar and weekly working hours configuration.
- **Holidays & Patient Blocking (`/holiday`, `/blockedList`):** Toggle Government Holidays and add Personal Holidays; block problematic patients (`/blockedList`).

### 4.4 Prescriptions and diagnoses

- **Doctor Prescriptions (`Doctor/audiocallPrescription/`, `Doctor/videoConsultantPrescription/`, `Doctor/homevisitPrescription/`, `Doctor/personalConsultantPrescription/`, `Doctor/DoctorPrescription/`):**
  - Supports **4 prescription modes**:
    1. **AI Prescription (`<app-voice-rx-composer>` + `VoicePrescriptionService`):** Uses `@capacitor-community/speech-recognition` to dictate (or type) clinical notes, submits to an AI endpoint to format structured medicine entries, and lets the doctor preview/edit before issuing.
    2. **Write Prescription:** Structured form for medicine type, name, timing (`morning` / `afternoon` / `evening` / `night`), food instruction (before/after food), quantity, follow-up days, and a digital **Signature Pad** modal.
    3. **Upload Prescription:** Upload front and back prescription photos or PDFs.
    4. **No Prescription:** Mark consultation complete without issuing medicines.
- **Doctor Diagnosis Pages (`audiocall-diagnosis`, `videocall-diagnosis`, `homevisit-diagnosis`, `personalapt-diagnosis`):** Structured symptom/clinical diagnosis capture linked to each consultation.
- **Nurse & Physiotherapist Diagnosis (`Doctor/nurse-diagnosis/`, `Doctor/physio-diagnosis/`):** Procedure/session-specific diagnosis capture after arrival OTP verification.

### 4.5 Patient records, history and reports

- **Clinic Medical Records (`/clinicrecord`, `/clinicrecordview` -> `clinic-record/clinic-record.page.ts`, `clinic-record-view/clinic-record-view.page.ts`):** Doctors/Hospitals can search patient records by **AIM ID** or **Mobile Number**, browse a filterable timeline of past appointments, expand inline prescription details, and access **Shared Records** explicitly shared by a patient with a visible expiry timestamp (`expireAt`).
- **Appointment History & Analytics (`/history`, `/dashboardreport`, `/doctor-feedback`):** View past appointments (`history/`), track completion percentages and appointment counts filtered by date and type (`dashboardreport/`), and read/reply to patient feedback (`doctor-feedback/` with `direct_message` replies).

### 4.6 Notifications, chat and support

- **Notifications Inbox (`/Notifications`):** Central notification center with read/unread state, bulk select/delete, and direct `Accept`/`Reject` action modals for appointment notifications (`Notifications/Notifications.page.ts`).
- **In-App Chat (`/chat-list`, `/chat`):** Patient-partner chat threads (`chatsList/`, `inbox-chat/`).
- **Support Tickets (`/Ticket`, `/createTicket`, `/ViewTicket`):** Create support tickets by topic, priority (`500`-char description + image attachments + auto/copyable appointment ID), and track status/replies (`Support/`).

---

## 5. Earnings and payout logic

> **Note:** Exact commission/payout tiers are largely stored server-side (`employeeConfig`, `NurseConfigTimer`). Hardcoded fallback rates, percentages, limits, and timelines that appear directly in source code are quoted below and marked **`sensitive`**.

### 5.1 How fees are set and who sets them

- **Doctor Audio, Video & Home Visit fees:** Set directly by the **doctor** in `/homevisitSetting` (`homevisitconsultingFee`, `audioconsultantFee`, `videoconsultingFee` in `Registration/EditProfile/homevisitSetting/homevisitSetting.ts`).
- **Doctor Personal / Clinic fees:** Legacy clinic screen `addClinicHospital.html` and queue screen `doctorappointmentList.ts` reference clinic/personal fees (`HospitalInfo.fees`, `personalappointmentFee`), whereas in the newer `clinic-information.page.ts` (line 1944) the `hospitalFees` validation is commented out and no fee input appears in the active clinic form — **Not confirmed** where live clinic consultation fees are set (doctor, clinic profile, or admin).
- **Physiotherapist fee:** Set directly by the **physiotherapist** (`appointmentconsultingFee`) alongside session duration (`30`, `45`, or `50` mins) in `/physioSetting` (`Registration/EditProfile/physioSetting/physioSetting.ts`).
- **Nurse pricing:** In `/nurse-services` (`Registration/EditProfile/nurse-services/nurse-services.page.ts`), nurses select from an admin-supplied catalog of nursing categories/procedures (`user/getnurseservices` with base `item.amount`) and may enter custom **Suggested Amounts** (`suggestamount`). Meanwhile, `Registration/EditProfile/nurseSetting/nurseSetting.ts` contains fee and hourly/daily discount calculation logic (`nurse_fees`, `appointmentconsultingFee`, `instantappointmentconsultingFee`), though the active `nurseSetting.html` hides fee fields and exposes only working area, radius, auto-disable timer, and roaming — **Not confirmed** whether live Nurse pricing comes from `/nurse-services`, server catalog, or admin approval.
- **Incidental Charges (post-diagnosis):** During active visits, Home-Visit Doctors, Nurses, and Physiotherapists can optionally add extra incidental charges with a reason (e.g., extra hours, consumables like gloves/dressing, parking, or custom reason) (`homevisitappointmentView`, `nurseInstantAppointmentView`, `physiotherapistInstantAppointmentView`). Exact approval/settlement split on incidentals is **Not confirmed**.

### 5.2 Platform service charges & cancellation penalties fixed in code (**sensitive**)

- **Doctor service charge logic — `sensitive`:** `Registration/EditProfile/homevisitSetting/homevisitSetting.ts` (lines 158, 599, 1038, 1090, 1252, 1303, 1443, 1492, 1543, 1555, 2667) calculates `(fee * 10) / 100` (`10%`) for Audio, Video, and Home Visit service charges and contains fallback text `"This is terms and condition to follow Minimum 10% Service Charge for Every Services. Thank you"` (`line 158` and `line 2667`). *(Whether live fee calculation uses dynamic server terms or always `10%` requires owner confirmation.)*
- **Physiotherapist service charge logic — `sensitive`:** `Registration/EditProfile/physioSetting/physioSetting.ts` (lines 844–845, 864) contains fallback text `"A 10% service charge applies to all consultations."` and `"Minimum 10% Service charge for every services"`.
- **Nurse service charge logic — `sensitive`:** `Registration/EditProfile/nurseSetting/nurseSetting.ts` (lines 140, 355, 542, 1055, 1082) computes `(fee * this.NurseConfigTimer.appointmentservicecharge) / 100` from server config (`NurseConfigTimer`), with fallback strings `"This is terms and condition to follow Minimum 10% Service Charge for Every Services. Thank you"` (`line 140`) and `"A 10% service charge applies to all consultations"` (`line 542`).
- **Cancellation penalties — `sensitive`:**
  - **Nurse (`Doctor/nurseInstantAppointmentView/nurseInstantAppointmentView.html`, lines 1205, 1208):** Cancelling more than 24 hours before the scheduled time states `"No cancellation penalty will be applied."`; cancelling within 24 hours states `"A 10% cancellation penalty will be applied."` (deducted from wallet).
  - **Physiotherapist (`Doctor/physiotherapistInstantAppointmentView/physiotherapistInstantAppointmentView.html`, lines 1135–1138, 2116–2126):** Cancelling within 24 hours applies a dynamic `getCancelPenaltyPercentage()%` wallet deduction (and a higher penalty after starting travel, with a full refund to the patient); auto-cancellation from non-response applies no penalty.
  - **Home Visit (`Doctor/homevisitappointmentView/homevisitappointmentView.html`, lines 1975–1995):** Cancelling after acceptance deducts a wallet penalty (higher after travel starts), while `myWallet/myWallet.ts` (lines 821–836) logs rejection/cancellation penalty debit types (`*rejectpenaltydoctor`, `audiocallwithdoctorcancelledpenalty`, `videocallwithdoctorcancelledpenalty`). Exact penalty percentages for doctors are **Not confirmed**.

### 5.3 Wallet structure and withdrawal rules (`/myWallet`, `/Redeem`)

- **Two distinct balances (`myWallet/myWallet.html` + `.ts`):**
  - **Earnings / Withdrawable Wallet (`userData.unpaidorgamount`):** Holds consultation earnings eligible for bank/UPI payout.
  - **`My Cash`:** Promotional/refund/referral/overpayment credits (`myWallet.html` lines 656–665) usable only to book services as a customer inside the app (`"Your wallet balance can be use for book"`), not directly topped up with cash and not transferable to other users.
- **KYC requirement:** `myWallet/myWallet.html` (lines 693–695) states that **full KYC** is required to withdraw money from the wallet.
- **Wallet & payout history tracking (`myWallet/myWallet.ts`):** Filterable by date, payment mode (`Online`, `Wallet`, `Payout`), and appointment type. Tracks payout statuses (`Requested`, `In Progress`, `Verified`, `Sent to Bank`, `Completed`, `Cancelled`, `Refund`, `Failed`). Partners can cancel an active withdrawal (`user/cancelwithdraw`) while in `Requested` or `Failed` status to revert funds to the wallet.
- **Saving payout accounts (`Redeem/redeem.ts` + `.html`):** Partners link Bank Accounts or UPI IDs via Razorpay Fund Accounts (`user/fundcreate`, `user/funddeactivate`), can delete saved accounts, and submit payouts via `user/payout`. Temporary fund accounts mask account/UPI details client-side.

### 5.4 Payout options & timing (`Redeem/redeem.html` + `.ts`)

| Transfer Option | Payout Timing | Supported Account Types | Fee / Charge Logic | Amount Limits |
|---|---|---|---|---|
| **Immediate Transfer** (`process_immediately`) | `"processed and transferred within 24 hours"` (`redeem.html:106` — **`sensitive`**) | **Bank Account** (IMPS/NEFT) or **UPI ID** (`redeem.html:133–141`) | Fast-processing charge read dynamically from server `employeeConfig.payout` range slabs (`redeem.ts:965–979`) and deducted from payout (`Actual Amount - Service Charge = Total Amount`). *(Commented-out legacy fallback slabs in `redeem.ts:881–894, 927–943` show `₹10` under `500`, `₹15` for `500–1000`, `₹50` up to `10000` — **`sensitive`**, inactive in code.)* | Must be **less than `₹10,000`** (`redeem.ts:723–725, 825–827, 948–950`: `"Immediate transfer is available only for amounts less than ₹10,000."` — **`sensitive`**). Active code also gates charge lookup at `data > 6` (`redeem.ts:963` — **`sensitive`**; minimum withdrawal rule **Not confirmed**). |
| **Within 3–4 Business Days** (`process_within_3_4_business_days`) | `"Receive your money within 3-4 business days."` (`redeem.html:119, 122`, `redeem.ts:841` — **`sensitive`**) | **Bank Account only** (UPI hidden when selected; `redeem.ts:728–730, 953–960`) | `"No extra charges."` (`paymentCharges = 0`; `redeem.html:122`, `redeem.ts:980–983` — **`sensitive`**) | `>= ₹10,000` withdrawals must use this option (no upper cap shown in `redeem.ts`). |

---

## 6. Recommended screens for website screenshots (8 screens)

| # | Screen Name | Route (`app-routing.module.ts`) | Component File(s) (`DOC/src/app/...`) | Needs Demo Account? | Why show on website |
|---|---|---|---|---|---|
| 1 | **Partner Signup (Doctor / Nurse / Physio)** | `/onboard-doctor` | `Onboard-app/onboard-doctor/onboard-doctor.page.ts` + `.html` | **No** (public registration screen) | Clearly proves multi-specialty onboarding (`Doctor`, `Nurse`, `Physiotherapist`) with OTP verification and pincode auto-fill. |
| 2 | **Partner Verification & Profile Checklist** | `/EditOwnerProfile` | `Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.ts` + `.html` | **Yes** (partner account with profile partially or fully filled) | Shows AIM ID, profile completion %, ID/degree/license verification checklist, and role-based settings in one clean hub. |
| 3 | **Partner Live Dashboard** | `/home` | `dashboard/home.page.ts` + `.html` | **Yes** (verified & `active` Doctor, Nurse, or Physio account) | Highlights service online/offline toggles, incoming requests, 6-digit verification code, and quick navigation. |
| 4 | **Clinic Token Queue (Consultation Room)** | `/doctorappointmentList` | `Doctor/doctorappointmentList/doctorappointmentList.ts` + `.html` | **Yes** (verified Doctor account with a clinic and sample queue tokens) | Shows Waiting/Delay/Emergency room buckets, token reordering, Start/Pause/Next controls—great for clinic partners. |
| 5 | **Video / Audio Consultation & Satisfaction Flow** | `/videoConsultantappointmentView` *(or `/audiocallappointmentView`)* | `Doctor/videoConsultantappointmentView/videoConsultantappointmentView.ts` + `.html` | **Yes** (Doctor account with an active test Video/Audio booking) | Demonstrates patient symptoms, attachments, countdown timer, Agora in-app consultation launch, and call-satisfaction safeguard. |
| 6 | **Home Visit / Nurse / Physio Live Visit & Arrival OTP** | `/homevisitappointmentView` *(or `/nurseInstantAppointmentView` / `/physiotherapistInstantAppointmentView`)* | `Doctor/homevisitappointmentView/homevisitappointmentView.ts` + `.html` | **Yes** (Doctor, Nurse, or Physio account with an active test visit) | Shows `Start Travel` live map routing, `I Have Arrived`, patient OTP verification, and optional incidental charge flow. |
| 7 | **AI Voice & Digital Prescription Composer** | `/videoConsultantPrescription` *(or `/audiocallPrescription` / `/homevisitPrescription`)* | `Doctor/videoConsultantPrescription/videoConsultantPrescription.ts` + `.html` + `components/voice-rx-composer/voice-rx-composer.component.ts` | **Yes** (Doctor account with a consultation ready for prescription) | Showcases Voice-to-AI Prescription dictation alongside structured Rx writing, signature pad, and Rx image/PDF upload. |
| 8 | **Partner Wallet & Payout Withdrawal** | `/myWallet` *(and `/Redeem`)* | `myWallet/myWallet.ts` + `.html` *(and `Redeem/redeem.ts` + `.html`)* | **Yes** (partner account with sample wallet earnings & bank/UPI saved) | Illustrates transparent earnings tracking, `Requested`-to-`Completed` payout status history, and 24-hr vs 3–4 day transfer choices. |

---

## 7. Trust and safety points safe to claim publicly

Every point below is directly grounded in active app logic (without inventing SLAs, audit claims, or compliance certifications):

1. **Mandatory credential & ID review before going live:** Partners must upload government ID proof (Aadhaar, Passport, Driving Licence, or Voter ID) plus role-specific degrees, medical/nursing/physiotherapy council registration details, and registration certificates before completing onboarding (`personal-information.page.ts`, `certification.page.ts`).
2. **Admin verification gate controls online availability:** Until the partner's account passes `verified === true` and reaches `active` status (`doctorstatus`, `nursestatus`, or `physiotherapiststatus`), the app displays a verification-pending / under-review message and keeps all online consultation switches locked OFF (`dashboard/home.page.ts`).
3. **In-person arrival OTP verification:** For Home Visits, Nurse visits, and Physiotherapy sessions, the partner verifies a patient authentication OTP upon arrival before completing the visit and writing final diagnosis/prescriptions (`homevisitappointmentView.html`, `nurseInstantAppointmentView.html`, `physiotherapistInstantAppointmentView.html`). Dashboard also displays a 6-digit `medicalauthcode` for verified partner handoffs (`dashboard/home.page.ts`).
4. **Concurrent session protection & device binding:** Sign-in binds device metadata (`model`, `platform`, `imei`/UUID, `osVersion`), prevents silent dual-device sessions with a `"Concurrent login detected"` alert requiring 2FA OTP verification before logging out other devices (`Login/sign-in/sign-in.page.ts`), and listens for remote session invalidation (`loginAccess` socket event).
5. **Time-bound patient-shared medical records:** Patients control sharing of medical records with doctors, and shared records displayed in `/clinicrecord` include an explicit expiry timestamp (`expireAt`) (`clinic-record/clinic-record.page.ts`).
6. **Two-sided call completion safeguard:** Audio and Video consultations prompt both doctor and patient on call satisfaction before marking the consultation ready for prescription or cancellation (`audiocallappointmentView.html`, `videoConsultantappointmentView.html`).
7. **Doctor signature & structured prescription auditability:** Digital prescriptions support structured medication schedules, follow-up days, a drawn doctor signature pad, or uploaded front/back signed prescriptions (`videoConsultantPrescription/`, `homevisitPrescription/`, `audiocallPrescription/`, `personalConsultantPrescription/`).
8. **Full KYC gating on payouts:** Wallet withdrawals to bank accounts or UPI IDs require completed full KYC (`myWallet/myWallet.html`), and partners can cancel pending/failed payout requests or delete saved bank/UPI accounts directly (`myWallet/myWallet.ts`, `Redeem/redeem.ts`).
9. **Partner safety & boundary controls:** Partners can block specific patients (`/blockedList`), control exact service radii and working areas, pause clinic queues, set personal/government holidays (`/holiday`), and raise tracked support tickets (`/Ticket`, `/createTicket`).

---

## 8. Benefits for partners supported by code

| Benefit | Proof in code |
|---|---|
| **Set your own consultation fees (Doctors & Physiotherapists)** | Doctors set separate fees for Audio, Video, and Home Visit (`homevisitSetting.ts`); Physiotherapists set their own session fee and duration (`physioSetting.ts`). Nurses can also propose suggested amounts against catalog procedures (`nurse-services.page.ts`). |
| **Control where and how far you travel** | Pin multiple working addresses and assign specific addresses per consultation type (`addAddress.ts`); choose travel radius (`20`/`35`/`50` km for Doctor Home Visit; `5–50 km` in 5 km steps for Nurse & Physio); toggle **Roaming** mode to work while on the move. |
| **Manage availability on your terms** | Independent Online/Offline switches per consultation mode (`dashboard/home.page.ts`), optional Auto-Disable timers so you are never left online accidentally (`homevisitSetting.ts`, `nurseSetting.ts`, `physioSetting.ts`), custom clinic slot durations (`20`/`40`/`60` min), slot blocking (`/blockslots`), attendance calendars (`/nurseSlotDetails`), and Government/Personal Holidays (`/holiday`). |
| **Multiple ways to consult in one app** | Deliver Audio calls, Video calls (Agora RTC), Home Visits with live navigation, and Clinic token queues—without switching apps (`app-routing.module.ts`, `dashboard/home.page.ts`). |
| **Faster digital & AI voice-assisted prescriptions** | Speak notes using device speech recognition (`<app-voice-rx-composer>` + `VoicePrescriptionService`), convert to structured medicine lines via AI, or write manually with digital signature / upload prescription scans. |
| **Streamlined clinic queue & receptionist delegation** | Manage multi-clinic schedules (`/clinic-list`, `/clinic-information`), live Waiting/Delay/Emergency token queues with drag-and-drop control (`/doctorappointmentList`), and link/manage receptionists by AIM ID (`/addReceptionist`). |
| **Transparent earnings & flexible withdrawals** | Dedicated wallet ledger (`myWallet.ts`) showing consultation earnings, adjustments, and payout statuses, plus choice of **Immediate Transfer** (`< ₹10,000`, within 24 hours via Bank or UPI) or **Standard Bank Transfer** (`3–4 business days`, zero extra fee) (`Redeem/redeem.ts`, `Redeem/redeem.html`). |

---

## 9. Needs owner confirmation (and risks / leftovers noticed)

### 9.1 Unconfirmed facts requiring owner confirmation

1. **`Hospital` & `HomeNurse` onboarding:** Both `Hospital` and `HomeNurse` appear throughout runtime conditionals (`editOwnerInfo.component.html`, `dashboard/home.page.ts`), yet `Hospital` is missing from `/onboard-doctor` and `HomeNurse` is commented out in `onboard-doctor.page.html`. Are they admin-created, deprecated, or planned?
2. **Receptionist portal & permissions:** Receptionists cannot register or log in inside `DOC/`, though Doctors link them via AIM ID (`INC...`) in `/addReceptionist`. Confirm that receptionists use the Patient app's `Receptionist/` module (or an admin/web portal) and confirm what exact actions they can perform for a Doctor.
3. **Emergency service status:** Emergency routes (`emergency-appointment-details`, `emergency-appointment-view`) and `'emergency_request'` socket listeners are wired in `dashboard/home.page.ts`, while the Emergency card/toggle and alert modal are commented out in `dashboard/home.page.html`. Is Emergency live, paused, or disabled for doctors?
4. **Live Doctor Personal/Clinic fee setup:** `hospitalFees` validation is commented out in `clinic-information.page.ts` (line 1944), while `addClinicHospital.html` and `doctorappointmentList.ts` still reference clinic/personal fees. Confirm who sets clinic consultation fees and where in the live workflow.
5. **Live Nurse fee mechanism:** `nurseSetting.html` hides fee inputs while `nurseSetting.ts` contains fee/hourly-discount code (`nurse_fees`), and `/nurse-services` lets nurses enter `suggestamount` beside catalog `item.amount`. Confirm how Nurse fees are actually set and approved in production.
6. **Live service charge percentages & payout charge slabs:** Code contains `10%` fallback service charges (`homevisitSetting.ts`, `physioSetting.ts`, `nurseSetting.ts`) and reads live withdrawal fees from `employeeConfig.payout` (`redeem.ts`), plus `NurseConfigTimer.appointmentservicecharge` and `getCancelPenaltyPercentage()`. Confirm whether all production service charges are `10%` or vary by tier/role, and confirm exact cancellation penalties for Doctors (especially Audio/Video/Home Visit).
7. **Minimum withdrawal amount & payout limits:** `redeem.ts` checks `data > 6` before computing immediate payout fees and caps immediate transfers at `< ₹10,000`. Confirm the official minimum withdrawal amount, whether `< ₹10,000` is an operational rule to publish or internal-only, and whether `₹10`/`₹15`/`₹50` legacy slabs are completely retired.
8. **Nurse slot calendar visibility:** `/nurseSlotDetails` contains full Nurse attendance & working-day logic, yet `editOwnerInfo.component.html` only displays the schedule calendar row for Physiotherapists. Confirm whether Nurses use `/nurseSlotDetails` in production or only instant/on-demand booking windows.
9. **Incidental charges settlement:** Confirm whether incidental charges added by Home-Visit Doctors, Nurses, and Physiotherapists are billed to the patient immediately and whether platform service charges apply to incidentals.
10. **AI Voice Rx & Bio generator availability:** `VoicePrescriptionService` calls an AI formatting backend and `personal-information.page.html` has an `"About Yourself"` `"Generate"` button. Confirm that both AI features are live in production and whether any data-privacy disclaimers should accompany AI Voice Rx on the marketing site.
11. **Bundled Patient & Pharmacy customer modules inside Doctor app:** Are doctors intentionally supposed to book appointments and order medicines for themselves using the same Partner app, or are those unused customer-app carryovers?

### 9.2 Risks, secrets & leftovers found in source (summary)

- **Hardcoded API / payment keys in source:** Plain-text Google Maps API key in `DOC/src/index.html` and `DOC/package.json`, plus Razorpay test key (`rzp_test_...`) in `services/validation.service.ts` and 8 bundled customer/pharmacy screens (16 files total matched `rzp_test|rzp_live|AIzaSy` under `src/`). Should be moved out of source / rotated before production builds.
- **Unbranded HTML title & splash assets:** `DOC/src/index.html` still has `<title>Ionic App</title>`. `Login/home/auth.page.html` still displays pawprint SVGs, and `onboarding-tour/` shows generic `"Health app"` branding.
- **Legacy PetHub leftovers:** Unrouted `Onboard/onBoard.ts` + `.html` (`PetTrainer`, `PetWalker`, `PetGroomer`, `"register yourself with pethub"`, logs OTP `data.data.otp` to console); `ticket-form.page.ts` emits `'pethub_reload'` socket event; `petprescription` payload field and `.pet-box` CSS classes remain across prescription/record components; pet asset images exist under `src/assets/`.
- **Duplicate / dead modules:** Unrouted `src/app/addReceptionist/` duplicates the routed `Registration/EditProfile/addReceptionist/`; `Onboard-app/onboard-doctor/onboard-setting/` appears superseded by `/EditOwnerProfile`.
