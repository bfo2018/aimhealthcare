# Owner confirmation: franchise section wording

Open questions that affect the public franchise pages (`/franchise`, `/franchise/how-it-works`, `/franchise/faq`). All copy lives in `lib/franchise-content.ts`, so each answer below is a one-line change there.

Source of the facts: `docs/content-audit/01-franchise-bidding.md`. Item numbers in brackets (for example [audit 9.4]) point to its section 9.

**Rules already applied to the copy:** no rupee amounts, percentages, earnings, payback or investment ranges; no "guaranteed" or "passive income"; no "agreement" or "contract" (the pages say "accept the Terms & Conditions on the bidding platform"); no mention of auto-extend; fees are described by structure only.

Please mark each item **Approved**, **Change to: …**, or **Remove**.

---

## A. Access and getting started

1. **How does a new person get an AIM ID?** The bidding platform has no self-registration: login needs an existing AIM ID or a registered mobile number [audit 1, 9.3]. The pages say "Register on the bidding platform" (your CTA wording) and "Sign in with your AIM ID or registered mobile number". A visitor with no AIM ID has no clear next step. Should the pages explain how to get one, or should the CTA wording change to "Sign in"?
   - Used in: hero CTA, final CTA, FAQ "How do I get started?", timeline step 1.
2. **What is the bidding platform's public address?** `NEXT_PUBLIC_BIDDING_URL` is a placeholder. Until it is set, the CTA goes to `/contact` and the label still says "Register on the bidding platform".
3. **Franchise support contact.** No support phone or email was found for franchise enquiries [audit 9.22]. The FAQ points to the bidding platform's support option and the contact page, which still shows placeholders.
4. **Does a separate franchise agreement exist** beyond ticking the Terms & Conditions on the application form? [audit 9.4] The pages only say "accept the Terms & Conditions on the bidding platform". If a separate document exists, the wording needs to change.

## B. Eligibility and who it is for

5. **Eligibility wording.** Used: "Graduate preferred, 1-3 years of experience" (your wording), plus "in sales, healthcare or local business" and "Strong communication is essential" (both from the audit's safe list) in the FAQ. Is this the final line? The Eligibility doc also mentions an application review step that the code does not enforce [audit 9.14]; the pages do **not** promise a review or approval.
6. **The four profile one-liners are our own wording**, not from the docs (the docs only name the four profiles):
   - Healthcare professionals: "You know local care and the people who deliver it."
   - Entrepreneurs: "You like building something and leading a team."
   - Medical representatives: "You already work with doctors and pharmacies."
   - Local business owners: "You're established in your community."

## C. Benefits wording

7. **"Zone-exclusive territory": "Each zone has one franchise partner. Win it, and it's yours to run."** The audit says "zone-exclusive earnings … from services delivered in your allocated zone" is safe, but "one franchise partner per zone" and "yours to run" are our phrasing. Is the exclusivity statement accurate and legally acceptable as written?
8. **"A franchise login on AIM admin": "Your own login on AIM admin to run your zone."** What can a franchise partner actually do on AIM admin? "Run your zone" is deliberately vague; the admin app has a franchiser section, but its capabilities were not audited.
9. **"AIM-managed platform and apps": "AIM looks after the platform and the patient, doctor, pharmacy and driver apps."** Confirm AIM (not the franchise partner) maintains all four apps and the platform.
10. **"Seven healthcare services to your area" (hero) and "AIM's seven services … audio, video and home-visit consultation, nurse consultation, physiotherapist, emergency and pharmacy" (FAQ).** Confirm a franchise zone covers all seven. The Product Demo doc lists eight (it adds Personal Consultation) [audit 9.2]; we kept the seven from the website brief.

## D. Process wording

11. **Order of steps.** Registration is shown as paid at the first zone checkout, then zones and deposit, then bidding, winning payment, then the AIM subscription [audit 2, steps 5-12]. The `/franchise` summary merges registration into "Choose your zones" (five steps); `/franchise/how-it-works` shows it separately (six steps, as you specified). Confirm both are acceptable.
12. **"Registration is a one-time step."** From the audit's safe list ("one-time registration"). We deliberately do **not** say it is non-refundable, because the audit marks refund rules as legal text.
13. **"You can select one or more zones. A refundable deposit applies to each zone you join."** Based on the zone-selection flow and per-zone deposit [audit 2, steps 6 and 8]. Confirm.
14. **"Each new bid must beat the current highest bid."** True in code. The minimum increment differs between settings (1000, 25000, fallback 1000) [audit 9.11], so no amount is quoted. Confirm no amount should be shown.
15. **"Filter by state, city and area."** Describes the Select Zones screen. Confirm that screen is staying as is.
16. **Payment window.** The pages say "within the payment window shown on the bidding platform" and give no number of days or hours [audit 9.10]. Confirm that is acceptable, or tell us the public wording (days or hours).
17. **Subscription.** Step 6 says "Subscribe on AIM admin" with no plans or prices, because the docs and code disagree [audit 9.6]. Confirm the subscription is still bought on AIM admin after the winning payment.
18. **"Your franchise login on AIM admin" as the need for step 6.** Confirm the login exists by that point (and how it is issued).
19. **Step 1 "what you need":** "Your AIM ID or registered mobile number, plus your ID proof and address details." Taken from the application form fields [audit 2, step 2]. Confirm the list is still right.

## E. Deposit, refunds and what happens if you do not win

20. **"Your deposit is refundable. The Terms & Conditions on the bidding platform explain how refunds work."** (FAQ "What happens if I don't win?") The docs say the deposit is refunded to the wallet if you lose or never bid, and applied to the winning amount if you win, but the audit flags refund rules as legal text [audit 3.3, 9.17]. Is it acceptable to say "refundable" publicly, and should it say anything more (for example, "to your wallet")?
21. **"If payment isn't completed in time, the zone may be offered to another bidder."** The audit lists "unpaid wins can be re-assigned" as safe in general terms. We do **not** mention forfeiting the deposit [audit 9.17] or the re-assign ladder. Confirm.
22. **"The refundable per-zone deposit lets you take part in that zone's auction. Paying it does not place a bid for you."** Both phrases come from the audit's safe list. Confirm.
23. **The deposit's treatment when you win** (applied to the winning amount) and GST on the deposit [audit 9.12] are not mentioned anywhere. Confirm they should stay off the public pages.
24. **Wallet.** The pages do not mention the wallet or that it cannot pay the winning settlement [audit 9.13].

## F. Fees line (your wording)

25. **"Registration, a refundable per-zone deposit, and the winning-bid settlement are shown clearly on the bidding platform before you pay."** Used on `/franchise`, the how-it-works closing section and the FAQ. It says the fees are "shown clearly … before you pay". Please confirm that is true for all three payments in the live platform (registration and deposit at checkout; winning settlement in the payment dialog).

## G. Things deliberately left out (confirm they stay out)

- Any amount, GST figure, percentage, subscription price, payback, earnings split or investment range [audit 3.2, 7, 9.6-9.8].
- Surrender or release of a zone and any credit on release [audit 9.16].
- Auto-extend of auctions [audit 9.15].
- Counts of zones, cities, states or franchise partners, and any live zone list or auction calendar [audit 9.18, 9.23].
- Market-size or growth claims from the Product Demo [audit 9.21].
- Installment or partial payment plans [audit 9.9].

## H. Site and SEO

26. **JSON-LD.** Only `BreadcrumbList` on all three pages and `FAQPage` on `/franchise/faq` (built from the FAQ answers above, so any wording change flows into it). No ratings, prices or `Offer` data. Confirm the FAQ answers are suitable to appear as structured data.
27. **Brand name.** The site uses "AIM" and "All India Medic". The bidding app's Product Demo says "All India Medicos" [audit 9.1]. Confirm "All India Medic" (the pages here use only "AIM").
28. **Navigation.** "Franchise" was added to the main navigation and the footer's Company column. Confirm that a top-level nav item is wanted for this page, and whether a public site should link to a franchise opportunity from the patient-facing navigation.

---

## Claims removed from the website, pending confirmation

Source: `docs/content-audit/02-patient-app.md` (Patient app audit). The public copy now describes only what the Patient app screens do. Everything below was taken off the site or softened until the owner confirms it. Audit section numbers are in brackets. To bring a claim back, change the one line in `lib/data.ts`.

Please mark each item **Approved to publish**, **Change to: …** or **Keep off**.

### Kept off the website (some were in the earlier copy, see the next table)

| Claim | Reason |
|---|---|
| "24/7" availability, "trained paramedic staff", "advanced life support" | In-app emergency copy only; owner has not approved it for public use [audit 7, 8.5] |
| "Verified doctors", "certified", "qualified", "licensed" | No such text or badge in the Patient app; any check would sit in the Doctor app or Admin and was not examined [audit 7, 8.4] |
| Refund or cancellation percentages and timers | The app shows 100%, 70%, 75% and 50% in different places, from server config, unverified [audit 4, 8.15] |
| Cashback, referral bonuses, promotional credits | Generic wallet help text; not confirmed as real [audit 8.16] |
| AI Healthcare Assistant | Exists in the app, but answer quality problems are on record and its data handling is not confirmed [audit 8.7] |
| Speciality lists, nurse category and service lists | Loaded from the server; the real lists are not confirmed [audit 4, 8.2] |
| Language claims (doctor languages, app languages) | App screens are English only; which languages real doctors speak is not confirmed [audit 4, 8.3] |
| City, zone or coverage claims, and the 50 km home-visit limit | The app has no coverage list; availability is decided by the server [audit 4, 8.1] |
| Delivery times (Express within 2 hrs, Standard within 12 hrs) | In-app options only; no promise made on the website [audit 4] |
| Fees, service charge, GST, ambulance fares, the 10% private-ambulance advance, withdrawal charge | Server-driven or unresolved [audit 8.6, 8.14, 8.17] |
| Medicine returns within 3 hours of delivery | Rule not agreed for public use [audit 3.7] |
| Insurance, lab tests, subscriptions | Not in the app [audit 5] |

### Removed or softened from copy that was on the site

| Where | Before | After | Reason |
|---|---|---|---|
| Audio, Video | "Pick a time", "Book a slot", booking-style wording | Instant call with an online doctor; no appointment time | Audio and video are instant calls, with no scheduled slot [audit 3.2, 3.3, 5] |
| Audio | "Voice call with a verified doctor" | "Instant call with an online doctor" | "Verified" is not shown anywhere [audit 7] |
| Audio | "Works on low-bandwidth connections", "Areas with limited internet" | Removed | No evidence in code |
| Audio | "Digital prescription after the call", "receive your prescription" | Removed | The prescription is only mentioned in the app's own guide, not re-checked; owner asked for this to go |
| Audio, Video | "Choose a doctor or specialty", "Choose a doctor by specialty" | "Pick a doctor who is online" | Speciality list is server-driven [audit 4] |
| Audio | "Discussing test results" | Removed | Not a feature in the app |
| Video | "Secure HD video visits", "Share reports and images during the call", "Easy follow-up bookings" | Removed | Not shown in the audit; "secure" is an unapproved security claim [audit 7] |
| Home visit | "Preferred time", "Schedule for a time that suits you" | Request at your address; no time to pick | Request-style flow, no time picker [audit 3.4, 5] |
| Home visit | "In-person examination and diagnosis", "Prescription and care plan on the spot" | Removed | Outcome claims, not in the audit |
| Home visit | "Ideal for elderly patients and limited mobility" | "Care at your own address", "When you would rather not travel" | Suitability claim not in the audit |
| Nurse | "Qualified, verified nurses", "Trained nurses" | Removed | No verification text in the app [audit 7] |
| Nurse | "Injections, dressings, vitals, post-surgery care", "remote consultation" | "Choose the type of nurse and the care you need" | The service list is server-driven; no remote option exists [audit 4] |
| Nurse | Matched with a nurse | Calendar booking, payment, then confirmation when a nurse accepts | Nurse is a scheduled booking [audit 3.5] |
| Physiotherapist | "Licensed", assessment and personalised exercise plan, progress tracking, "sessions at home or online" | Home sessions only; categories and dates; check available times | Home only, no online option [audit 5] |
| Emergency | "One tap", "nearest available support" | Ambulance request from a nearby hospital or a private provider | Ambulance only; the flow has several steps [audit 3.8, 5] |
| Emergency | "Notify your emergency contacts", "Add emergency contacts" | Removed | No emergency-contact feature in the Patient app |
| Emergency | "Guidance while help is on the way", "Follow the guidance shown" | Removed | Not a feature |
| Emergency | "Share your live location in one tap" | "Confirm your pickup address" | Not a one-tap flow |
| Emergency | "AIM works alongside emergency services … faster and clearer" | "Complements, and never replaces, your local emergency number" | Speed and partnership claims unsupported |
| Emergency | "Free to call from most phones" | Removed | Claim about the local number, not checked |
| Emergency | "Sudden illness or injury", "Accidents" as best-for | "Needing an ambulance" | There is no emergency doctor or nurse option [audit 5] |
| Pharmacy | "Search for medicines", "Search by name" | Upload a prescription or type medicine names | No catalogue, cart or search [audit 5] |
| Pharmacy | "Easy reordering", "Can I reorder?", "previous orders are saved" | Removed | No reorder feature [audit 5] |
| Pharmacy | "Pick pharmacies that have your medicines available" | Pick a nearby partner pharmacy | Availability is not shown up front |
| Pharmacy | "The app will tell you when a prescription is needed" | "The app asks whether you have a prescription" | The app asks the question; it does not decide [audit 3.7] |
| Pharmacy | "Payment option shown at checkout once confirmed" | Pay the bill when the order is out for delivery | Payment happens at delivery stage [audit 3.7, 4] |
| Pharmacy | "How long will delivery take?" | "Can I track my order?" | No delivery-time promise |
| Pharmacy | "Trusted pharmacies" | "Nearby partner pharmacies" | "Trusted" is unsupported |
| Pharmacy | "Pharmacy accepts" step | "Pharmacy prepares" (reviews, prepares, issues the bill) | Matches the app's order statuses [audit 3.7] |
| Home page testimonials (samples) | "Get the prescription in the app", "see exactly when they will arrive", "emergency button one tap away" | Rewritten to match the flows | Same reasons as above; still marked as sample testimonials |
| Hero phone mockup | "Search doctors, medicines…", "Upcoming, Today 10:30 AM" video call, "Emergency help" | "Search for a doctor", "Doctor online, ready to join", "Request an ambulance" | No medicine search; video calls are instant |
| Patient app features | "Reminders for appointments and medicines", "Health records", "One-tap emergency request" | The top features from audit section 2 (AI assistant left out) | Reminders are not in the audit [audit 2] |
| About page | "Respect for your privacy", "uncertain deliveries", "work together in real time" | Plain wording without those claims | Privacy statements are not approved; no Privacy Policy screen exists [audit 7, 8.18] |
| Pharmacy Shop app | "View prescriptions securely" | "View the prescriptions patients upload" | Unapproved "secure" wording [audit 7] |

### Published, but please confirm

- **Home visit is request-only (no time picker)** [audit 8.11] and **nurse booking uses a calendar with confirmation when a nurse accepts** [audit 3.5].
- **The 8 physiotherapy categories** shown on `/services` (Musculoskeletal, Neurological, Cardio-Respiratory, Pediatric, Geriatric, Post-Operative, Sports, Rehabilitation). The live list comes from the server [audit 4].
- **"Pay online or from your wallet"** and **"pay the bill when the order is out for delivery"**. The code uses a test payment key in this branch [audit 8.12, 9].
- **The 4-digit code** the patient shares with the delivery partner [audit 7].
- **"Longer nursing shifts"** (the app offers 8, 12 or 24 hour packages) [audit 4].
- **Sign-up wording**: one-time code (OTP) on the mobile number, address saved, Terms & Conditions accepted [audit 3.1].
- **Support tickets** (create a ticket, follow replies, rate the help) [audit 3.12].

### Still unverified (outside the Patient audit)

- Doctor, Pharmacy Shop and Driver app feature lists, and the doctor and pharmacy sample testimonials. They need their own audits. The home page Doctor app tab now uses only the safe claims listed in J4 below.
- The home page "AIM in numbers" figures. They are sample numbers, clearly labelled as such, and must be replaced or removed before launch.

---

## Service story animations (`/services` and the home page service cards)

Source: `lib/service-stories.ts`. The animated scenes follow the corrected "How it works" steps in `lib/data.ts` exactly (a scene only points at a step by number, it carries no wording of its own). Scenes contain no text, prices, percentages, times, ratings or "verified/certified" wording.

Please mark each item **Approved**, **Change to: …** or **Keep off**.

**Prescription scenes: confirmed and switched on.** Source: `docs/content-audit/06-prescription-flow.md` (sections 1, 2 and 4.2). The audit confirms that in Audio, Video and Home-Visit the doctor writes the prescription in the Doctor app and the patient receives and views it in the Patient app. Audio, Video and Home-Visit now have two extra steps ("Your doctor writes a prescription in the app" and "You receive it in the app and can view it") and three extra scenes (the doctor writes on a prescription sheet, the sheet slides to the patient's phone, the patient views it). Nurse and Physiotherapist have **no** prescription scene (the audit says they only write a diagnosis). The scenes do not mention sharing to a pharmacy, downloads or PDFs. Switch: `prescriptionScenesEnabled` in `lib/service-stories.ts`.

1. **Home-Visit "doctor arrives" scene.** The doctor is shown reaching the patient's door after the live map. The app has a status "Doctor has arrived" for home visits [audit 4], but please confirm it is fine to show the arrival.
2. **Nurse and physiotherapist "arrives" / "home session" scenes.** The app shows a live map and details after acceptance [audit 3.5, 3.6]; the arrival and the physiotherapy home session at the end are illustrations of what follows, not app screens. Confirm they may stay.
3. **Pharmacy "pharmacist accepts and prepares the bag" and "driver hands over the bag" scenes.** They illustrate the order statuses "Medicines Being Prepared" and "Delivered" [audit 3.7]. The pharmacy accepts the order only after it is placed; the scene is shown under the last step ("Track the order and pay the bill…"). Confirm.
4. **Illustrated people.** The patient, doctor, nurse, physiotherapist, pharmacist and driver are original cartoon characters, not real staff, and they carry no uniform text or badges. Confirm the style is acceptable for the brand.

### Pharmacy order sequence: checked against the Patient app code

The order of the Pharmacy steps on `/services` was compared with the Patient app source (read-only; no `.env`, `capacitor.config.ts` or keys were opened). **The earlier steps had the first two actions the wrong way round, so they were corrected.**

What the app code does, in order:

1. **Choose a pharmacy first.** The Pharmacy tile opens the shop list (`pharmacy/shopList/shopList.ts`). Tapping a shop (`ClickOrder`) stores it as the chosen shop and opens the order form; a closed shop shows "Shop Closed." and cannot be ordered from. The order form's back button returns to the shop list (`pharmacyOrder.ts`).
2. **Then the order form (`/pharmacyOrder`), for the chosen shop:** answer "Do you Have Prescription?", then upload the prescription or type each medicine name and quantity. **"Place Order" is the button at the bottom of this same form** (`pharmacyOrder.html`); it calls `pharmacy/createOrder` and returns the patient to the home screen (`pharmacyOrder.ts`).
3. **Pay the bill later, not at placing.** No payment is taken when the order is placed. The pharmacy reviews the order and issues a bill. The "Pay Now" / "Pay with Wallet" button only appears when the order status is "Out for delivery" and it is not yet paid (`canPayInvoice()` in `orderViewDetails.ts`).

| | Before | After |
|---|---|---|
| Step 1 | Upload a prescription or type your medicines | Choose a nearby partner pharmacy |
| Step 2 | Choose a nearby partner pharmacy and place the order | Upload a prescription or type your medicines, then place the order |
| Step 3 | Track the order and pay the bill when it is out for delivery | Unchanged |

The Pharmacy scenes follow the same order (the shop map first, then the upload / type-medicines card ending with the "place order" button; the pharmacist and delivery scenes are unchanged under step 3). The Pharmacy accent colour is unchanged. Side effect: the static picture used for Pharmacy on the home page service card is the last scene of step 1, so it now shows the pharmacy map instead of the upload card.

**Done: the other Pharmacy wording now follows the same order** (choose a nearby pharmacy, then upload or type your medicines and place the order, then track, and pay the bill when it is out for delivery). Updated in `lib/data.ts`: the Pharmacy card text, `overview` and `features`, the `/pharmacy` page intro and five steps (now "Choose a pharmacy", "Upload or type", "Place your order", "Track your order", "Pay the bill and receive"), the home "How it works" step 1, the home FAQ answer "How do I order medicines?", and the Patient app feature line. The home page Pharmacy card picture is the last scene of step 1, which is the pharmacy map. Please confirm.

---

## Must be real before launch

These sections of the home page hold sample content. They are **hidden** until the content is real: nothing renders, but the data stays in `lib/data.ts`. To bring one back, replace the content and set its flag to `true`.

| Section | Flag in `lib/data.ts` | What is wrong with it | What to do |
|---|---|---|---|
| "AIM in numbers" (consultations, doctors, partner pharmacies, deliveries) | `showStats = false` | Every figure is a made-up sample (marked `placeholder: true`), including the "+" signs | Replace each figure with a real, verifiable number, remove `placeholder`, then set `showStats = true` |
| Testimonials | `showTestimonials = false` | The quotes, names and roles are invented samples (patients, doctors, pharmacies, drivers) | Replace them with real, approved testimonials (with permission to use the name), then set `showTestimonials = true` |

While both are hidden, the home page runs: hero, services, apps, how it works, FAQ, call to action. The FAQ drops its grey background so it does not sit under another grey section.

---

## Join AIM section: wording to confirm (`/join`, `/join/doctor`)

Source of the facts: `docs/content-audit/03-doctor-partner-app.md`. All copy lives in `lib/join-content.ts`. Please mark each item **Approved**, **Change to: …** or **Remove**.

**Rules applied:** no commission or service-charge percentages, cancellation penalties, payout limits or timings, earnings or income claims; no "guaranteed", "verified" or "certified"; only Doctor, Nurse and Physiotherapist; clinics only as "manage your clinic queue"; no store name; no mention of AI voice prescriptions, emergency work for doctors, clinic fee setup, age limits, OTP rules, receptionists, or the Hospital and HomeNurse roles.

### J1. The partner app's name

1. **What is the partner app called?** **Resolved (client decision).** Official public names are now:
   - **AIM Patient App** — Patient, Receptionist, Agency Owner, Agency Ambulance Driver, Hospital Ambulance Driver
   - **AIM Practitioner App** — Doctor, Nurse, Physiotherapist (`partnerApp.name` and `apps` id `doctor`)
   - **AIM Pharmacy App** — Pharmacist (`joinApps.shop` and `apps` id `pharmacy-shop`)
   - **AIM Driver App** — Pharmacy Delivery Driver (`joinApps.driver` and `apps` id `driver`)
   AIM is one platform with four apps. Device names (Healthcare, Healthcare Partner, Shopkeeper) are not used on the site.
2. **Download buttons.** The store links are still the existing `null` placeholders on the Practitioner app entry, so the "Download the AIM Practitioner App" buttons are inert and show "Coming soon". No store name appears on these pages. Add the real links in `lib/data.ts` (`apps`, id `doctor`) to activate them.

**Open (new):** Roles in the AIM Patient App (Receptionist, Agency Owner, Agency and Hospital Ambulance Driver) are named on the website but not audited in detail. Confirm before describing their features.

### J2. Claims used, and how close they are to the audit

3. **"AIM reviews every profile before a partner can go online."** From the audit's admin verification gate (online switches stay off until an admin has verified the account and the role is active) [audit 3.1 step 8, 7.2]. The pages say nothing about how the review works or how long it takes. Confirm the sentence is fine.
4. **"Set your own fees."** Doctors: audio, video and home visit [audit 5.1]. Physiotherapists: a session fee [audit 5.1]. Nurses: "choose the services you offer from a list", **not** "set your own fee", because the live nurse fee mechanism is unconfirmed [audit 9.1 item 5].
5. **"Manage your clinic queue" (doctors).** The only mention of clinics. Clinic fee setup is deliberately left out [audit 9.1 item 4].
6. **"Write prescriptions in the app" (doctors only).** The pages do not say the patient receives the prescription (the service stories now do, confirmed by audit 06).
7. **"Earnings go to a wallet. Withdraw to your bank account or UPI."** No timing, limit, charge or KYC wording [audit 5.3, 5.4, 9.1 item 7]. Confirm that leaving out KYC is acceptable.
8. **"Choose your service area, radius and working addresses."** No distances. Radius options differ by role (20/35/50 km for doctor home visits, 5-50 km for nurses and physiotherapists), so none is quoted.
9. **"Go online or offline … and set your holidays."** Holidays appear in the benefits card (your safe list wording, for all roles) and on the Physiotherapist tab. The Nurse tab says only "Go online or offline whenever you like", because the audit does not confirm a holiday setting for nurses [audit 9.1 item 8].
10. **Nurse and Physiotherapist "home" wording.** "Offer home nursing visits" and "Offer home physiotherapy sessions" follow the audit's service list and the Patient app (home sessions only). Confirm there is no online physiotherapy or nurse option for partners.
11. **Documents list (same for all three roles).** Profile photo, Government ID, Qualification certificates, Council registration number and certificate, Work experience, Working address. Names only, as you specified. The audit shows small differences by role (for example, a nursing registration certificate is skipped for ANM-only nurses). The pages say "The app shows exactly what is needed for your role."
12. **"Requests arrive in the app"** (timeline step 5) and **"Go online and start receiving requests"**. Confirm there is no promise of volume implied.
13. **FAQ "How do I get support?":** "Create a support ticket in the app, or send us a message through the contact page." Support tickets exist in the app [audit 4.6]. The contact page still shows placeholder contact details.
14. **FAQ "Who can join?":** mentions "qualification certificates and your council registration details" but no age limit, country or qualification list.

### J3. Site and SEO

15. **JSON-LD** on `/join/doctor` only: `BreadcrumbList` and `FAQPage` (built from the six FAQ answers, so wording changes flow into it). No ratings, prices or offers. `/join` has no structured data.
16. **Navigation.** "Join AIM" is a new top-level item next to "Franchise", and the footer has a new "Join" column (Healthcare partner, Franchise partner). The footer's Company column still lists Franchise as well, so the link appears twice. Confirm, or tell us to remove it from Company.
17. **The hub's other options.** Superseded: Pharmacy and Driver are now live on `/join` (see "Join AIM: pharmacy shop owners and delivery partners" below).
18. **Home page Apps tab (Doctor).** Reworded to safe claims only: set your own fees, choose your service area, go online or offline, audio, video and home visits in one app, write prescriptions in the app, and a wallet with bank or UPI withdrawal. "Schedule" wording and the earnings claim were removed. Confirm.
19. **Home FAQ "How do I join?"** The answer now links to `/join`. Navigation: the main menu now switches to the full navigation at 1280px and wider (hamburger menu below that, button 44px). No link was removed.

---

## Join AIM: pharmacy shop owners and delivery partners (`/join/pharmacy`, `/join/driver`)

Source of the facts: `docs/content-audit/04-pharmacy-shop-app.md` and `05-driver-app.md`. All copy lives in `lib/join-content.ts`. Please mark each item **Approved**, **Change to: …** or **Remove**.

**Rules applied:** no commission or service-charge percentages, payout limits, fees or timings, earnings or income claims; no OTP or PIN digit counts (the pages say "handover code"); no "guaranteed", "verified" or "certified"; no GST requirement, own-delivery feature, chat or AI feature; no store names.

### J4. App names to confirm (placeholders)

1. **Pharmacy app name.** **Resolved (client decision):** **AIM Pharmacy App** (`joinApps.shop` and `apps` id `pharmacy-shop`).
2. **Driver app name.** **Resolved (client decision):** **AIM Driver App** (`joinApps.driver` and `apps` id `driver`). Pharmacy delivery drivers only; ambulance drivers use the AIM Patient App.
3. **Download buttons.** Both use the existing `null` store-link placeholders on the `pharmacy-shop` and `driver` entries in `lib/data.ts`, so both are inert and show "Coming soon". Add the real links there to activate them. No store is named.

### J5. Pharmacy shop owners (`/join/pharmacy`)

4. **Who can join:** pharmacy shop owners register; staff are added by the owner in the app, each with their own access. Staff cannot register themselves [audit 04, 2.1].
5. **Documents (names only):** owner photo and government ID; shop name, photo and registration proof; pharmacy licence number, expiry date, issuing authority and certificate; shop address with a map pin; weekly opening hours and holidays; bank account or UPI for payouts. The audit also lists education and work-experience entries and a shop email and phone; they are left out because they were not on your list.
6. **"AIM reviews every profile before a shop can go online."** From the audit's admin approval gate [audit 04, 2.2 step 8, 7.2]. No detail on how the review works or how long it takes.
7. **"No delivery fleet needed. AIM drivers deliver your orders. A handover code is used at pickup."** From the audit [audit 04, 6]. No digit count is given (the audit shows a 4-digit versus 6-digit mismatch, item 8.1.4).
8. **Order wording:** "accept or skip orders", "see the prescription up close", "tell the customer about partial availability or delays", "create the bill in the app". No delay times (the app offers 6/9/12/24 hours) and no discount or tax wording.
9. **Wallet:** "Withdraw to your bank account or UPI." No limit, fee or timing (the audit shows conflicting timings, item 8.1.3).
10. **Timeline step 3:** "Pin your shop on the map, then set your weekly hours and holidays." Step 2: "The app shows what is still missing" (the app's checklist lists missing sections).

### J6. Delivery partners (`/join/driver`): invitation only

11. **Drivers join by invitation (owner decision). Confirm how drivers are recruited and whether the website should ever take driver applications.** The page has no application form, no "Apply" button, no "download and register", and no link to the contact form with a driver topic. The contact form is unchanged.
12. **The plain statement:** "Driver accounts are set up by AIM. If AIM has invited you, sign in to the AIM Driver app with the details you were given." Used in the hero, the FAQ and the page description.
13. **Documents and vehicle types are not listed** (not confirmed in the code audit, item 8.1.1). Please confirm what, if anything, may be said publicly.
14. **Delivery steps:** receive a request in your zone, go to the shop, collect the order with a handover code, deliver to the customer with a handover code, collect payment by QR if the customer hasn't paid [audit 05, 3.2]. "Call the shop with a tap" and "Follow the route in the app" come from the route and tap-to-call benefit. Nothing about returns, photo proof, live tracking or a one-order limit.
15. **Hub tag "By invitation"** on the Delivery partner card. The card's button says "See how it works".
16. **The only download button** is on the final band ("Already invited by AIM?") and is labelled "AIM Driver app". It is for drivers who already have an account.

### J7. Site and SEO

17. **JSON-LD** on both pages: `BreadcrumbList` and `FAQPage` only (6 questions for pharmacy, 5 for drivers, built from the page answers). No ratings, prices or offers.
18. **Navigation.** The footer's "Join" column now lists Healthcare partner, Pharmacy shop owner, Delivery partner and Franchise partner. Both pages are in the sitemap. The driver page has a slightly lower sitemap priority (0.6).

## Franchise zones: live API and "Express interest"

### K1. Open items for the backend

1. **HTTPS API domain.** The AIM API base URL is plain HTTP today. We need an HTTPS domain before launch.
2. **Rotate the website API key.** It was shared in a chat and must be treated as exposed.
3. **Suspended zones must return `soldOut: true`.** Until then the website forces `tamil-nadu-chennai-zone-4` and `karnataka-bengaluru-zone-1` to "Sold" (`lib/zone-overrides.ts`). Remove that **temporary override** once the API is fixed.
4. **Area names in the zone list.** The list has none; the website uses `data/zones.json` areas where the slug matches. New zones show no areas.
5. **Error codes and message length.** HTTP status codes are undocumented, so the website matches the message text. Please document codes and the maximum length of `message` (we send under 600 characters).
6. **AIM Admin screen for interests (parked, to do later).** No screen shows the submitted interest requests yet.

### K2. Wording and legal

7. **Missing legal page: `/privacy`.** The interest form has a privacy sentence in plain text because the site has no privacy page. Please provide one (and its link will be added to the form).
8. **Consent line.** The checkbox says "I agree that AIM may contact me about these zones and upcoming auctions". Please confirm the wording.
9. **Success message.** "Our team will contact you about the next steps and the auction dates for these zones." No date or outcome is promised.
10. **Spam protection.** A hidden field, a 3 second minimum and a limit of 5 submissions per IP per 10 minutes. A captcha such as Cloudflare Turnstile is recommended before heavy promotion.

---

## Screenshots on the marketing site

See also `docs/SCREENSHOTS.md`.

1. **Screenshots show sample doctor fees; confirm this is acceptable.**
2. **Personal Consultation (clinic) is in the app but not on the website.**

### Visible in screenshots, approved by owner

| Screen | Still visible (not blurred) |
| --- | --- |
| `patient-emergency` | "Available 24/7 with trained paramedic staff on board"; "Premium service" |
| `patient-pharmacy` | Real-looking shop names; delivery charges; delivery time estimates (e.g. "< 27 min") |
| `patient-home` | "Aim AI" button; user name |
| `practitioner-nurse-home` | Sample appointment types and durations |

Website copy was **not** changed to match these in-app lines.
