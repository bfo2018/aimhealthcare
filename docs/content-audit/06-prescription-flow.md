# 06 – End-to-End Prescription Flow Audit

Read-only verification across:
- **Doctor / Partner app (`DOC/`):** `/Users/admin/Desktop/Doctor App 23-07-25/doctor_capacitor_dev_branch/humanconsultationappdoctor/src/app/`
- **Patient app (`PAT/`):** `/Users/admin/Desktop/Patient App 23-07-25/customer_ capacitor_dev_branch/humanconsultationappcustomer/src/app/`
- **Pharmacy Shop app (`SHOP/`):** `/Users/admin/Desktop/Pharmacy Shop App 06-10-26/pharmacyshop/src/app/`

**Not opened (path only):** `.env*`, `capacitor.config*`, `google-services*`, `src/environments/environment*.ts`, `DOC/QA_ORDER_SIMULATION/`, `DOC/QA_REPORTS/`, `DOC/patient side reference code/`, `PAT/docs/`.
**Data & secrets skipped:** Key/secret/PII-flagged files identified in audits `02`, `03`, `04` were not copied; targeted greps only were used where `app.component.ts` or notification handlers overlapped flagged files.

---

## 1. Doctor app (`DOC/`): creating or uploading a prescription

### 1.1 Audio Consultation (`Confirmed`)
- **Entry flow:** After the in-app Agora audio call on `/audiocallappointmentView` (`Doctor/audiocallappointmentView/audiocallappointmentView.ts` + `.html:444-478`), tapping **`Write Diagnosis`** (or selecting **Yes** on the post-call satisfaction prompt) opens `/audiocall-diagnosis` (`Doctor/audiocall-diagnosis/audiocall-diagnosis.page.ts`), whose `saveDiagnosis()` navigates to **`/audiocallPrescription`** (`Doctor/audiocallPrescription/audiocallPrescription.ts` + `.html`).
- **Four supported prescription modes on `/audiocallPrescription` (`audiocallPrescription.ts:75-156, 1540-1830`):**
  1. **Write Prescription (`writeprescription`):** Add one or more structured medicine rows (type: Tablet/Syrup/etc., medicine name, duration/period, timing: morning/afternoon/evening/night, before/after food, quantity, follow-up days) + mandatory drawn **Signature Pad** (`angular2-signaturepad`).
  2. **AI Voice Prescription (`<app-voice-rx-composer>` + `VoicePrescriptionService`):** Dictates clinical notes (`@capacitor-community/speech-recognition`, `en-IN`), calls `ai/prescription/parse` to populate structured medicine lines + drawn Signature Pad.
  3. **Upload Prescription (`uploadprescription`):** Upload **Front** and/or **Back** photos (Camera / Gallery) or **PDF** via `POST doctor/uploadprescription`.
  4. **Both (`bothprescription`) or No Prescription (`noprescription`):** Combine written + uploaded, or mark consultation complete without issuing medicines.
- **Submission & Patient Notification:** Calls `POST doctor/addaudiocallmedicine` (`prescriptiontype: 'DoctorAudioPrescription'`) and emits Socket.IO `refresh` (`type: 'audiocall'`) to notify the patient.

### 1.2 Video Consultation (`Confirmed`)
- **Entry flow:** From `/videoConsultantappointmentView` (`Doctor/videoConsultantappointmentView/videoConsultantappointmentView.html:357-391`), post-call satisfaction Yes / **`Write Diagnosis`** opens `/videocall-diagnosis` (`Doctor/videocall-diagnosis/videocall-diagnosis.page.ts`), which routes on save to **`/videoConsultantPrescription`** (`Doctor/videoConsultantPrescription/videoConsultantPrescription.ts` + `.html`).
- **Modes & Submission:** Identical 4 modes (Write + Signature Pad, AI Voice Rx, Upload Photo/PDF via `doctor/uploadprescription`, Both, or No Prescription; optional preview via `doctor/addpreview`), submitting `POST doctor/addvideocallmedicine` (`prescriptiontype: 'DoctorVideoPrescription'`) and notifying the patient.

### 1.3 Home-Visit Consultation (`Confirmed`, with Arrival OTP Gate)
- **Entry flow:** On `/homevisitappointmentView` (`Doctor/homevisitappointmentView/homevisitappointmentView.ts:3205-3228`, `.html:1140-1190`), once **`Start Travel`** has begun (and any incidental fee is paid), tapping **`Write Diagnosis`** navigates to `/homevisit-diagnosis` (`Doctor/homevisit-diagnosis/homevisit-diagnosis.page.ts`), which routes to **`/homevisitPrescription`** (`Doctor/homevisitPrescription/homevisitPrescription.ts` + `.html`).
- **Modes, OTP Gate & Submission:** Supports the same 4 modes (Write + Signature Pad, AI Voice Rx, Upload Photo/PDF, Both, or No Prescription). Before submitting `POST doctor/addhomevisitmedicine` (`prescriptiontype: 'DoctorHomevisitPrescription'`), the doctor **verifies the patient's 4-digit OTP** via `POST homevisit/validotp` (`homevisitPrescription.ts:1237, 1265, 1478, 2165`), then emits socket `refresh` (`type: 'homevisit'`).

*(Clinic/Personal consultation also has `Doctor/personalapt-diagnosis/` -> `Doctor/personalConsultantPrescription/` + standalone `Doctor/DoctorPrescription/`; Nurse and Physiotherapist are covered in Section 4 below.)*

---

## 2. Patient app (`PAT/`): receiving, viewing, downloading & sharing

### 2.1 How the patient receives the prescription (`Confirmed`)
- **Push notifications & real-time refresh:**
  - `app.component.ts` (`lines 318-335, 1590, 1708-1839, 2089`), `NotificationEventCoordinatorService`, and `AppointmentPushRouterService` handle FCM types `AudioAppointmentPrescription`, `DoctorAudiocallAppointmentCompleted`, `VideoAppointmentPrescription`, `DoctorVideocallAppointmentCompleted`, `HomeVisitAppointmentPrescription`, `DoctorHomeVisitAppointmentCompleted`, and `Prescription`, plus Socket.IO `job_refresh` / `recive_refresh`.
  - **Inbox routing note (`Notifications/Notifications.page.ts:558-561, 658-718`):** Tapping `AudioAppointmentPrescription` or `DoctorAudiocallAppointmentCompleted` opens `/audioConsultantView`; tapping `VideoAppointmentPrescription` or `DoctorVideocallAppointmentCompleted` opens `/viewVideoConsultant`; tapping generic `Prescription` opens `/prescriptionList`. *(Code discrepancy: in the Notifications inbox page `Notifications.page.ts:716`, `DoctorHomeVisitAppointmentCompleted` routes to `/myWallet` and `HomeVisitAppointmentPrescription` has no dedicated `else if` branch there, whereas `AppointmentPushRouterService` for push-tap launches routes both to `/homevisitappointmentlist`.)*
- **Footer badge & shortcut (`components/patient-footer/patient-footer.component.html:28-38`, `dashboard/home.page.ts:97, 115`):** `Rx & Reports` footer tab displays an unread `prescriptioncount` badge linking directly to `/prescriptionList`.

### 2.2 Viewing inside each appointment screen
1. **Audio Consultation (`/audioConsultantView`):** `audioConsultantView.html:646-649, 1351-1435, 1771-1825` shows **`View Prescription`** whenever `prescriptionImage?.length`, opening `#UploadPrescriptionPopupAudio` (`prescriptionEntries`) and full-size `#viewFullImg` supporting **image zoom** (`50%–300%`) AND **PDF preview** (Google Docs `iframe` + `"Open PDF in browser"`).
2. **Video Consultation (`/viewVideoConsultant`):** `viewVideoConsultant.page.html:569-572, 1247-1320, 1621-1655` shows **`View Prescription`** when `appointmentStatus == 'Completed'` and prescriptions exist, opening `#UploadPrescriptionPopupVideo` and `#viewFullImg` with **image zoom**. *(Code gap: `viewVideoConsultant.page.html:1273, 1646` renders files only in `<img>` tags with **no `isPDF()` branch**; if a doctor uploads a PDF rather than writing or uploading an image, it cannot preview inside `/viewVideoConsultant`—though it opens cleanly in `/prescriptionList`.)*
3. **Home Visit (`/homevisitappointmentlist`):** `homeVisit/appointmentlist/appointmentlist.page.html:684-687, 1126-1220, 1707-1755` shows **`View Prescription`** when `prescriptionImage?.length`, opening `#UploadPrescriptionPopupHme` and `#viewFullImg` supporting **image zoom** AND **PDF preview** (`"Open PDF in browser"`).

**Important UI observation across all 3 appointment views:** None of the per-appointment `#viewFullImg` modals on `/audioConsultantView`, `/viewVideoConsultant`, or `/homevisitappointmentlist` include **Download** or **Share** buttons—those actions live in the central `/prescriptionList` library below. Also, `PAT/` does **not** render structured `petprescription` medicine tables (`grep` for `petprescription` across `PAT/src/app` returned 0 matches); instead, `prescriptionList.html:249` renders `images[].filepath` thumbnails with fallback label `z.page || 'Written'`, indicating written prescriptions are returned as generated image files inside `prescriptionImage[].images`.

### 2.3 Viewing, downloading & sharing in Prescription Library (`/prescriptionList`)
- **File:** `Patient/prescriptionList/prescriptionList.ts` + `.html`
- **Features verified in code:**
  - Fetches `POST prescription/getprescription`, groups by Year -> Month -> Date (`comparePrescriptionDates`), marks unread items read (`prescription/readprescription`), and filters by Doctor, Specialization, or Year (`prescriptionList.html:236-256, 620-703`).
  - Supports both **images** and **PDFs** (`isPDF(z)`, `openPdfFile()`).
  - **Download (`downloadImage()` -> `CapacitorFileHelper.downloadFile`):** Available in both `#galleryPreviewModal` (`prescriptionList.html:370`) and zoom viewer `#myModalprescription` (`line 314`).
  - **Share (`shareImage()` -> native `SocialSharing`, plus `Delete` via `homevisit/deleteprescription`):** Available in both `#galleryPreviewModal` (`lines 374-380`) and `#myModalprescription` (`lines 316-321`).
  - **In-app Bulk Share to Doctor (`#sharePrescriptionPopup`, `prescriptionList.html:706-775`, `.ts:1524-1620`):** Patient selects one or more prescriptions, searches another doctor by Doctor ID (`GET user/shareprescription/doctor/:doctorId`), and shares via `POST user/shareprescription`.

---

## 3. Using the prescription in the Pharmacy ordering flow

### 3.1 Supported path (`Confirmed` via `/pharmacyOrder` -> `/selectPrescription`)
1. Patient opens Pharmacy (`/shopList`), picks a pharmacy (`shopList.ts:562`), and enters `/pharmacyOrder` (`pharmacy/pharmacyOrder/pharmacyOrder.ts`).
2. When **"Do you Have Prescription?"** is **Yes**, tapping **Front Page Upload** or **Back Page Upload** opens a 3-choice action sheet (`pharmacyOrder.ts:610-628`): **`Camera`**, **`Gallery`**, or **`From Prescription`**.
3. Choosing **`From Prescription`** navigates to **`/selectPrescription`** (`pharmacy/selectPrescription/selectPrescription.ts` + `.html`), which calls `POST prescription/getprescription/` and lists the patient's doctor-issued and self-uploaded prescriptions.
4. Tapping an entry (`selectedImg()`, `selectPrescription.ts:270-280`) validates Front/Back side (`imgFile.page == 'front'` or `'back'`, or unlabeled `'Written'` prescriptions), saves `selectPrescriptionImg`, and returns to `/pharmacyOrder`, populating `select_front_image` / `select_back_image` on `POST pharmacy/createOrder`.
5. In the **Pharmacy Shop app (`SHOP/`)**, `pharmacyOrderView/pharmacyOrderView.html:330-347, 767-788` reads `orderDetails.select_front_image` and `orderDetails.select_back_image` so the pharmacist can inspect the prescription, enter medicine availability, and generate a bill.

### 3.2 Broken shortcut & PDF caveat found in code
- **Broken `/prescriptionList` -> `Share` -> `Pharmacy` button:** In `Patient/prescriptionList/prescriptionList.html:720-772` and `.ts:1578-1583`, selecting prescriptions -> tapping `Share` -> selecting **`Pharmacy`** -> tapping **`Continue`** calls `this.router.navigate(["/shopList"])` **without passing any selected prescription**, AND `pharmacy/shopList/shopList.ts:562` explicitly resets `this.Config.setConf('selectPrescriptionImg', undefined)` when picking a pharmacy. *(An unused `moveToshop()` method at `prescriptionList.ts:1762` sets `shop_image`, which `pharmacyOrder.ts:266` reads, but `moveToshop()` has zero callers in `prescriptionList.html`.)*
- **PDF image-tag limitation in Pharmacy flow:** `selectPrescription.html:181, 221`, `pharmacyOrder.html`, and `SHOP/.../pharmacyOrderView.html:335-343, 773-783` render prescriptions strictly inside `<img>` tags with **no `isPDF` check**. Therefore, **written** or **photo** prescriptions work end-to-end into Pharmacy, whereas a doctor-uploaded **PDF** file will not render cleanly in `/selectPrescription` or the Pharmacy Shop viewer.

---

## 4. Service-by-service verification & story-scene recommendation

### 4.1 Verdict by service

| AIM Service | Doctor writes / uploads Rx (`DOC/`) | Patient receives & views (`PAT/`) | Download / Share (`PAT/`) | Usable in Pharmacy Order (`PAT/` -> `SHOP/`) | Final Status |
|---|---|---|---|---|---|
| **Audio Consultation** | **Yes** — Write (+ Signature), Voice AI, Upload Photo/PDF, Both (`audiocallPrescription.ts`) | **Yes** — Push/Socket + `/audioConsultantView` (`View Prescription`) + `/prescriptionList` | **Yes** — in `/prescriptionList` (Zoom, Download, Share; appointment popup is view/zoom/PDF-open only) | **Yes** — via `/pharmacyOrder` -> `From Prescription` -> `/selectPrescription` *(image/written Rx; PDF fails `<img>` preview)* | **Prescription confirmed** |
| **Video Consultation** | **Yes** — Write (+ Signature), Voice AI, Upload Photo/PDF, Both (`videoConsultantPrescription.ts`) | **Yes** — Push/Socket + `/viewVideoConsultant` (`View Prescription` for images) + `/prescriptionList` (images & PDFs) | **Yes** — in `/prescriptionList` (Zoom, Download, Share; appointment popup is image zoom only, lacks PDF branch) | **Yes** — via `/pharmacyOrder` -> `From Prescription` -> `/selectPrescription` *(image/written Rx; PDF fails `<img>` preview)* | **Prescription confirmed** |
| **Home-Visit Consultation** | **Yes** — Write (+ Signature), Voice AI, Upload Photo/PDF, Both after patient OTP `homevisit/validotp` (`homevisitPrescription.ts`) | **Yes** — Push/Socket + `/homevisitappointmentlist` (`View Prescription`) + `/prescriptionList` *(minor: `Notifications.page.ts:716` routes `DoctorHomeVisitAppointmentCompleted` to `/myWallet`)* | **Yes** — in `/prescriptionList` (Zoom, Download, Share; appointment popup is view/zoom/PDF-open only) | **Yes** — via `/pharmacyOrder` -> `From Prescription` -> `/selectPrescription` *(image/written Rx; PDF fails `<img>` preview)* | **Prescription confirmed** |
| **Nurse** | **No** — Only `Write Diagnosis` (`nurse-diagnosis.page.ts`: vitals, BMI, symptoms, treatment notes via `doctor/updatediagnosis`) + arrival OTP (`nurse/validotp`); can only view pre-existing `prescriptionImage` | **No Rx issued** — `/viewNurseInstantAppointment` shows **`View Diagnosis`** -> `/diagnosis` only (`#myModalprescription` is only for existing records) | N/A | N/A | **Not applicable** |
| **Physiotherapist** | **No** — Only `Write Diagnosis` (`physio-diagnosis.page.ts`: vitals, BMI, symptoms, treatment notes via `doctor/updatediagnosis`) + arrival OTP (`physiotherapist/validotp`); can only view pre-existing `prescriptionImage` | **No Rx issued** — `/viewPhysioAppointment` shows **`View Diagnosis`** -> `/diagnosis` only | N/A | N/A | **Not applicable** |

### 4.2 Recommendation for Audio, Video, and Home-Visit website story scenes

- **Verdict: `Yes`** *(accurate to show **"doctor writes a prescription and the patient receives it"** in the **Audio**, **Video**, and **Home-Visit** story scenes — **`Partly`** only if those scenes imply pressing "Share to Pharmacy" directly inside `/prescriptionList` or opening a PDF directly inside the Video consultation view)*.
- **How to depict accurately on the AIM website:**
  - **Audio, Video & Home-Visit scenes:** Show the doctor writing / dictating with AI / signing (or uploading) the digital prescription after the consultation (after OTP check-in for Home Visit) and the patient receiving it in the app (`View Prescription` and `Rx & Reports` library, where they can download, share, and reuse it when ordering medicines via `From Prescription` inside a pharmacy order).
  - **Nurse & Physiotherapist scenes:** Do **not** show a prescription being written—show **vitals, treatment notes, and a digital diagnosis / care summary** (`Write Diagnosis` / `View Diagnosis`).
  - **Owner / dev fixes worth flagging:** (1) Wire `Share -> Pharmacy` in `/prescriptionList` to pre-attach the chosen prescription into `/pharmacyOrder`; (2) add `isPDF` handling to `viewVideoConsultant.page.html`, `selectPrescription.html`, and `SHOP/src/app/pharmacyOrderView/pharmacyOrderView.html`; (3) fix `Notifications.page.ts:716` so `DoctorHomeVisitAppointmentCompleted` opens `/homevisitappointmentlist` instead of `/myWallet`.
