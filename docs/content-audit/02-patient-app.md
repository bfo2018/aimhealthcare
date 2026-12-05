# 02 – Patient app: content audit

Read-only audit for the AIM marketing website. Source folder: `/Users/admin/Desktop/Patient App 23-07-25/customer_ capacitor_dev_branch/humanconsultationappcustomer/` (shortened to `PAT/` below). Unless a path starts with something else, paths are relative to `PAT/src/app/`.

**Not opened (path only):** `PAT/capacitor.config.ts`, `PAT/google-services.json`, `PAT/GoogleService-Info.plist`, and any `.env` file (none was opened or searched for). `PAT/.cursorignore` was listed only to see what it hides.

**Data and secrets seen by accident (not copied here):**
- `dashboard/home.page.html` (and its backup `dashboard/home.page.html.bak`) holds a hard-coded AIM ID, an email and a full street address inside a commented-out "Emergency" popup. It looks like real personal data. Not repeated here.
- `PAT/docs/AI_ASSISTANT_REGRESSION_TEST_REPORT.md` names a test patient ID, a mobile number and a live server address. Not repeated here.
- A Razorpay **test** key is hard-coded in 16 files (listed in section 8). The key itself is not repeated.

**How to read the evidence:** a path means the statement comes from that file. "Not confirmed" means the code does not settle it. The app has its own guide, `PAT/docs/CUSTOMER_APP_MODULES_AND_SERVICES.md`. I used it as a map, then re-checked the routes, screens, option lists and rules named below against the code. Where I did **not** re-check something (refund percentages, timers, fee maths, cancel-reason lists), I say so.

**Names the app shows:** login shows the AIM logo (`assets/AIMLOGO.png` in `Login/login_pin/login_pin.page.html`). The splash text is "Health Care Clinic Platform" (`splash/splash.page.html`), but the splash, `onboarding-tour` and `app-permissions` screens are not reached from any code path (section 8). The device app name is "Healthcare" (see `00-workspace-map.md`).

---

## 1. Purpose and target user

**One sentence:** The Patient app lets an adult in India find and book doctors (audio, video, clinic and home visit), home nurses and physiotherapists, order medicines for delivery and request an ambulance, and then track, pay for and review those bookings from one phone app. (Evidence: `secondDashboard/secondDashboard.html`, `app-routing.module.ts`, `add-address/add-address.page.ts`, `utils/address-terms.content.ts`.)

**Target user:** a patient or family carer who is 18 or older (signup rejects a date of birth under 18: `Registration/Owner/personalDetails/signup.page.ts`, `getAge()`), has an Indian mobile number and address (Google address search is limited to India: `add-address/add-address.page.ts`, `componentRestrictions: { country: 'IN' }`), and books for themselves, a family member or someone else ("Others").

---

## 2. Top 8 user-facing features

Benefit lines are written for website visitors and kept to what the screens do. They make no promises about speed, quality or coverage.

| # | Feature | Benefit line for visitors | Files that prove it |
|---|---|---|---|
| 1 | **Audio and video consultation** | Pick an online doctor from a list, add your symptoms, pay in the app and talk by phone or video, without travelling. | Routes `onlinedoctorList`, `bookAudioConsultant`, `audioConsultantView`, `AudioCall`, `videoConsultantSearch`, `bookVideoConsultant`, `viewVideoConsultant`, `VideoCall` in `app-routing.module.ts`. Screens: `telephoneCall/onlinedoctorList/onlinedoctorList.ts`, `telephoneCall/bookAudioConsultant/bookAudioConsultant.ts`, `telephoneCall/audioConsultantView/audioConsultantView.ts`, `audiocall/`, `videoConsultant/videoConsultantSearch/videoConsultantSearch.page.ts`, `videoConsultant/bookVideoConsultant/bookVideoConsultant.ts`, `videoConsultant/viewVideoConsultant/viewVideoConsultant.page.ts`, `videoCall/`. Tiles: `secondDashboard/secondDashboard.html` |
| 2 | **Doctor home visit** | Request a doctor to come to your saved address, see the doctor's status on a map once accepted, and pay in the app. | `homeVisit/search-doctor/search-doctor.page.ts`, `homeVisit/homevisitAppointment/homevisitAppointment.ts`, `homeVisit/appointmentlist/appointmentlist.page.ts` (map and "Push To Track" button, `pushMap()`), `shared/home-visit-status.util.ts` |
| 3 | **Home nurse** | Choose the type of nurse and the care you need, pick dates and times, and book a nurse to visit your home. | `nurseAppointment/nurseCalendarView/nurseCalendarView.ts` (nurse types, categories, services, shifts), `nurseAppointment/nurseSchedulePayment/nurseSchedulePayment.ts`, `nurseAppointment/viewNurseInstantAppointment/viewNurseInstantAppointment.ts` |
| 4 | **Home physiotherapy** | Choose a physiotherapy category and dates, check a physiotherapist's available slots and book a home session. | `physiotherapistAppointment/physiotherapistCalendarView/physiotherapistCalendarView.ts`, `check-availability/check-availability.page.ts`, `physio-booking/physio-booking.page.ts`, `physiotherapistAppointment/viewPhysioAppointment/viewPhysioAppointment.ts` |
| 5 | **Medicine delivery** | Upload your prescription or type the medicines you need, choose a nearby pharmacy and a delivery speed, then follow the order until it arrives. Returns are possible for a short time after delivery. | `pharmacy/shopList/shopList.ts`, `pharmacy/pharmacyOrder/pharmacyOrder.ts`, `pharmacy/orderStatusTracking/orderStatusTracking.ts`, `pharmacy/orderViewDetails/orderViewDetails.ts`, `pharmacy/deliveryDocument/`, `pharmacy/orderReturnViewDetails/`, `shared/pharmacy-order-view.util.ts` |
| 6 | **Ambulance request** | Ask for an ambulance from a nearby hospital or a private provider, share your pickup point and follow the request on a map. | `emergency-service/emergency-service.page.ts`, `emergency-ambulance-map/`, `private-ambulance/private-ambulance.page.ts`, `emergency/emergency.page.ts`, `emergency-view/emergency-view.page.ts`, `shared/emergency-status.util.ts` |
| 7 | **AI Healthcare Assistant** | Ask about symptoms or a lab report in plain language (typed or spoken), get general guidance and jump to the right kind of booking. It says it is not a diagnosis. | `ai-assistant/ai-assistant.page.ts`, `ai-assistant/ai-assistant.page.html`, `services/ai-assistant.service.ts` (`ai/assistant`, `ai/conversations`), home banner in `dashboard/home.page.html` ("AI Healthcare Assistant") |
| 8 | **Prescriptions, reports and family profiles** | Keep prescriptions and medical reports in one place (image or PDF), and add family members so you can book for them. | `Patient/prescriptionList/prescriptionList.ts` (tabs Prescription and Reports), `Patient/reportList/reportList.ts`, `Registration/EditProfile/EditOwnerProfile/editOwnerInfo.component.html` (tab "Add Family", relationship list) |

**Also present but not in the top 8:**
- Clinic ("Personal") consultation with a token in a clinic queue: `Patient/searchDoctorHospital/`, `Patient/doctorHospitalList/`, `Patient/appointmentList/`, `Patient/sheduleAppointment/`, `homePopup/`.
- Wallet and withdrawal: `myWallet/`, `Redeem/`.
- Support tickets: `Support/`.
- Chat with a doctor or provider: `chatsList/`, `inbox-chat/`.
- Favourites: `favoriteList/favoriteDoctors/`.
- Notifications and History: `Notifications/`, `history/`.
- Multiple saved addresses: `add-address/`, `select-location/`, `select-address-map/`.

**Other roles in the same app (not patient features):** `Receptionist/`, `receptionistDashboard/`, `agency-*`, `emergency-agency-details/`, `emergency-ambulance/`, `emergency-driver/`, `emergency-pricing/`, `emergency-settings/`, `emergency-commission/`, `emergency-requests-list/`, `emergency-records-list/`, `emergency-appointment-*`, `emergency-private-view/`, `company-details/`. They show for receptionist, ambulance-agency or ambulance-driver accounts (`dashboard/home.page.html` side rails "Reception Rx" and "My Office"). Do not show them on the patient pages of the website.

---

## 3. Main flows

Only flows found in code. Routes come from `app-routing.module.ts`. Steps marked "(guide)" come from the app's own guide and were not re-read line by line.

### 3.1 Sign up and log in

**Sign up** (`/auth` -> `/signup` -> `/add-address` -> `/home`)
1. Open the app. `/auth` shows two buttons: "Am new" and "Have been here" (`Login/home/auth.page.html`).
2. "Am new" opens `/signup` ("Create your account"). A "Q&A mode" asks one question at a time, with a manual form as the alternative (`Registration/Owner/personalDetails/signup.page.html`).
3. Enter name, date of birth (must be 18 or older), gender (Male or Female only), country code and mobile number, and email (marked required).
4. Tap "Generate OTP". Enter the 4-digit OTP. The code runs for 60 seconds, allows 3 wrong tries and 3 OTP requests (`signup.page.ts`: `maxOtpVerifyAttempts = 3`, `maxGenerateOtpCount = 3`, `otpTotalSeconds = 60`; API `user/sendOtp`, `user/validOtp`).
5. Set a 4-character password with at least one of `@`, `#`, `$`, and confirm it. Choose Yes or No to "Do you want to set a security question?" (`signup.page.html`).
6. Tap Next. `/add-address` opens with a map. Save the first address, tick "I have read and agree to the Terms & Conditions" (Save stays faded until ticked), and the account is created (`user/signup/`). The app opens `/home` (`add-address/add-address.page.html`, `completeSignup()`).

**Log in** (`/login-pin`)
1. "Have been here" opens `/login-pin` (`Login/login_pin/login_pin.page.ts`).
2. Enter a 10-digit mobile number (on Android the app can offer the number from the SIM if the user grants permission) and the 4-box password. Tap Login (`user/signin`).
3. If the account is already signed in elsewhere, a dialog says "Concurrent login detected. Proceeding will result in logging out all other active sessions." with Cancel or Proceed.
4. Success opens `/home`.

**Forgot password** (`/forget-password`, `Login/forgetPassword/forget-password.page.html`)
1. Choose Mobile or Email, get an OTP, or answer the security question instead (`user/forgot-password`, `user/forgotvalidOtp`, `user/forgotverifyemailotp`).
2. The app then opens `/reset-password` to set a new password. A separate Change Password tab exists under Edit Profile.

### 3.2 Book an audio consultation
1. Home -> Book Appointment -> Healthcare Services (`/secondDashboard`) -> Audio Consultation.
2. The app first checks `user/checkappointmentexists`. If the server says no, its message is shown and the flow stops (the exact rule is Not confirmed).
3. `/onlinedoctorList`: set location, pick specialities, search by name, filter (distance, languages, fees, experience, gender, state). Cards show Online, Busy or Offline. Only an Online, free doctor can be booked.
4. `/bookAudioConsultant`: choose who the appointment is for, add symptoms (optional, up to 4 images, voice note), review the fee table, optionally use the wallet, accept the audio call terms, then "Pay Now" (or "Book Appointment" if the wallet pays everything).
5. After booking, `/audioConsultantView` opens. The patient taps "Push To Call" to start the call in `/AudioCall` (guide).
6. After the call: a "satisfied?" prompt, then diagnosis, prescription and rating when completed (guide).

### 3.3 Book a video consultation
1. Same hub, Video Consultation, same `checkappointmentexists` check.
2. `/videoConsultantSearch`: same filters as audio, plus distance options including All India and state/city (guide).
3. `/bookVideoConsultant`: same form and payment as audio.
4. `/viewVideoConsultant`: "Push To Join" asks "audio or video call?", then `/VideoCall` opens.
5. After the call: satisfaction prompt, diagnosis, prescription, rating (guide).

### 3.4 Book a home visit
1. Hub -> Home-Visit Consultation -> `/search-doctor`.
2. Choose address (home, current location or map), pick a speciality, filter. Booking is blocked with "You Can Book Appointment within 50 kms." if the doctor is farther away (`homeVisit/search-doctor/search-doctor.page.ts`).
3. `/homevisitAppointment`: who it is for, symptoms (up to 4 images), fees, wallet, terms, "Pay Now".
4. `/homevisitappointmentlist` shows the request. It waits for the doctor to accept within a timer. After acceptance it shows ETA and a live route map, with "Push To Track" (`homeVisit/appointmentlist/appointmentlist.page.html`).
5. There is no date or time-slot picker in this flow: it is a request, not a scheduled slot (routes and guide). Not confirmed with the owner.

### 3.5 Book a nurse
1. Hub -> Nurse Consultation -> `/nurseCalendarView`.
2. Accordions in order: nurse type (Registered Nurse, Nurse Assistant, Basic Trained Nurse), category, services or a shift package (8, 12 or 24 hours), dates and times. At most 5 service groups or 5 shift packages can be chosen (`nurseCalendarView.ts`).
3. `/nurseSchedulePayment`: who it is for, symptoms (up to 4 images), charges, wallet, terms, "Pay Now".
4. The app returns to Home. The booking is then followed in `/viewNurseInstantAppointment`: "Assigning Nurse...", then nurse details, "Track Live" and a call button after acceptance (`viewNurseInstantAppointment.html`).
5. An "instant" nurse booking exists only when the patient starts from Favourites (`favoriteList/favoriteDoctors/favoriteDoctors.ts` -> `/nurseInstantAppointment`).

### 3.6 Book a physiotherapist
1. Hub -> Physiotherapist -> `/physiotherapistCalendarView`.
2. Pick a category and one or more dates. The list shows physiotherapists with status, fee, distance and filters.
3. "Availability" opens `/check-availability`: pick slots per date.
4. `/physio-booking`: preview, who it is for, symptoms (up to 4 images, voice note), fees, wallet, terms, "Pay Now".
5. `/viewPhysioAppointment`: after acceptance shows call, ETA and a "Track Live" button (`viewPhysioAppointment.html`). Chat opens on the appointment day (guide).

### 3.7 Order medicine (pharmacy)
1. Hub -> Pharmacy -> `/shopList`: pick a delivery address and a pharmacy. Shops show rating, Open/Closed, ETA, delivery fee and distance. A closed shop shows "Shop Closed." (guide).
2. `/pharmacyOrder`: choose who the order is for. Answer "Do you Have Prescription?".
   - No: type each medicine name and quantity.
   - Yes: upload front and back pages (camera, gallery or saved prescriptions), say whether all medicines are as in the prescription, add extra medicines if needed.
3. Also choose: "Medicines with different names but the same chemical composition?", delivery address, delivery time (Express within 2 hrs, Standard within 12 hrs), medicine availability ("Selected Pharmacy Only" or "Other Nearby Pharmacies"), special instructions, then tick the terms and tap "Place Order".
4. Track at `/orderStatusTracking` (Order Placed, Prescription Under Review, Medicines Being Prepared, Delivery Boy Assigned, In Transit, Out for Delivery, Delivered: `orderStatusTracking.ts`). "Track Live" opens once a driver is assigned.
5. When the order is out for delivery, `/orderViewDetails` ("Invoice Details") shows the bill per shop and "Pay Now" or wallet payment. A 4-digit verification code is shown for the patient to give to the delivery partner (`orderViewDetails.html`, `userData.medicalauthcode`).
6. After delivery: rate the driver and the shop. A return can be requested within 3 hours of delivery (`orderViewDetails.ts`, `returnWindowMs = 3 * 60 * 60 * 1000`). The return screen asks for a reason and 1 to 4 photos (guide).

### 3.8 Emergency (ambulance) request
1. Hub -> Emergency -> `/emergency-service` ("Emergency Appointment"). Confirm pickup address and answer "Do you need lifeline emergency ambulance support?" (Yes or No).
2. Choose: Any Nearby Hospital (auto-assigned), Select Hospital (pick from map), or Private Ambulance (`emergency-service.page.html`).
3. Hospital types: `/emergency-ambulance-map` shows hospitals and ambulances within a 5 km circle with Online or Busy status (guide). Private: `/private-ambulance` asks for pickup, drop-off, date and time, lists providers with a price and "Book". If none is found, it shows "No Ambulance Available" and call cards for **108** and **102** (`private-ambulance.page.html`).
4. `/emergency`: who it is for, symptoms (text, optional photo, video, voice note), emergency terms, then book. Private ambulance shows "Advance Fees (10%)" and "Pay 10% Now" (`emergency.page.html`). The two hospital types show no payment step (guide).
5. `/emergency-view` shows status. After acceptance: provider details, call, a live map, "Push To Track" (`emergency-view.page.html`). For private ambulance, "Pay Remaining Amount" appears when the driver reaches the pickup point, with Wallet, Wallet + Online, Online or Cash (`emergency-view.page.ts`).

### 3.9 Wallet
1. `/myWallet` shows "Wallet Balance" and "My Cash" ("Use for consultations & refunds") and a Wallet History with filters by date, type and Payment Mode (Online, Wallet, Payout) (`myWallet/myWallet.html`, `myWallet.ts`).
2. "How to use?" explains: balance rises through refunds, promotional credits, referral bonuses and overpayment adjustments. "Direct money addition to wallet is not available." Wallet can pay for audio, video, home visit, nurse and pharmacy orders (`myWallet.html`).
3. If the balance is above zero, "Withdraw Request" opens `/Redeem`: add a bank account or a UPI ID and request a payout. Options on screen: "Immediate" with a service charge, or "Within 3-4 Working Days" with no extra charge (`Redeem/redeem.html`). A pending withdrawal can be cancelled.

### 3.10 Live tracking
1. After a provider accepts a home visit, nurse, physiotherapy or ambulance booking (or a driver is assigned to a pharmacy order), the booking screen shows distance and ETA.
2. Home visit and emergency use an on-screen map with "Push To Track". Their "Track Live" buttons are hidden or commented out (`homeVisit/appointmentlist/appointmentlist.page.html`, `emergency-view/emergency-view.page.html`).
3. Nurse, physiotherapy and pharmacy screens show a "Track Live" button that opens `/live-tracking`: a map with "You", ETA and Distance, and "Live sharing has ended for this appointment." when over (`live-tracking/live-tracking.page.html`; `viewNurseInstantAppointment.html`, `viewPhysioAppointment.html`, `pharmacy/orderStatusTracking/orderStatusTracking.html`).
4. The page also mentions an Android notification with ETA, and says an iOS lock-screen widget "needs the Widget Extension" (developer wording, shown in the UI).

### 3.11 AI assistant
1. Home banner "AI Healthcare Assistant: Ask about symptoms or diseases, find the right care, and book an appointment." opens `/ai-assistant` (`dashboard/home.page.html`).
2. Type or speak a question (placeholder "Ask about symptoms or care"). Quick prompts exist for audio, video, clinic visit, home visit, nurse, physio and emergency (`ai-assistant.page.ts`).
3. Attach a lab report (image or PDF, up to 12 MB) to get a summary with flagged values, key points and "What should you do now?". Reports can be saved to "AIM Medical Reports" (`ai-assistant.page.html`).
4. The assistant can show doctor cards and booking buttons. Past conversations are listed.
5. It shows "This is not a diagnosis" and "please review with a clinician".

### 3.12 Support
1. Home menu -> Support opens `/Ticket`. Filter by date and status, or tap "New Ticket" (`Support/Ticket/ticket.page.html`).
2. `/createTicket`: title, subject, priority (Critical, High, Normal, Low), description, up to 4 images (`Support/createTicket/ticket-form.page.ts`).
3. `/ViewTicket` shows status, created and expected dates, a conversation thread and a 5-level rating (Worst to Excellent) (`Support/viewTicket/ticket-detail.page.html`).
4. A "?" icon on booking screens opens a ticket with the appointment ID filled in (guide).
5. No support phone number or email is written in the app code (searched). The Change Password screen says "contact support" without details.

---

## 4. Supported options found in code

**Consultation and service types** (hub tiles in `secondDashboard/secondDashboard.html`): Personal Consultation (clinic visit), Audio Consultation, Home-Visit Consultation, Video Consultation, Nurse Consultation, Physiotherapist, Pharmacy, Emergency. "Appointment For": Self, a family member, or Others (name, age, gender, mobile). The My Appointments type filter lists Personal, Audio, Video, Home Visit, Nurse and Emergency but not Physiotherapist (`my-appointments/my-appointments.page.ts`, `filterOptionsType`).

**Emergency types** (`emergency-service/emergency-service.page.ts`): Any Nearby Hospital (`any`), Select Hospital (`select`), Private Ambulance (`private`). The older commented-out popup in `dashboard/home.page.html` also offered Doctor and Nurse; it is not live.

**Specialities (names only).** The doctor speciality list is **not stored in the app**. It is loaded from the server (`user/getspecialization`, `secondDashboard/secondDashboard.ts`), so the real list is Not confirmed. Names found in code:
- Hard-coded quick chips: Cardiologist, Anesthesiology (`Patient/doctorHospitalList/doctorHospitalList.html`).
- Unused legacy list: Allergist, Cardiologist, Dermatologists, Physiatrists, Orthopedics, Pediatrician, Gynecologist (`Patient/viewappointmentInfo/viewappointmentInfo.ts`, no route).
- Nurse types: Registered Nurse, Nurse Assistant, Basic Trained Nurse (`nurseCalendarView.ts`). Nurse categories and services come from the server (`user/getnurseservices`). The only category name in code is "Basic Nursing Care". Image file names in `PAT/src/assets/` suggest services such as wound dressing, blood sample collection and bed-sore care, but this is Not confirmed.
- Physiotherapy categories (names in a sub-list map): Musculoskeletal Physiotherapy, Neurological Physiotherapy, Cardio-Respiratory Physiotherapy, Pediatric Physiotherapy, Geriatric Physiotherapy, Post-Operative Physiotherapy, Sports Physiotherapy, Rehabilitation Physiotherapy (`physiotherapistCalendarView.ts`, `getSelectedCategorySubcategories()`). The live list also comes from the server (`user/getphysiospecialization`).

**Payment methods**
- Online payment through Razorpay (`services/razorpay.service.ts`; screens listed in section 8). The card, UPI and net-banking options inside the Razorpay window are decided by the Razorpay account: Not confirmed.
- Wallet (full), and "Partial" (wallet first, rest online). Code values: `OnlinePayment`, `PartialPayment`, `FullWallet`.
- Cash: only for extra charges after a visit (home visit and nurse "incidental charges" dropdown) and for the remaining balance of a private ambulance ("Pay cash to driver").
- Clinic (Personal) consultation: no payment step in the app (guide).
- Pharmacy: paid after the shop issues the bill, when the order is out for delivery: wallet, online, or part of each (`pharmacy/orderViewDetails/orderViewDetails.ts`).
- Refund destination: wallet or original payment method (`refund-choice-modal/`: "Refund to wallet", "Refund to card/UPI").
- Withdrawal out of the wallet: bank account or UPI ID (`Redeem/redeem.html`).
- No other method (net banking list, COD for medicines, EMI, insurance) was found. Insurance: not found anywhere.

**Languages**
- App screens: English only. No translation library is installed (searched `package.json` and the code).
- Doctor language filter (23 options): Assamese, Bengali, Bodo, Dogri, English, Gujarati, Hindi, Kannada, Kashmiri, Konkani, Maithili, Malaiyalam (sic), Marathi, Meitei, Nepali, Odia, Punjabi, Sanskrit, Santali, Sindhi, Tamil, Telugu, Urdu (`telephoneCall/onlinedoctorList/onlinedoctorList.ts`, repeated in 6 other search files). This is a list of languages a doctor can be filtered by, not languages the app runs in. Which languages real doctors speak is Not confirmed.
- AI voice input uses English locales (`en-IN`, `en-US`) (`services/ai-speech.service.ts`).

**Appointment statuses** (values in code):
- Doctor, nurse, physiotherapist and audio/video: Pending, Accepted, Completed, Cancelled, CustomerCancelled (set after the patient cancels, shown as Cancelled), ReAssigned (shown as Cancelled, or "Time Out"), Rejected (shown as Declined for audio and video).
- Home visit badge text: Pending, Accepted, Preparing, On the Way, Doctor has arrived, In Progress, Completed, Cancelled, Timed Out (`shared/home-visit-status.util.ts`).
- Emergency: Pending, In Progress, Completed, Cancelled, Time Out (`shared/emergency-status.util.ts`).
- Clinic queue stages: WaitingRoom, EmergencyRoom, ConsultingRoom, DelayRoom, Present (guide).
- My Appointments status filter: Pending (includes In Progress), Completed, Cancelled (`my-appointments.page.ts`).

**Order (pharmacy) statuses** (`shared/pharmacy-order-view.util.ts`, `pharmacyOrderStatusLabel`): In Progress (covers Sent_To_Doctor, Approved, Inprogress, PartialCompleted, all medicines not available), Pending, Shop Time Decide, Ready To Pickup, Ready For Pickup (driver assigned), Out For Delivery, Delivered, Completed, Cancelled, CustomerCancelled, Rejected. Return orders: Return Pending, Return Driver Assigned, Return Completed, Return Cancelled. Tracking steps are listed in section 3.7.

**Document and upload requirements**
- Signup needs: name, date of birth (18+), gender, mobile with OTP, email, password, address, acceptance of terms. No ID proof, Aadhaar or PAN upload was found in the patient app (searched).
- Prescription, report and AI report uploads: image or PDF, maximum 12 MB each (`Patient/prescriptionList/prescriptionList.ts`, `Patient/reportList/reportList.ts`, `ai-assistant/ai-assistant.page.ts`).
- Booking symptom attachments: up to 4 images ("You Can Upload Maximum 4 Images Only") in audio, video, home visit, nurse and physio forms. Symptom text up to 500 characters (guide).
- Pharmacy: with a prescription, at least one image; without, each medicine needs a name and quantity (guide).
- Return of medicines: reason plus 1 to 4 photos (guide).
- Withdrawal: bank account or UPI details (`Redeem/redeem.html`). The wallet help text also says KYC is mandatory to add or use money and that full KYC is needed to withdraw. No KYC screen exists in the patient app, so this text is Not confirmed (section 8).

**Cities and areas supported**
- No list of served cities or zones exists in the app. Availability is decided by the server from the patient's address and the provider's service area. The address page says home-visit services "depend on your pincode and the service coverage area of available professionals" (`utils/address-terms.content.ts`).
- Address search is limited to India. For Tamil Nadu addresses the pincode must be exactly 6 digits (`PAT/src/providers/helper.ts`, `zipcodevalid`).
- Country and state lists come from the server (`user/getcountycode`) and a built-in list of Indian states and territories (`PAT/src/providers/data.service.ts`).
- Launch cities: Not confirmed.

**Limits and rules visible to users**
- Age 18 or over to register.
- OTP: 4 digits, 60 seconds, 3 wrong tries, 3 OTP requests.
- Password: exactly 4 characters with at least one of `@`, `#`, `$` (signup).
- One active login: a new login logs out other sessions.
- Audio and video: only Online, non-busy doctors can be booked. A pre-booking check can block a new booking (rule Not confirmed).
- Home visit: doctor must be within 50 km ("You Can Book Appointment within 50 kms."). Distance filter slider 5 to 50 km.
- Clinic booking: dates from today to 7 days ahead (`Patient/doctorHospitalList/doctorHospitalList.ts`). "Browse by Hospital" is greyed out as "Coming soon" (`Patient/searchDoctorHospital/searchDoctorHospital.html`).
- Nurse: up to 5 service groups or 5 shift packages per booking. Shifts of 8, 12 or 24 hours. Booking window from the server, code fallback 15 days.
- Physiotherapy: booking window from the server (code fallback is 1 day, different from nurse). Distance choices 5, 10, 25, 50 km (guide).
- Pharmacy: Express within 2 hrs or Standard within 12 hrs. Return only within 3 hours after delivery, after paying.
- Refund and cancellation rules: the app shows percentages (for example 100%, 70%, 75%, 50%) and timers, but they come from server config, differ between screens, and I did not verify them. Do not publish any refund percentage or timer (section 8).
- Fees: the patient sees consultation fee plus a service charge and GST, both percentages from server config (guide). No fee amount is in the code. Delivery cost and ambulance fares come from the server.

---

## 5. The 7 services: present in the app?

| Service | In app? | Proof | Gaps or partial parts |
|---|---|---|---|
| **Audio Consultation** | **Yes** | Tile "Audio Consultation" (`secondDashboard/secondDashboard.html`). Routes `onlinedoctorList`, `bookAudioConsultant`, `audioConsultantView`, `AudioCall`. | Instant call only, no scheduled slot. No reschedule (guide). A pre-booking check can block booking when another audio or video appointment exists (rule Not confirmed). |
| **Video Consultation** | **Yes** | Tile "Video Consultation". Routes `videoConsultantSearch`, `bookVideoConsultant`, `viewVideoConsultant`, `VideoCall`. | Instant call only. Old call screens `videoCallold/` and `videoCall/Room`, `videoCall/confrence` are not part of the flow (guide). |
| **Home-Visit Consultation** | **Yes** | Tile "Home-Visit Consultation". Routes `search-doctor`, `homevisitAppointment`, `homevisitappointmentlist`. | Request-style: no date or time-slot picker. The "Track Live" button is hidden, the in-page map with "Push To Track" is used. |
| **Nurse Consultation** | **Yes (main flow), partly polished** | Tile "Nurse Consultation". Routes `nurseCalendarView`, `nurseSchedulePayment`, `viewNurseInstantAppointment`. | Instant nurse booking only through Favourites. Older nurse pages (`nurseList`, `nurseDutyTime`, `selectNurseTimeSlot`, `nurseFavCalendarView`, `viewnurseMap`, `viewnurseappointment`, `viewnurseappointmentdetails`, `booknursingAppointment`) are routed or present but not entered from the main flow. No confirmation screen after booking (returns to Home). The guide notes `nurseInfo` may not be set in the calendar flow (possible bug). |
| **Physiotherapist** | **Yes** | Tile "Physiotherapist". Routes `physiotherapistCalendarView`, `check-availability`, `physio-booking`, `viewPhysioAppointment`. | Home sessions only: no clinic option, no package or session-count choice, no reschedule (guide). `physio-doctors-list` is a legacy route. Not in the My Appointments type filter. |
| **Emergency** | **Yes, ambulance only** | Tile "Emergency". Routes `emergency-service`, `emergency-ambulance-map`, `private-ambulance`, `emergency`, `emergency-view`. | No emergency doctor or nurse option is live (old popup is commented out). Hospital-type requests have no payment. Private ambulance takes a 10% advance. The 24/7 and "trained paramedic" wording is in-app copy only (section 7). 108 and 102 call cards appear only when no private ambulance is found. |
| **Pharmacy** | **Yes, order-based** | Tile "Pharmacy". Routes `shopList`, `pharmacyOrder`, `orderStatusTracking`, `orderViewDetails`, `deliveryDocument`, `orderReturnViewDetails`, `orderHistoryList`. | No medicine catalogue, cart or search: the patient types medicine names or uploads a prescription, then the shop prepares a bill. No quote accept or reject screen, no reorder, no invoice download (guide). `pharmacyViewMap` is a stub and `pharmacyDashboard` and `orderList` are not linked from current navigation. |

**Extra things in the app that are not among the 7:** clinic (Personal) consultation, AI Healthcare Assistant, wallet and withdrawal, support tickets, medical-report library.

**Not found in the patient app:** insurance, lab test booking, health packages or subscriptions, a patient-facing privacy policy screen, in-app language choice, video consultation scheduling, wallet top-up by the patient, and an "emergency doctor" request.

---

## 6. Screens worth showing as website screenshots (10)

"Needs demo account" means the screen shows a name, address, balance, doctors or orders that must come from a test account with fake data, never a real user.

| # | Screen | Route | Component file | Personal data? |
|---|---|---|---|---|
| 1 | Healthcare Services hub (all 8 tiles) | `/secondDashboard` | `secondDashboard/secondDashboard.ts` + `.html` | No. Best single screenshot of the service range. |
| 2 | Login | `/login-pin` | `Login/login_pin/login_pin.page.ts` + `.html` | No, if the number box is empty. The app can prefill the SIM number: use an emulator without a SIM. |
| 3 | Home with appointment stamp and AI banner | `/home` | `dashboard/home.page.ts` + `.html` | **Yes: needs demo account** (user name, avatar, running appointments). |
| 4 | Audio doctor list (Online and Busy cards, filters) | `/onlinedoctorList` | `telephoneCall/onlinedoctorList/onlinedoctorList.ts` | **Yes: needs demo account** (doctor names, photos, the patient's address). Use fictional doctor records. |
| 5 | Nurse booking (nurse type, services, shifts) | `/nurseCalendarView` | `nurseAppointment/nurseCalendarView/nurseCalendarView.ts` | **Yes: needs demo account** (address box). Service list comes from the server. |
| 6 | Physiotherapy categories and list | `/physiotherapistCalendarView` | `physiotherapistAppointment/physiotherapistCalendarView/physiotherapistCalendarView.ts` | **Yes: needs demo account** (address, provider names). |
| 7 | Pharmacy order form (prescription yes/no, delivery speed) | `/pharmacyOrder` | `pharmacy/pharmacyOrder/pharmacyOrder.ts` | **Yes: needs demo account** (shop name, delivery address, patient name). |
| 8 | Order tracking steps | `/orderStatusTracking` | `pharmacy/orderStatusTracking/orderStatusTracking.ts` | **Yes: needs demo account** (order number, shop and driver). |
| 9 | Emergency: choose ambulance type | `/emergency-service` | `emergency-service/emergency-service.page.ts` | **Yes: needs demo account** (pickup address). Crop the address row. |
| 10 | AI Healthcare Assistant chat | `/ai-assistant` | `ai-assistant/ai-assistant.page.ts` + `.html` | **Yes: needs demo account** (typed questions, any uploaded report). Use made-up questions and a sample report. Answer quality is not guaranteed (section 8). |

Good alternates: `/myWallet` (`myWallet/myWallet.ts`, shows balance and history, needs demo data), `/signup` (`Registration/Owner/personalDetails/signup.page.ts`, empty form, no personal data), `/live-tracking` (`live-tracking/live-tracking.page.ts`, needs an active demo booking).

**Do not screenshot:** the commented-out popup in `dashboard/home.page.html` (hard-coded personal data), any screen with the Razorpay test window, and `/companyClause` until the policy text is approved.

---

## 7. Trust and safety points visible in code

**Safe to claim (they describe features that exist in code, not outcomes):**
- Mobile number verified with a one-time code at signup, with limits on tries (`signup.page.ts`).
- Password login, and password recovery by OTP (mobile or email) or a security question (`Login/forgetPassword/forget-password.page.html`).
- A new login logs out other sessions, with a warning first (`Login/login_pin/login_pin.page.ts`, "Concurrent login detected").
- Terms and Conditions must be accepted at signup (`add-address/add-address.page.html`) and before each booking (checkbox on booking screens, guide).
- Doctor and shop cards show registration numbers (doctor popups, and "Reg. No" on pharmacy shop cards: `pharmacy/shopList/shopList.html`, `pharmacy/pharmacyOrder/pharmacyOrder.html`). Say "profiles show the provider's registration number" only after the owner confirms the data is filled in.
- Ratings and feedback after completed services (rate popups on doctor, nurse, physio, emergency and pharmacy screens).
- Online payments go through Razorpay checkout (`services/razorpay.service.ts`). Say this only after the owner confirms live keys (see section 8).
- Choice of refund destination (wallet or original payment method) when a full refund applies (`refund-choice-modal/`). Do not quote percentages.
- Pharmacy delivery code: a 4-digit verification code is shown to the patient for handover, and the delivery partner's name, vehicle and rating are shown (`pharmacy/orderViewDetails/orderViewDetails.html`, `pharmacy/deliveryDocument/`).
- Live ETA and map for accepted home visits, nurse, physiotherapy and ambulance bookings (section 3.10).
- Support tickets with a conversation thread and a rating (`Support/`).
- AI assistant shows "This is not a diagnosis" and tells users to review with a clinician (`ai-assistant/ai-assistant.page.html`).
- Appointment, prescription and report history in one place (`my-appointments/`, `Patient/prescriptionList/`).

**In-app wording that exists but should NOT go on the website until the owner approves it:**
- "All your prescriptions stored securely in one place" and "Meet your doctor through a secure video call" (`dashboard/home.page.ts`, `tourSteps`). No security design is shown in the patient code.
- "Your address is stored securely and is never sold to third parties" and "Healthcare professionals are not permitted to use your address for any purpose other than your appointment" (`utils/address-terms.content.ts`). The file calls itself "Placeholder Terms & Conditions" and is dated "Last updated: October 2026". It is shown when the server has no address policy.
- "Patient confidentiality and medical privacy will be maintained" and "All emergency service providers follow medical guidelines and safety protocols" (`emergency/emergency.page.html`, lines near 954 to 959).
- "Your personal and medical information is kept confidential as per our Privacy Policy" (`homeVisit/appointmentlist/appointmentlist.page.ts`). No Privacy Policy screen exists in the patient app.
- "Available 24/7 with trained paramedic staff on board", "Premium ambulance with advanced life support equipment" (`emergency-service/emergency-service.page.html`).
- "Consult our qualified doctors" (`onboarding-tour/onboarding-tour.page.html`, a screen that is never opened).

**Not found, so do not claim:** "verified doctors" (no such text or badge in the patient app; doctor checks would be in the Doctor app or Admin and were not examined here), HIPAA, ISO, encryption statements, insurance cover, an accreditation, or response-time promises.

---

## 8. Needs owner confirmation

Every item below could not be verified from the code.

**Business facts**
1. Which of the 7 services are live today, and in which cities or zones. The app has no coverage list.
2. The real speciality list, nurse categories and services, and physiotherapy categories (all loaded from the server).
3. Which languages real doctors speak, and whether the app will get an in-app language option.
4. Whether doctors, nurses, physios and shops are verified before going live, and what that check is (needed before "verified" can be used).
5. Whether "24/7" and the ambulance wording ("trained paramedic staff", "advanced life support equipment") can be used publicly.
6. Whether hospital-type emergency requests are really free for the patient, or paid later. The emergency T&C says "Payment will be processed after successful completion", while private ambulance takes a 10% advance.
7. Whether the AI assistant will be advertised. A regression report in `PAT/docs/` lists answer-quality problems (for example doctor search often returning no providers, and wrong speciality routing). Its rules and the exact data it sends or stores are Not confirmed.
8. Insurance, lab tests and subscriptions: not in the app. Confirm they are not planned for the website either.
9. The exact "pre-booking check" that can block audio and video bookings (`user/checkappointmentexists`).
10. Whether the nurse "instant" booking (only from Favourites) is meant to be public.
11. Whether home visit is truly "request only" (no time-slot choice) as the code suggests.

**Money**
12. Live payment keys. A Razorpay **test** key is hard-coded in 16 files and no live key is in the code: `app.component.ts`, `services/validation.service.ts`, `Notifications/Notifications.page.ts`, `telephoneCall/bookAudioConsultant/`, `videoConsultant/bookVideoConsultant/`, `homeVisit/homevisitAppointment/`, `homeVisit/appointmentlist/`, `nurseAppointment/nurseSchedulePayment/`, `nurseAppointment/nurseInstantAppointment/`, `nurseAppointment/booknursingAppointment/`, `nurseAppointment/viewNurseInstantAppointment/`, `physio-booking/`, `physiotherapistAppointment/viewPhysioAppointment/`, `pharmacy/orderViewDetails/`, `emergency/`, `emergency-view/`. Confirm the production build uses live keys before the website says anything about payments.
13. Which payment options Razorpay shows (cards, UPI, net banking, wallets).
14. Fees. No fee, service-charge percentage or GST percentage is fixed in code (server config). Delivery fees and ambulance fares are also server-driven.
15. Refund and cancellation rules. The app shows 100%, 70%, 75% and 50% in different places. The guide notes that the home-visit popup says "penalty" where settlement treats the number as a refund, that nurse and physio wording differ across screens, and that the emergency "50% after travel starts" appears only in the terms text. The refund time shown is "3-4 working days" (`app.component.ts`, `myWallet/myWallet.ts`). Agree one rule per service before publishing anything.
16. Wallet help text (`myWallet/myWallet.html`) mentions KYC, cashback, referral bonuses, "Payments to online merchants" and "Wallet is enable by the merchant". These look like generic wallet text. Confirm what is real. The same page says direct top-up is not available.
17. Withdrawal times and charge. The main screen says "Immediate" with a service charge, or 3-4 working days free. An older block in `Redeem/redeem.html` says "within 24 hours". Confirm which is current and the charge amount.

**Legal and privacy**
18. A patient Privacy Policy and Terms: the in-app General Policy text comes from the server (`/companyClause`) and could not be read from code. There is no privacy policy screen.
19. Legal approval of the placeholder address terms (`utils/address-terms.content.ts`), and the hard-coded home-visit, emergency and pharmacy terms.
20. How the OTP is handled. In `signup.page.ts`, `chekOTP = data.data?.otp` suggests the server may send the OTP back to the app in the API reply. It is not used to check the code (the check calls `user/validOtp`), but confirm with the backend owner.
21. Medical-data handling claims (storage location, retention, encryption) for prescriptions, reports and AI uploads.

**Branding and content**
22. Public product name. Config says "Healthcare", login shows the AIM logo, splash says "Health Care Clinic Platform" (screen not reached), `README.md` says "pet_hub", and some leftovers come from a pet app: `assets/bg/pawprint-1.svg` on `/auth`, `pets/getcities` in `PAT/src/providers/data.service.ts`. Confirm the brand, and whether the pawprint art on `/auth` is still wanted.
23. App store links and download counts: not in the code. (Placeholders only on the website.)
24. Whether `onboarding-tour`, `splash` and `app-permissions` are meant to be used. They are routed but no code navigates to them. Their text is placeholder (the permission descriptions all repeat one medicine-information sentence).
25. Whether the guide's "Track Live" status is current. In code, home visit and emergency hide the button, while nurse, physio and pharmacy show it.
26. Whether receptionist and agency screens are shipped to patients, or only to special accounts.
27. Support contact details (phone, email, hours): none in the app.

---

## 9. Risky or surprising findings

- **Personal data in source:** hard-coded AIM ID, email and street address in `dashboard/home.page.html` and `.bak` (inside a comment). Remove before any code is shared. `PAT/docs/AI_ASSISTANT_REGRESSION_TEST_REPORT.md` holds a test patient ID, a mobile number and a server address.
- **Payments look like test mode** in this branch (16 files with a test key and none with a live key).
- **Case-sensitive import paths:** `app-routing.module.ts` loads `./patient/reception-appointment-list`, `./patient/receptionshedule` and `./receptionist/view-apt`, but the folders are `Patient/` and `Receptionist/`. This builds on macOS but is likely to fail on Linux build servers.
- **Dead and legacy code:** `home.page.html.bak`, `physiotherapistCalendarView.html.bak`, `Patient/viewappointmentInfo/`, `videoCallold/`, and several unreachable nurse screens.
- **Consistency gaps:** clinic booking shows home-visit style cancellation text (guide); the nurse refund note is hard-coded in one place and config-driven in another.
- **Developer text shown to users:** `live-tracking.page.html` mentions "iOS Blinkit-style lock widget needs the Widget Extension".
