# Brand asset sources

All files were copied byte-for-byte (unmodified) from the other AIM projects. Paths below are relative to `/Users/admin/Desktop/`. None of these files are wired into the site yet. No SVG version exists in any project.

| Copied file | Format / size | Original project | Original file path | Notes |
|---|---|---|---|---|
| `aim-logo.png` | PNG, 154×82, transparent, navy/blue | Patient app | `Patient App 23-07-25/customer_ capacitor_dev_branch/humanconsultationappcustomer/src/assets/AIMLOGO.png` | Byte-identical (SHA-1 `7c2be89e…`) copy is also used in Doctor, Pharmacy Shop, Driver, AIM Admin and Bidding platform. Main full-colour logo. Low resolution. |
| `aim-logo-black.png` | PNG, 364×192, transparent, black wordmark + red heart | Patient app | `Patient App 23-07-25/customer_ capacitor_dev_branch/humanconsultationappcustomer/src/assets/dashboard/Framelogo.png` | Same artwork as `aim-logo.png`, ~2.4× larger, black instead of blue. Identical copy in Doctor app (`src/assets/Framelogo.png`). |
| `aim-logo-white.png` | PNG, 134×71, transparent, light/white wordmark | AIM Admin | `GitHub Healthcare Admin 20-08-25/healthcare-admin/src/assets/aim_logo.png` | Light version for dark backgrounds (used in the admin navbar). Smallest of the set. |
| `aim-logo-teal.png` | PNG, 154×82, transparent, teal + red heart | Pharmacy Shop app | `Pharmacy Shop App 06-10-26/pharmacyshop/src/assets/AIMLOGO_shop.png` | Teal colour variant. Identical copy in Driver app (`Pharmacy Driver App 08-12-25/driver/src/assets/AIMLOGO_shop.png`). |
| `aim-icon.png` | PNG, 1024×1024, blue gradient tile with white logo and "24/7" badge | Patient app | `Patient App 23-07-25/customer_ capacitor_dev_branch/humanconsultationappcustomer/resources/icon.png` | Square app icon source. Byte-identical in Doctor, Pharmacy Shop and Driver `resources/icon.png`. Visibly blurry: it looks like a small image scaled up to 1024. |

## Not copied (on purpose)

- `…/src/assets/icon/logos.png` (Patient and Doctor apps) is a "Mating" pet-themed logo from an unrelated project, not AIM.
- `…/resources/icon1.png` and `…/resources/splash1.png` (Patient app) are the default Ionic placeholder artwork.
- The Android launcher icons in the Patient and Doctor apps (`android/app/src/main/res/mipmap-*/ic_launcher*.png`) are the default Capacitor placeholder, not AIM.
- `…/src/assets/img/admin-logo.png` (AIM Admin) is a "YOUR LOGO" template placeholder.
- `…/src/assets/aim_image.png` (Patient app, 1536×1024) is a grey metallic render of the logo with large white padding. It is not a clean brand file.
- Splash screens (`resources/splash.png`, `splash_icon.png`, `flash_images/*`) are layouts built from the same artwork, not separate logos.
- `favicon.ico` in the Bidding platform (15,086 bytes, 3 sizes) looks like the stock Angular favicon (not visually confirmed). The one in AIM Admin is a 28×30 PNG with an `.ico` extension; it was not copied because it was not visually confirmed as AIM.

## Generated files (derived, not copied)

These were produced once from `aim-icon.png` by resizing only (no recolouring or redrawing). They are not originals from the other projects.

- `icon-32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` (180×180): palette PNGs resized with sharp.
- `../favicon.ico` (in `public/`): 16, 32 and 48 px PNG images packed into one ICO.
