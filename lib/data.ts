/**
 * Single source of truth for ALL site content.
 * Section components must read copy from here, never hardcode it.
 *
 * Anything marked PLACEHOLDER is intentionally fake and must be replaced with
 * real information before launch (phone numbers, store links, addresses, …).
 */

import { franchiseNavLink, franchiseZonesNavLink } from "@/lib/franchise-content";
import { joinFooter, joinNavLink } from "@/lib/join-content";
import type { IconName } from "@/lib/icons";

/* -------------------------------------------------------------------------
 * Shared types
 * ----------------------------------------------------------------------- */

/**
 * Accent tones. Each one maps to a `[data-accent="…"]` block in
 * `app/globals.css`, so colours are still defined in a single place.
 * Service accents match the live app colours (see globals.css for contrast notes).
 */
export type AccentColor =
  | "primary"
  | "audio"
  | "video"
  | "home-visit"
  | "nurse"
  | "physio"
  | "emergency"
  | "success";

export interface CallToAction {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
  /** Visually highlight the link (used for Emergency). */
  emphasis?: "emergency";
}

/* -------------------------------------------------------------------------
 * Site config (navbar, footer, metadata)
 * ----------------------------------------------------------------------- */

export interface ContactItem {
  label: string;
  /** PLACEHOLDER text, deliberately not a real phone/email/address. */
  value: string;
}

/** A static brand image served from `public/` (see `public/brand/SOURCES.md`). */
export interface BrandImage {
  /** Path under `public/`, e.g. "/brand/aim-logo.png". */
  src: string;
  /** Intrinsic pixel size of the file (not the displayed size). */
  width: number;
  height: number;
  alt: string;
}

export interface SiteConfig {
  name: string;
  /** Long form of the brand name, for places that need it spelled out. */
  fullName: string;
  /**
   * Official logo files, copied unmodified from the AIM apps. Pick by
   * background: `color` on light, `black` for large use on light, `white` on
   * dark or coloured surfaces.
   */
  logo: {
    color: BrandImage;
    black: BrandImage;
    white: BrandImage;
  };
  /**
   * Square app icon. `src` is the full-size master; the others are resized
   * copies for favicons and touch icons.
   */
  icon: BrandImage & {
    variants: { src: string; size: number }[];
    appleTouch: { src: string; size: number };
    /** Multi-size .ico in `public/` so /favicon.ico never 404s. */
    favicon: string;
  };
  /**
   * Canonical origin used for metadataBase, sitemap, robots and JSON-LD.
   * Set NEXT_PUBLIC_SITE_URL in production; the fallback is a PLACEHOLDER.
   */
  url: string;
  /** Short brand line used in page titles and the social preview image. */
  tagline: string;
  /** Default meta description. */
  description: string;
  /** Short list of what AIM offers, printed on the social preview image. */
  socialServicesLine: string;
  /** Accessible name for the logo link in the header and footer. */
  homeLabel: string;
  navLinks: NavLink[];
  /** The app that doctors, nurses and physiotherapists download. */
  partnerApp: { name: string };
  downloadCta: NavLink;
  menu: { openLabel: string; closeLabel: string; navLabel: string };
  skipToContentLabel: string;
  footer: {
    blurb: string;
    servicesHeading: string;
    appsHeading: string;
    companyHeading: string;
    companyLinks: NavLink[];
    joinHeading: string;
    joinLinks: NavLink[];
    contactHeading: string;
    contact: ContactItem[];
    emergencyNotice: string;
    copyright: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "AIM",
  fullName: "All India Medic",
  logo: {
    color: {
      src: "/brand/aim-logo.png",
      width: 154,
      height: 82,
      alt: "AIM - All India Medic",
    },
    black: {
      src: "/brand/aim-logo-black.png",
      width: 364,
      height: 192,
      alt: "AIM - All India Medic",
    },
    white: {
      src: "/brand/aim-logo-white.png",
      width: 134,
      height: 71,
      alt: "AIM - All India Medic",
    },
  },
  icon: {
    src: "/brand/aim-icon.png",
    width: 1024,
    height: 1024,
    alt: "AIM - All India Medic",
    variants: [
      { src: "/brand/icon-32.png", size: 32 },
      { src: "/brand/icon-192.png", size: 192 },
      { src: "/brand/icon-512.png", size: 512 },
    ],
    appleTouch: { src: "/brand/apple-touch-icon.png", size: 180 },
    favicon: "/favicon.ico",
  },
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aim.example").replace(
    /\/$/,
    "",
  ),
  tagline: "Healthcare Made Simple, Wherever You Are",
  description:
    "AIM is a healthcare platform that connects patients with medical professionals and healthcare services. Book consultations, request home healthcare services, and order medicines through AIM.",
  socialServicesLine: "Consultations · Nursing · Emergency · Pharmacy",
  homeLabel: "AIM, go to homepage",
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Apps", href: "/apps" },
    franchiseNavLink,
    joinNavLink,
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  /**
   * Official name of the AIM Practitioner App (Doctor, Nurse, Physiotherapist).
   * Used on /join/doctor. Must match `apps` id `doctor`.
   */
  partnerApp: { name: "AIM Practitioner App" },
  downloadCta: { label: "Download App", href: "/apps" },
  menu: {
    openLabel: "Open menu",
    closeLabel: "Close menu",
    navLabel: "Main navigation",
  },
  skipToContentLabel: "Skip to content",
  footer: {
    blurb:
      "AIM is a healthcare platform that connects patients, medical professionals, pharmacies, and healthcare service providers to make healthcare easier to access and manage.",
    servicesHeading: "Services",
    appsHeading: "Apps",
    companyHeading: "Company",
    companyLinks: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Pharmacy", href: "/pharmacy" },
      franchiseNavLink,
      franchiseZonesNavLink,
      { label: "Emergency", href: "/emergency" },
    ],
    joinHeading: joinFooter.heading,
    joinLinks: joinFooter.links,
    contactHeading: "Get in touch",
    contact: [
      { label: "Phone", value: "9444003217" },
      { label: "Email", value: "frank@karvtech.com" },
      { label: "Address", value: "Chennai, Tamil Nadu, India" },
    ],
    emergencyNotice:
      "Information on this website is general and is not a diagnosis. AIM is not a substitute for professional medical advice. In a life-threatening emergency, contact your local emergency number immediately.",
    copyright: "© 2026 AIM. All rights reserved.",
  },
};

/* -------------------------------------------------------------------------
 * Services
 * ----------------------------------------------------------------------- */

export type ServiceId =
  | "audio-consultation"
  | "video-consultation"
  | "home-visit-consultation"
  | "nurse-consultation"
  | "physiotherapist"
  | "emergency"
  | "pharmacy";

export interface Service {
  id: ServiceId;
  title: string;
  shortDescription: string;
  /** What the service is, for the /services detail section. */
  overview: string;
  /** How AIM helps users access this service. */
  howAimHelps: string;
  /** Main selling point shown on the /services detail section. */
  sellingPoint: string;
  /** Who or what the service suits (short tags). */
  bestFor: string[];
  /** How the service works, in order (3 short steps). Follows the Patient app flow. */
  steps: string[];
  /** Key of the lucide icon in `lib/icons.ts`. */
  icon: IconName;
  /** Lottie JSON under /public/lottie/. A placeholder shows if it's missing. */
  lottie: string;
  accent: AccentColor;
  /** Key benefits shown on cards and the /services detail section. */
  features: string[];
  href: string;
  /** Overrides the default "Learn more" action on the home service card. */
  cta?: CallToAction;
}

export const services: Service[] = [
  {
    id: "audio-consultation",
    title: "Audio Consultation",
    shortDescription:
      "Talk to a doctor over a phone call without visiting a clinic.",
    icon: "Phone",
    lottie: "/lottie/doctor-audio.json",
    accent: "audio",
    overview:
      "Talk to a doctor over a phone call without visiting a clinic. Explain your health concerns, discuss your symptoms, and receive medical guidance remotely.",
    howAimHelps:
      "Find doctors near you or search more widely. Compare available practitioners and choose someone who meets your needs.",
    sellingPoint:
      "Talk to doctors near you or across India without travelling to a clinic.",
    bestFor: [
      "Quick questions for a doctor",
      "Talking to a doctor without travelling",
      "Describing how you feel by voice",
    ],
    steps: [
      "Search for an online doctor by name, location or filters",
      "Add your symptoms and pay in the app",
      "Start the audio call with your doctor from the app",
    ],
    features: [
      "Consult doctors without travelling",
      "Access doctors from nearby locations or across India",
      "Save time by consulting remotely",
      "Book for yourself or a family member",
    ],
    href: "/services#audio-consultation",
  },
  {
    id: "video-consultation",
    title: "Video Consultation",
    shortDescription:
      "Speak with a doctor face-to-face through a video call without visiting a clinic.",
    icon: "Video",
    lottie: "/lottie/doctor-video.json",
    accent: "video",
    overview:
      "Speak with a doctor face-to-face through a video call. Discuss your symptoms, explain your health concerns, and receive medical guidance without visiting a clinic.",
    howAimHelps:
      "Find doctors near you or connect with doctors from other locations through video consultations.",
    sellingPoint:
      "See and speak with doctors through video calls, wherever you are.",
    bestFor: [
      "Talking to a doctor face to face",
      "Showing a doctor what is bothering you",
      "Seeing a doctor without travelling",
    ],
    steps: [
      "Search for an online doctor based on your preference",
      "Add your symptoms and pay in the app",
      "Join the video call with your doctor from the app",
    ],
    features: [
      "Speak directly with a doctor through video",
      "Consult doctors from nearby or other locations",
      "Avoid unnecessary travel for consultations",
      "Book for yourself or a family member",
    ],
    href: "/services#video-consultation",
  },
  {
    id: "home-visit-consultation",
    title: "Home-Visit Consultation",
    shortDescription:
      "Get an in-person medical consultation at your home.",
    icon: "House",
    lottie: "/lottie/doctor-home-visit.json",
    accent: "home-visit",
    overview:
      "Get an in-person medical consultation at your home. A medical professional visits your location to assess your health concerns and provide consultation.",
    howAimHelps:
      "Find medical professionals near your home and request a home visit based on your location.",
    sellingPoint:
      "Get medical consultation at home from professionals available near your location.",
    bestFor: [
      "Care at your own address",
      "When you would rather not travel",
      "Requesting a visit for a family member",
    ],
    steps: [
      "Choose the address for the visit",
      "Send your request and pay in the app",
      "Once a doctor accepts, follow them on a live map",
    ],
    features: [
      "Get medical consultation without travelling",
      "Find professionals near your home",
      "Convenient when travelling is difficult",
      "Request a visit for yourself or a family member",
    ],
    href: "/services#home-visit-consultation",
  },
  {
    id: "nurse-consultation",
    title: "Nurse Consultation",
    shortDescription:
      "Get professional nursing assistance for patient care at home.",
    icon: "Stethoscope",
    lottie: "/lottie/nurse.json",
    accent: "nurse",
    overview:
      "Get professional nursing assistance for patient care and other nursing needs at home.",
    howAimHelps:
      "Find nurses near your location and request nursing assistance based on your patient's care requirements.",
    sellingPoint:
      "Find nursing support near you for patient care and assistance at home.",
    bestFor: [
      "Visits planned for dates you choose",
      "Longer nursing shifts",
      "Booking a nurse for a family member",
    ],
    steps: [
      "Choose the type of nurse and the care you need",
      "Pick dates and times, then pay in the app",
      "Once a nurse accepts, track them until they arrive",
    ],
    features: [
      "Access nursing support at home",
      "Find nurses based on your location",
      "Get assistance with patient care without travelling",
      "Book for yourself or a family member",
    ],
    href: "/services#nurse-consultation",
  },
  {
    id: "physiotherapist",
    title: "Physiotherapy",
    shortDescription:
      "Get help with movement, pain, and recovery through professional physiotherapy.",
    icon: "Activity",
    lottie: "/lottie/physio.json",
    accent: "physio",
    overview:
      "Physiotherapy helps people improve movement, manage pain, and recover from injuries or physical conditions through professional assessment and guided exercises.",
    howAimHelps:
      "Find physiotherapists near your location and book a suitable appointment for your treatment and recovery needs.",
    sellingPoint:
      "Find nearby physiotherapists to help improve movement, manage pain, and support recovery.",
    bestFor: [
      "Sessions at your home",
      "Help with movement and recovery",
      "Booking for a family member",
    ],
    steps: [
      "Choose a physiotherapy category and dates",
      "Check available times, then book and pay in the app",
      "Once accepted, track the visit and attend your session",
    ],
    features: [
      "Find physiotherapists near your location",
      "Get professional support for physical recovery",
      "Receive guidance on exercises and movement",
      "Book sessions at home for yourself or a family member",
    ],
    href: "/services#physiotherapist",
  },
  {
    id: "emergency",
    title: "Emergency Assistance",
    shortDescription:
      "Request emergency medical assistance when you or someone else needs urgent help.",
    icon: "Siren",
    lottie: "/lottie/emergency.json",
    accent: "emergency",
    overview:
      "Request emergency medical assistance when you or someone else needs urgent medical attention.",
    howAimHelps:
      "Submit an emergency request and share your location to seek available emergency support.",
    sellingPoint:
      "Request emergency assistance and share your location to seek available support nearby.",
    bestFor: [
      "Seeking urgent medical assistance",
      "Sharing your location with a request",
      "Requesting help for someone else",
    ],
    steps: [
      "Open Emergency and confirm your location",
      "Submit your request and choose available support",
      "Follow assistance in the app when a provider responds",
    ],
    features: [
      "Request emergency assistance through AIM",
      "Share your location with the emergency support team",
      "Access available emergency support based on location",
      "Complements your local emergency number",
    ],
    href: "/emergency",
    cta: { label: "Request Assistance", href: "/emergency" },
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    shortDescription:
      "Find nearby pharmacies, check medicine availability, and order medicines for delivery.",
    icon: "Pill",
    lottie: "/lottie/pharmacy.json",
    accent: "success",
    overview:
      "Find and order medicines through AIM's pharmacy service. Search for required medicines, submit prescriptions when necessary, and get your order delivered based on availability.",
    howAimHelps:
      "Find nearby pharmacy partners, check medicine availability, and place orders through the AIM platform.",
    sellingPoint:
      "Find nearby pharmacies, check medicine availability, and order medicines for delivery.",
    bestFor: [
      "Ordering for yourself or a family member",
      "Getting medicines without a trip to the shop",
      "Following your order step by step",
    ],
    steps: [
      "Choose a nearby pharmacy partner",
      "Add medicines or upload a prescription, then place the order",
      "Track your order until delivery",
    ],
    features: [
      "Find nearby pharmacies",
      "Check medicine availability",
      "Order medicines from available pharmacy partners",
      "Upload prescriptions when required",
      "Track your medicine orders",
    ],
    href: "/pharmacy",
    cta: { label: "Order Medicines", href: "/pharmacy" },
  },
];

/* -------------------------------------------------------------------------
 * Apps
 * ----------------------------------------------------------------------- */

export type AppId = "patient" | "doctor" | "pharmacy-shop" | "driver";

export interface AppScreen {
  /** Path under /public/screens/. */
  src: string;
  alt: string;
  /** Intrinsic pixel size of the processed WebP. */
  width: number;
  height: number;
}

export interface AppScreenshot {
  /**
   * Real home screen(s) for AppsTabs / /apps. Empty / omitted renders the
   * CSS placeholder frame. Service-specific screens stay under servicesPage.
   */
  screens: AppScreen[];
  /** Caption shown inside the placeholder frame when `screens` is empty. */
  placeholderLabel: string;
  /** Fallback accessible name when there are no real screens yet. */
  alt: string;
}

/** Shared caption under every real screenshot. */
export const screenshotCaption = "Sample screen with demo data.";

export interface AppStoreLinks {
  /** PLACEHOLDER: `null` until the real store listing exists. */
  appStore: string | null;
  playStore: string | null;
}

export interface AppFeature {
  icon: IconName;
  label: string;
}

export interface AppInfo {
  id: AppId;
  name: string;
  /** Short label for tabs, e.g. "Patient". */
  shortName: string;
  audience: string;
  tagline: string;
  icon: IconName;
  accent: AccentColor;
  /** Roles that can sign in to this app (shown on the homepage apps tabs). */
  loginRoles: string[];
  /** Optional note shown under the login roles list. */
  rolesNote?: string;
  /** Headline features. The Patient app lists the top features from the content audit. */
  features: AppFeature[];
  screenshot: AppScreenshot;
  storeLinks: AppStoreLinks;
}

export const apps: AppInfo[] = [
  {
    id: "patient",
    name: "AIM Patient App",
    shortName: "Patient",
    audience: "For patients & related roles",
    tagline:
      "Manage your healthcare needs from one app. Book consultations, request home healthcare services, order medicines, and keep track of your activities.",
    icon: "UserRound",
    accent: "primary",
    loginRoles: [
      "Patient",
      "Receptionist",
      "Agency Owner",
      "Agency Ambulance Driver",
      "Hospital Ambulance Driver",
    ],
    rolesNote:
      "Patients can submit a request to access other available roles, subject to approval.",
    features: [
      {
        icon: "Video",
        label: "Book audio and video consultations",
      },
      {
        icon: "House",
        label: "Request home healthcare services",
      },
      {
        icon: "Stethoscope",
        label: "Book nurse and physiotherapy visits",
      },
      {
        icon: "Pill",
        label: "Order medicines and track your order",
      },
      {
        icon: "Siren",
        label: "Submit an emergency assistance request",
      },
      {
        icon: "FileText",
        label: "Keep track of your healthcare activities",
      },
    ],
    screenshot: {
      alt: "Screenshot of the AIM Patient App",
      placeholderLabel: "Patient app screenshot",
      screens: [
        {
          src: "/screens/patient-home.webp",
          alt: "AIM Patient App home screen",
          width: 720,
          height: 1256,
        },
      ],
    },
    storeLinks: { appStore: null, playStore: null },
  },
  {
    id: "doctor",
    name: "AIM Practitioner App",
    shortName: "Practitioner",
    audience: "For doctors, nurses & physiotherapists",
    tagline:
      "Manage consultations, appointments, and patient-related activities through one dedicated app.",
    icon: "Stethoscope",
    accent: "video",
    loginRoles: ["Doctor", "Nurse", "Physiotherapist"],
    features: [
      { icon: "Tag", label: "Set your own fees" },
      { icon: "MapPin", label: "Choose your service area" },
      { icon: "Power", label: "Go online or offline" },
      { icon: "Video", label: "Manage consultations and appointments" },
      { icon: "FileText", label: "Handle patient-related activities" },
      { icon: "Wallet", label: "Wallet with bank or UPI withdrawal" },
    ],
    screenshot: {
      alt: "Screenshot of the AIM Practitioner App",
      placeholderLabel: "Practitioner app screenshot",
      screens: [
        {
          src: "/screens/practitioner-home.webp",
          alt: "AIM Practitioner App home screen",
          width: 720,
          height: 1256,
        },
      ],
    },
    storeLinks: { appStore: null, playStore: null },
  },
  {
    id: "pharmacy-shop",
    name: "AIM Pharmacy App",
    shortName: "Pharmacy",
    audience: "For pharmacists",
    tagline:
      "Manage pharmacy activities, receive medicine orders, check medicine availability, and prepare orders for customers.",
    icon: "Store",
    accent: "success",
    loginRoles: ["Pharmacist"],
    features: [
      { icon: "ClipboardList", label: "Receive and manage medicine orders" },
      { icon: "ShieldCheck", label: "Check medicine availability" },
      { icon: "Boxes", label: "Prepare orders for customers" },
      { icon: "Truck", label: "Hand off orders for delivery" },
    ],
    screenshot: {
      alt: "Screenshot of the AIM Pharmacy App",
      placeholderLabel: "Pharmacy app screenshot",
      screens: [
        {
          src: "/screens/pharmacy-home.webp",
          alt: "AIM Pharmacy App home screen",
          width: 720,
          height: 1256,
        },
      ],
    },
    storeLinks: { appStore: null, playStore: null },
  },
  {
    id: "driver",
    name: "AIM Driver App",
    shortName: "Driver",
    audience: "For pharmacy delivery drivers",
    tagline:
      "Manage assigned pharmacy deliveries, view order details, and update delivery status.",
    icon: "Truck",
    accent: "physio",
    loginRoles: ["Pharmacy Delivery Driver"],
    features: [
      { icon: "MapPin", label: "View assigned pharmacy deliveries" },
      { icon: "Navigation", label: "Check order details and destinations" },
      { icon: "Activity", label: "Update delivery status" },
      {
        icon: "PackageCheck",
        label: "Complete pharmacy medicine deliveries",
      },
    ],
    screenshot: {
      alt: "Screenshot of the AIM Driver App",
      placeholderLabel: "Driver app screenshot",
      screens: [
        {
          src: "/screens/driver-home.webp",
          alt: "AIM Driver App home screen",
          width: 720,
          height: 1256,
        },
      ],
    },
    storeLinks: { appStore: null, playStore: null },
  },
];

/* -------------------------------------------------------------------------
 * Lookups
 * ----------------------------------------------------------------------- */

export function getService(id: ServiceId): Service {
  const service = services.find((s) => s.id === id);
  if (!service) throw new Error(`Unknown service id: ${id}`);
  return service;
}

/**
 * The accent of a service, straight from `services`. Anything that belongs to
 * a service (hero chips, flows, mockups) takes its colour from here, so a
 * service never ends up with a second colour.
 */
export function serviceAccent(id: ServiceId): AccentColor {
  return getService(id).accent;
}

export function getApp(id: AppId): AppInfo {
  const app = apps.find((a) => a.id === id);
  if (!app) throw new Error(`Unknown app id: ${id}`);
  return app;
}

/* -------------------------------------------------------------------------
 * Home: Hero
 * ----------------------------------------------------------------------- */

export interface StoreButton {
  /** Key into `AppInfo["storeLinks"]` of the patient app. */
  id: keyof AppStoreLinks;
  eyebrow: string;
  name: string;
  icon: IconName;
}

export interface HeroFloatingElement {
  id: string;
  /** Short chip text next to the animation. */
  caption: string;
  icon: IconName;
  lottie: string;
  accent: AccentColor;
  position: "top-left" | "bottom-left" | "right";
}

export interface HeroMockup {
  time: string;
  greeting: string;
  /** PLACEHOLDER user name shown in the mockup. */
  userName: string;
  searchPlaceholder: string;
  servicesLabel: string;
  /** Services shown as quick actions inside the phone. */
  quickActionIds: ServiceId[];
  /** Sample "doctor is online" card. Takes the accent of the service it shows. */
  upcoming: {
    label: string;
    title: string;
    accent: AccentColor;
    /** PLACEHOLDER doctor name. */
    doctor: string;
    status: string;
  };
  emergencyLabel: string;
  tabs: { label: string; icon: IconName }[];
}

export interface HeroContent {
  badge: string;
  headline: string;
  /** Rendered with the brand gradient, after `headline`. */
  headlineHighlight: string;
  subheading: string;
  storeButtons: StoreButton[];
  /** Shown inside a store button while its link is still a placeholder. */
  comingSoonLabel: string;
  storeGroupLabel: string;
  secondaryCta: CallToAction;
  /** Counts are derived from the data below, not hardcoded. */
  statLabels: { services: string; apps: string };
  mockup: HeroMockup;
  floating: HeroFloatingElement[];
  /** Real Patient app screen inside the hero phone frame. */
  phoneScreen: AppScreen;
}

export const hero: HeroContent = {
  badge: "All-in-one healthcare platform",
  headline: "Healthcare Made Simple,",
  headlineHighlight: "Wherever You Are.",
  subheading:
    "Connect with medical professionals, book healthcare services, and order medicines through AIM.",
  storeButtons: [
    {
      id: "appStore",
      eyebrow: "Download on the",
      name: "App Store",
      icon: "Apple",
    },
    {
      id: "playStore",
      eyebrow: "Get it on",
      name: "Google Play",
      icon: "Play",
    },
  ],
  comingSoonLabel: "Coming soon",
  storeGroupLabel: "Download App",
  secondaryCta: { label: "Explore Services", href: "#services" },
  statLabels: { services: "Healthcare Services", apps: "Connected Apps" },
  mockup: {
    time: "9:41",
    greeting: "Good morning",
    userName: "Sample User",
    searchPlaceholder: "Search for a doctor",
    servicesLabel: "Services",
    quickActionIds: [
      "audio-consultation",
      "video-consultation",
      "nurse-consultation",
      "pharmacy",
    ],
    upcoming: {
      label: "Doctor online",
      title: "Video consultation",
      accent: serviceAccent("video-consultation"),
      doctor: "Dr. Sample Name",
      status: "Ready to join",
    },
    emergencyLabel: "Request assistance",
    tabs: [
      { label: "Home", icon: "House" },
      { label: "Visits", icon: "Stethoscope" },
      { label: "Pharmacy", icon: "Pill" },
      { label: "Profile", icon: "UserRound" },
    ],
  },
  floating: [
    {
      id: "doctor",
      caption: "Talk to a doctor",
      icon: "Stethoscope",
      lottie: "/lottie/hero-doctor.json",
      accent: serviceAccent("video-consultation"),
      position: "top-left",
    },
    {
      id: "pill",
      caption: "Order medicines",
      icon: "Pill",
      lottie: "/lottie/hero-pill.json",
      accent: serviceAccent("pharmacy"),
      position: "bottom-left",
    },
    {
      id: "heart",
      caption: "Request assistance",
      icon: "HeartPulse",
      lottie: "/lottie/hero-heart.json",
      accent: serviceAccent("emergency"),
      position: "right",
    },
  ],
  phoneScreen: {
    src: "/screens/patient/services-hub.webp",
    alt: "AIM Patient App: choose from doctor, nurse, physiotherapy, pharmacy and emergency services",
    width: 720,
    height: 1492,
  },
};

/* -------------------------------------------------------------------------
 * Home: Services grid
 * ----------------------------------------------------------------------- */

export interface ServicesSectionContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  learnMoreLabel: string;
  /** Screen-reader-only connector: "Learn more [about] Audio Consultation". */
  learnMoreAbout: string;
  /** Eyebrow on the highlighted emergency card. */
  emergencyEyebrow: string;
  /** One line under the whole services grid (not inside each card). */
  screensNote: string;
}

export const servicesSection: ServicesSectionContent = {
  id: "services",
  eyebrow: "Our services",
  title: "Healthcare Services in One Place",
  description:
    "Explore healthcare services and connect with the right medical professionals through AIM.",
  learnMoreLabel: "Learn More",
  learnMoreAbout: "about",
  emergencyEyebrow: "When every minute counts",
  screensNote: "App screens shown with demo data.",
};

/* -------------------------------------------------------------------------
 * Home: Apps tabs
 * ----------------------------------------------------------------------- */

export interface AppsSectionContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tabListLabel: string;
  rolesHeading: string;
  featuresHeading: string;
  downloadHeading: string;
  /** Accessible name for the screenshot dot switcher. */
  screenSwitcherLabel: string;
  /** Use `{index}` and `{total}`. */
  screenDotLabel: string;
}

export const appsSection: AppsSectionContent = {
  id: "apps",
  eyebrow: "Our platform",
  title: "Complete Healthcare Platform",
  description:
    "AIM is one healthcare platform with apps that connect patients, practitioners and pharmacies.",
  tabListLabel: "AIM apps",
  rolesHeading: "Who can log in?",
  featuresHeading: "What you can do",
  downloadHeading: "Get the app",
  screenSwitcherLabel: "App screens",
  screenDotLabel: "Show screen {index} of {total}",
};

/** Apps shown in the home "Our platform" tabs (Driver is omitted). */
export const platformApps = apps.filter((app) => app.id !== "driver");

/* -------------------------------------------------------------------------
 * Home: How it works (medicine ordering flow)
 * ----------------------------------------------------------------------- */

export interface HowItWorksStep {
  id: string;
  /** Which app the step happens in. */
  appId: AppId | null;
  title: string;
  description: string;
  icon: IconName;
  accent: AccentColor;
}

export interface HowItWorksContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  stepLabel: string;
  /** Accent of the service the flow belongs to. */
  accent: AccentColor;
  steps: HowItWorksStep[];
  cta: CallToAction;
}

export const howItWorks: HowItWorksContent = {
  id: "how-it-works",
  eyebrow: "How it works",
  title: "Get Your Medicines in Four Easy Steps",
  description: "Order medicines through AIM and follow each step until delivery.",
  stepLabel: "Step",
  /** The whole flow is the Pharmacy service, so it uses the Pharmacy accent. */
  accent: serviceAccent("pharmacy"),
  steps: [
    {
      id: "order",
      appId: "patient",
      title: "Place Your Order",
      description:
        "Search for medicines, add them to your cart, and submit your order.",
      icon: "Smartphone",
      accent: serviceAccent("pharmacy"),
    },
    {
      id: "accept",
      appId: "pharmacy-shop",
      title: "Pharmacy Prepares Your Order",
      description:
        "The pharmacy checks medicine availability and prepares your order.",
      icon: "Store",
      accent: serviceAccent("pharmacy"),
    },
    {
      id: "pickup",
      appId: "driver",
      title: "Pharmacy Delivery Driver Is Assigned",
      description:
        "A pharmacy delivery driver is assigned to collect your prepared medicines.",
      icon: "Truck",
      accent: serviceAccent("pharmacy"),
    },
    {
      id: "delivered",
      appId: null,
      title: "Receive Your Medicines",
      description:
        "Track your order and receive your medicines at your selected address.",
      icon: "House",
      accent: serviceAccent("pharmacy"),
    },
  ],
  cta: { label: "Order Medicines", href: "/pharmacy" },
};

/* -------------------------------------------------------------------------
 * Home: visibility of sections that still hold sample content
 * ----------------------------------------------------------------------- */

/**
 * "AIM in numbers" holds SAMPLE figures. While this is `false` the section is
 * not rendered at all (the data below stays in place). Set it to `true` only
 * after every figure has been replaced with a real, verifiable number.
 * Listed in docs/owner-confirmation.md under "Must be real before launch".
 */
export const showStats: boolean = false;

/**
 * The testimonials are SAMPLES. While this is `false` the section is not
 * rendered at all (the data stays in place). Set it to `true` only after they
 * have been replaced with real, approved testimonials.
 * Listed in docs/owner-confirmation.md under "Must be real before launch".
 */
export const showTestimonials: boolean = false;

/* -------------------------------------------------------------------------
 * Home: Stats
 * ----------------------------------------------------------------------- */

export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
  icon: IconName;
  /** PLACEHOLDER figure: replace with a real, verifiable number. */
  placeholder: boolean;
}

export interface StatsContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  /** Shown under the stats while any item is a placeholder. Set to `null` once real. */
  placeholderNote: string | null;
  items: StatItem[];
}

export const stats: StatsContent = {
  id: "stats",
  eyebrow: "AIM in numbers",
  title: "Care that reaches more people every day",
  description:
    "A growing network of patients, doctors, pharmacies and drivers, all connected on one platform.",
  placeholderNote:
    "Sample figures shown for layout only. Replace with real numbers before launch.",
  items: [
    {
      id: "consultations",
      value: 25000,
      suffix: "+",
      label: "Consultations",
      description: "Audio, video and home visits completed",
      icon: "Video",
      placeholder: true,
    },
    {
      id: "doctors",
      value: 500,
      suffix: "+",
      label: "Doctors",
      description: "Practitioners on the platform",
      icon: "Stethoscope",
      placeholder: true,
    },
    {
      id: "pharmacies",
      value: 150,
      suffix: "+",
      label: "Pharmacies",
      description: "Ready to fulfil medicine orders",
      icon: "Store",
      placeholder: true,
    },
    {
      id: "deliveries",
      value: 40000,
      suffix: "+",
      label: "Deliveries",
      description: "Medicine orders delivered to homes",
      icon: "Truck",
      placeholder: true,
    },
  ],
};

/* -------------------------------------------------------------------------
 * Home: Testimonials
 * ----------------------------------------------------------------------- */

export interface Testimonial {
  id: string;
  quote: string;
  /** PLACEHOLDER name. */
  name: string;
  role: string;
  /** The app this person uses, shown as a small tag. */
  appId: AppId;
  accent: AccentColor;
  /** PLACEHOLDER quote: replace with a real, approved testimonial. */
  placeholder: boolean;
}

export interface TestimonialsContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  carouselLabel: string;
  /** Use `{current}` and `{total}`. */
  slideLabel: string;
  /** Use `{index}`. */
  dotLabel: string;
  dotsLabel: string;
  placeholderBadge: string;
  items: Testimonial[];
}

export const testimonials: TestimonialsContent = {
  id: "testimonials",
  eyebrow: "Testimonials",
  title: "What people will say about AIM",
  description:
    "Placeholder stories from patients, doctors, pharmacies and drivers. Swap in real, approved testimonials before launch.",
  carouselLabel: "Testimonials",
  slideLabel: "Testimonial {current} of {total}",
  dotLabel: "Go to testimonial {index}",
  dotsLabel: "Choose a testimonial",
  placeholderBadge: "Sample testimonial",
  items: [
    {
      id: "patient-1",
      quote:
        "I spoke to a doctor from my sofa, without having to travel anywhere.",
      name: "Sample Patient",
      role: "Patient",
      appId: "patient",
      accent: "primary",
      placeholder: true,
    },
    {
      id: "doctor-1",
      quote:
        "Consultation requests and prescriptions all live in one place, so I spend more time with patients.",
      name: "Dr. Sample Name",
      role: "General physician",
      appId: "doctor",
      accent: "video",
      placeholder: true,
    },
    {
      id: "pharmacy-1",
      quote:
        "New orders arrive clearly and I can hand them to a driver in a couple of taps. It has simplified our counter.",
      name: "Sample Pharmacist",
      role: "Pharmacist",
      appId: "pharmacy-shop",
      accent: "success",
      placeholder: true,
    },
    {
      id: "driver-1",
      quote:
        "Pickups and drop-offs are easy to follow, and the navigation takes me straight to each address.",
      name: "Sample Driver",
      role: "Pharmacy delivery driver",
      appId: "driver",
      accent: "physio",
      placeholder: true,
    },
    {
      id: "patient-2",
      quote:
        "I picked a nearby pharmacy, uploaded my parents' prescription and followed the order in the app.",
      name: "Sample Caregiver",
      role: "Patient",
      appId: "patient",
      accent: "primary",
      placeholder: true,
    },
    {
      id: "patient-3",
      quote:
        "Knowing we can request an ambulance and follow it on a map gives our whole family some peace of mind.",
      name: "Sample Parent",
      role: "Patient",
      appId: "patient",
      accent: "primary",
      placeholder: true,
    },
  ],
};

/* -------------------------------------------------------------------------
 * Home: FAQ
 * ----------------------------------------------------------------------- */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** Optional link shown under the answer (rendered by the FAQ section). */
  link?: CallToAction;
}

export interface FaqContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  contactPrompt: string;
  contactCta: CallToAction;
  items: FaqItem[];
}

export const faq: FaqContent = {
  id: "faq",
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  description: "Find answers to common questions about AIM and its services.",
  contactPrompt: "Can't find what you're looking for?",
  contactCta: { label: "Contact us", href: "/contact" },
  items: [
    {
      id: "what-is-aim",
      question: "What is AIM?",
      answer:
        "AIM is a healthcare platform that connects patients with medical professionals and healthcare services. You can book consultations, request home healthcare services, and order medicines through AIM.",
    },
    {
      id: "signup",
      question: "How do I sign up?",
      answer:
        "Download the AIM Patient App, register using your mobile number, and follow the instructions to create your account.",
    },
    {
      id: "book-consultation",
      question: "How do I book a consultation?",
      answer:
        "Open the AIM Patient App, select a consultation service, choose an available medical professional, and book your preferred appointment.",
    },
    {
      id: "after-medicine-order",
      question: "What happens after I place a medicine order?",
      answer:
        "Your order is sent to the pharmacy for availability checks and preparation. Once it is ready, the delivery process begins, and you can track the order.",
    },
    {
      id: "order-medicine",
      question: "How do I order medicines?",
      answer:
        "Open the Pharmacy section, search for the medicines you need, add them to your cart, and place your order.",
    },
    {
      id: "prescription",
      question: "Do I need a prescription to order medicines?",
      answer:
        "Some medicines require a valid prescription. You can upload your prescription when placing an order if required.",
    },
    {
      id: "payment",
      question: "How can I pay for my order?",
      answer:
        "You can choose from the payment methods available during checkout.",
    },
    {
      id: "support",
      question: "What if I need help with my order?",
      answer:
        "Contact the AIM support team through the available support options in the app or website.",
    },
    {
      id: "diagnosis",
      question: "Does AIM provide medical diagnoses?",
      answer:
        "AIM connects you with medical professionals who can assess your health concerns and provide appropriate medical advice. Medical assessments and diagnoses are provided by medical professionals, not by the AIM platform itself.",
    },
    {
      id: "multi-pharmacy",
      question: "Can I order medicines from different pharmacies?",
      answer:
        "Medicine availability may vary between pharmacies. Depending on the order and available pharmacies, your order may be fulfilled by one or more pharmacies.",
    },
    {
      id: "order-delayed",
      question: "What happens if my order is delayed?",
      answer:
        "Check your order status in the app. If you need further assistance, contact the AIM support team.",
    },
  ],
};

/* -------------------------------------------------------------------------
 * Home: Final CTA
 * ----------------------------------------------------------------------- */

export interface CtaContent {
  id: string;
  title: string;
  description: string;
  supportingText: string;
  storeGroupLabel: string;
  secondaryCta: CallToAction;
}

export const cta: CtaContent = {
  id: "download",
  title: "Your Healthcare Starts with AIM.",
  description:
    "Connect with medical professionals, book healthcare services, and order medicines with ease.",
  supportingText:
    "Download the AIM app and access healthcare services whenever you need them.",
  storeGroupLabel: "Download the AIM app",
  secondaryCta: { label: "Talk to our team", href: "/contact" },
};

/* -------------------------------------------------------------------------
 * Inner pages: shared
 * ----------------------------------------------------------------------- */

export interface PageIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface IconStep {
  icon: IconName;
  title: string;
  description: string;
}

/* -------------------------------------------------------------------------
 * /services
 * ----------------------------------------------------------------------- */

export interface ServiceCardScreen {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * Asset already includes a device bezel (marketing mockup). Cards and
   * "In the app" views show it as-is — no second CSS phone frame.
   */
  deviceMockup?: boolean;
}

export interface ServiceAppScreen {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Same meaning as on `ServiceCardScreen`. */
  deviceMockup?: boolean;
  /** Peek used on the home services grid cards. */
  card: ServiceCardScreen;
}

export interface ServicesPageContent {
  intro: PageIntro;
  /** Hub (hero visual) copy. */
  hub: {
    /** aria-label for the services hub navigation landmark. */
    ariaLabel: string;
    /** Screen-reader-only description of the centre customer illustration. */
    customerLabel: string;
    /** Screen-reader-only sentence: AIM links the customer to each service. */
    connectsLabel: string;
  };
  howAimHelpsHeading: string;
  sellingPointHeading: string;
  featuresHeading: string;
  bestForHeading: string;
  stepsHeading: string;
  /** Opens the animated How it works dialog from the info card. */
  storyOpenLabel: string;
  /** Accessible label for closing the How it works dialog. */
  storyCloseLabel: string;
  downloadCta: CallToAction;
  /**
   * Real Patient app screens for services that have one. Emergency and
   * Pharmacy are included (owner-approved). Missing ids keep the animation only.
   */
  screens: Partial<Record<ServiceId, ServiceAppScreen>>;
}

export const servicesPage: ServicesPageContent = {
  intro: {
    eyebrow: "Our services",
    title: "Healthcare Services That Connect You to the Care You Need.",
    description:
      "Explore medical consultations, home healthcare, emergency assistance, and pharmacy services through AIM. Find the right healthcare professional and access services based on your needs and location.",
  },
  hub: {
    ariaLabel: "AIM services overview",
    customerLabel:
      "A customer holding a phone at the centre of the services hub.",
    connectsLabel: "AIM connects the customer to each service.",
  },
  howAimHelpsHeading: "How AIM helps",
  sellingPointHeading: "Why choose this service?",
  featuresHeading: "Key benefits",
  bestForHeading: "Best for",
  stepsHeading: "How it works",
  storyOpenLabel: "Watch",
  storyCloseLabel: "Close how it works",
  downloadCta: { label: "Get the app", href: "/apps" },
  screens: {
    "audio-consultation": {
      // From source-screens/patient-video-new.jpeg (audio call mockup)
      src: "/screens/patient/audio-call.webp",
      alt: "AIM Patient App: Audio Consultation call with a doctor",
      width: 371,
      height: 702,
      deviceMockup: true,
      card: {
        src: "/screens/patient/audio-call-sm.webp",
        alt: "AIM Patient App screen: audio consultation call in progress",
        width: 371,
        height: 702,
        deviceMockup: true,
      },
    },
    "video-consultation": {
      // From source-screens/patient-audio-new.jpeg (video call mockup)
      src: "/screens/patient/video-call.webp",
      alt: "AIM Patient App: Video Consultation call with a doctor",
      width: 370,
      height: 700,
      deviceMockup: true,
      card: {
        src: "/screens/patient/video-call-sm.webp",
        alt: "AIM Patient App screen: video consultation call in progress",
        width: 370,
        height: 700,
        deviceMockup: true,
      },
    },
    "home-visit-consultation": {
      src: "/screens/patient/home-visit-mock.webp",
      alt: "AIM Patient App: Home-Visit Consultation, doctor on the way",
      width: 341,
      height: 655,
      deviceMockup: true,
      card: {
        src: "/screens/patient/home-visit-mock-sm.webp",
        alt: "AIM Patient App screen: home-visit consultation tracking",
        width: 341,
        height: 655,
        deviceMockup: true,
      },
    },
    "nurse-consultation": {
      src: "/screens/patient/nurse-mock.webp",
      alt: "AIM Patient App: Nurse Consultation booking",
      width: 342,
      height: 657,
      deviceMockup: true,
      card: {
        src: "/screens/patient/nurse-mock-sm.webp",
        alt: "AIM Patient App screen: nurse consultation booking",
        width: 342,
        height: 657,
        deviceMockup: true,
      },
    },
    physiotherapist: {
      src: "/screens/patient/physio-mock.webp",
      alt: "AIM Patient App: Physiotherapy session booking",
      width: 341,
      height: 653,
      deviceMockup: true,
      card: {
        src: "/screens/patient/physio-mock-sm.webp",
        alt: "AIM Patient App screen: physiotherapy home session",
        width: 341,
        height: 653,
        deviceMockup: true,
      },
    },
    emergency: {
      src: "/screens/patient/emergency-mock.webp",
      alt: "AIM Patient App: Emergency assistance, ambulance tracking",
      width: 341,
      height: 657,
      deviceMockup: true,
      card: {
        src: "/screens/patient/emergency-mock-sm.webp",
        alt: "AIM Patient App screen: emergency ambulance dispatched",
        width: 341,
        height: 657,
        deviceMockup: true,
      },
    },
    pharmacy: {
      src: "/screens/patient/pharmacy-mock.webp",
      alt: "AIM Patient App: Pharmacy order and delivery",
      width: 343,
      height: 658,
      deviceMockup: true,
      card: {
        src: "/screens/patient/pharmacy-mock-sm.webp",
        alt: "AIM Patient App screen: pharmacy order tracking",
        width: 343,
        height: 658,
        deviceMockup: true,
      },
    },
  },
};

/* -------------------------------------------------------------------------
 * /apps
 * ----------------------------------------------------------------------- */

export interface AppsPageContent {
  intro: PageIntro;
  featuresHeading: string;
  downloadHeading: string;
}

export const appsPage: AppsPageContent = {
  intro: {
    eyebrow: "Our apps",
    title: "One platform, four apps",
    description:
      "AIM is one complete healthcare platform with four apps. Patients, practitioners, pharmacists and pharmacy delivery drivers each use the app made for their role.",
  },
  featuresHeading: "Key features",
  downloadHeading: "Download",
};

/* -------------------------------------------------------------------------
 * /pharmacy
 * ----------------------------------------------------------------------- */

export interface PharmacyPageContent {
  intro: PageIntro;
  stepsSection: PageIntro & { stepLabel: string };
  steps: IconStep[];
  benefitsHeading: string;
  prescriptionNote: { title: string; body: string };
  faq: FaqContent;
}

export const pharmacyPage: PharmacyPageContent = {
  intro: {
    eyebrow: "Pharmacy",
    title: "Order medicines and get them delivered to your door",
    description:
      "Choose a nearby partner pharmacy, then upload a prescription or type the medicines you need and place the order. Follow your order, and pay the bill when it is out for delivery.",
  },
  stepsSection: {
    eyebrow: "How to order",
    title: "Order medicine in five simple steps",
    description:
      "Everything happens in the AIM Patient App, from choosing a pharmacy to receiving your order.",
    stepLabel: "Step",
  },
  steps: [
    {
      icon: "Store",
      title: "Choose a pharmacy",
      description: "Pick a nearby partner pharmacy for your order.",
    },
    {
      icon: "Search",
      title: "Upload or type",
      description:
        "Upload photos of your prescription, or type each medicine name and the quantity you need.",
    },
    {
      icon: "ClipboardList",
      title: "Place your order",
      description:
        "Choose who the order is for, check your delivery address, add any special instructions and place the order.",
    },
    {
      icon: "MapPin",
      title: "Track your order",
      description:
        "Follow the order from placed to delivered. Live tracking opens once a driver is assigned.",
    },
    {
      icon: "PackageCheck",
      title: "Pay the bill and receive",
      description:
        "When the order is out for delivery, pay the bill online or from your wallet, then share the 4-digit code with the pharmacy delivery driver.",
    },
  ],
  benefitsHeading: "Why order with AIM",
  prescriptionNote: {
    title: "A note about prescriptions",
    body: "The app asks whether you have a prescription. If you do, upload photos of it; if you don't, type each medicine name and quantity. Always follow your doctor's and pharmacist's advice.",
  },
  faq: {
    id: "pharmacy-faq",
    eyebrow: "Pharmacy FAQ",
    title: "Questions about ordering medicine",
    description: "Quick answers before you place your first order.",
    contactPrompt: "Still have a question?",
    contactCta: { label: "Contact us", href: "/contact" },
    items: [
      {
        id: "how-to-order",
        question: "How do I order medicine?",
        answer:
          "Open the AIM Patient App and choose Pharmacy. Pick a nearby partner pharmacy, upload your prescription or type the medicines you need, and place the order. Track it in the app and pay the bill when it is out for delivery.",
      },
      {
        id: "need-prescription",
        question: "Do I need a prescription?",
        answer:
          "The app asks whether you have a prescription. If you do, you upload photos of it. If you don't, you type each medicine name and the quantity you want. Always follow your doctor's and pharmacist's advice.",
      },
      {
        id: "track",
        question: "Can I track my order?",
        answer:
          "Yes. The app shows your order's status from placed to delivered, and a Track Live button opens once a pharmacy delivery driver is assigned.",
      },
      {
        id: "unavailable",
        question: "What if my pharmacy doesn't have a medicine?",
        answer:
          "When you place the order you choose whether it can be filled by your selected pharmacy only, or by other nearby pharmacies too.",
      },
      {
        id: "for-whom",
        question: "Can I order for someone else?",
        answer:
          "Yes. When you place an order you choose who it is for: yourself, a family member or someone else.",
      },
      {
        id: "payment",
        question: "How do I pay?",
        answer:
          "You pay after the pharmacy issues its bill, when the order is out for delivery. You can pay online, from your wallet, or part of each.",
      },
    ],
  },
};

/* -------------------------------------------------------------------------
 * /emergency
 * ----------------------------------------------------------------------- */

export interface EmergencyPageContent {
  intro: PageIntro;
  call: {
    label: string;
    /** PLACEHOLDER: set the real local emergency number to enable `tel:` calling. */
    number: string | null;
    placeholderLabel: string;
    helper: string;
    appCta: CallToAction;
  };
  warningSigns: { title: string; items: string[] };
  steps: PageIntro & { stepLabel: string; items: IconStep[] };
  howAimHelps: { title: string; description: string };
  prepare: { title: string; description: string; items: IconStep[] };
  disclaimer: string;
}

export const emergencyPage: EmergencyPageContent = {
  intro: {
    eyebrow: "Emergency",
    title: "Help when every minute counts",
    description:
      "In an emergency, act fast. Call your local emergency number first, then use the AIM Patient App to request an ambulance and follow it on a live map.",
  },
  call: {
    label: "Call emergency number",
    number: null,
    placeholderLabel: "[PLACEHOLDER: add local emergency number]",
    helper: "Stay calm and speak clearly.",
    appCta: { label: "Request an ambulance in the AIM Patient App", href: "/apps" },
  },
  warningSigns: {
    title: "Get emergency help right away if you or someone else has:",
    items: [
      "Chest pain or pressure",
      "Difficulty breathing",
      "Severe or uncontrolled bleeding",
      "Sudden weakness, face drooping or slurred speech",
      "Loss of consciousness or seizures",
      "A severe allergic reaction",
      "A serious injury or accident",
    ],
  },
  steps: {
    eyebrow: "What to do",
    title: "What to do in an emergency",
    description:
      "Follow these steps while you wait for help to arrive. They do not replace instructions from emergency services.",
    stepLabel: "Step",
    items: [
      {
        icon: "ShieldCheck",
        title: "Stay calm and stay safe",
        description:
          "Take a breath and move yourself and others away from any immediate danger.",
      },
      {
        icon: "Phone",
        title: "Call your local emergency number",
        description:
          "Tell them what happened, how many people need help and whether anyone is not breathing.",
      },
      {
        icon: "MapPin",
        title: "Give your exact location",
        description:
          "Give the exact address or landmarks. In the AIM Patient App you confirm your pickup address when you request an ambulance.",
      },
      {
        icon: "Activity",
        title: "Follow the instructions you are given",
        description:
          "Stay on the line until you are told it is safe to hang up, and avoid moving someone who may be seriously injured unless they are in danger.",
      },
      {
        icon: "HeartPulse",
        title: "Stay with the person until help arrives",
        description:
          "Keep them comfortable and reassured, and unlock the door or send someone to meet the responders.",
      },
    ],
  },
  howAimHelps: {
    title: "How AIM Emergency helps",
    description:
      "AIM complements, and never replaces, your local emergency number. In the AIM Patient App you can request an ambulance from a nearby hospital or a private provider and follow it on a live map.",
  },
  prepare: {
    title: "Be ready before you need it",
    description: "A few minutes now can make a real difference later.",
    items: [
      {
        icon: "Smartphone",
        title: "Install the AIM Patient App",
        description: "Have it on your phone and signed in before an emergency.",
      },
      {
        icon: "UserRound",
        title: "Request for others too",
        description:
          "You can request an ambulance for yourself, a family member or someone else.",
      },
      {
        icon: "FileText",
        title: "Save your address",
        description:
          "Add your address in the app, so it is ready when you need it.",
      },
    ],
  },
  disclaimer:
    "AIM does not replace your local emergency services. If someone's life is at risk, call your local emergency number immediately.",
};

/* -------------------------------------------------------------------------
 * /about
 * ----------------------------------------------------------------------- */

export interface AboutPageContent {
  intro: PageIntro;
  mission: { eyebrow: string; title: string; paragraphs: string[] };
  values: PageIntro & { items: IconStep[] };
  platform: PageIntro & { linkLabel: string };
  story: { title: string; body: string };
}

export const aboutPage: AboutPageContent = {
  intro: {
    eyebrow: "About us",
    title: "Making healthcare simple, connected and close to home",
    description:
      "AIM brings consultations, home care, ambulance requests and medicine orders together so people can get the care they need without the runaround.",
  },
  mission: {
    eyebrow: "Our mission",
    title: "One platform for every step of care",
    paragraphs: [
      "Getting healthcare often means juggling phone calls, travel, pharmacy trips and waiting. AIM brings consultations, home care, ambulance requests and medicine orders into one platform.",
      "Patients book and order from the AIM Patient App, while practitioners, pharmacists and pharmacy delivery drivers each use their own AIM app. Together the four apps keep everyone in sync, from the first consultation to the medicine at your door.",
    ],
  },
  values: {
    eyebrow: "What we stand for",
    title: "Principles behind the platform",
    description: "The ideas that guide how we design every service and app.",
    items: [
      {
        icon: "HeartPulse",
        title: "Care first",
        description:
          "Every feature starts with one question: does this help someone get better care?",
      },
      {
        icon: "House",
        title: "Close to home",
        description:
          "Care should reach people where they are, through calls, video, home visits and delivery.",
      },
      {
        icon: "Activity",
        title: "Connected",
        description:
          "Patients, practitioners, pharmacies and pharmacy delivery drivers work together on one platform.",
      },
      {
        icon: "ShieldCheck",
        title: "Trustworthy",
        description:
          "Clear information and honest expectations about what each service does.",
      },
    ],
  },
  platform: {
    eyebrow: "The AIM platform",
    title: "Built for everyone in the care chain",
    description:
      "Four apps, each designed for the people who use it every day.",
    linkLabel: "Explore the app",
  },
  story: {
    title: "Our story",
    body: "[PLACEHOLDER: add the AIM founding story, team and milestones here.]",
  },
};

/* -------------------------------------------------------------------------
 * /contact
 * ----------------------------------------------------------------------- */

export type ContactRole =
  "patient" | "doctor" | "pharmacy" | "driver" | "other";

export const contactRoles = [
  "patient",
  "doctor",
  "pharmacy",
  "driver",
  "other",
] as const satisfies readonly ContactRole[];

export interface ContactFormField {
  label: string;
  placeholder?: string;
}

export interface ContactPageContent {
  intro: PageIntro;
  form: {
    heading: string;
    description: string;
    requiredNote: string;
    optionalLabel: string;
    fields: {
      name: ContactFormField;
      email: ContactFormField;
      phone: ContactFormField;
      role: ContactFormField;
      message: ContactFormField;
    };
    roleOptions: { value: ContactRole; label: string }[];
    consentLabel: string;
    submitLabel: string;
    submittingLabel: string;
    errors: {
      nameRequired: string;
      emailInvalid: string;
      phoneInvalid: string;
      roleRequired: string;
      messageShort: string;
      messageLong: string;
      consentRequired: string;
    };
    success: { title: string; body: string; resetLabel: string };
  };
  details: {
    heading: string;
    description: string;
    hoursLabel: string;
    /** PLACEHOLDER. */
    hours: string;
    emergencyNote: string;
  };
}

export const contactPage: ContactPageContent = {
  intro: {
    eyebrow: "Contact",
    title: "We'd love to hear from you",
    description:
      "Questions about the apps, partnerships or joining AIM as a practitioner, pharmacist or pharmacy delivery driver? Send us a message and we'll get back to you.",
  },
  form: {
    heading: "Send us a message",
    description: "Fill in the form and our team will reply by email.",
    requiredNote: "All fields are required unless marked optional.",
    optionalLabel: "optional",
    fields: {
      name: { label: "Full name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "you@example.com" },
      phone: { label: "Phone", placeholder: "+00 000 000 0000" },
      role: { label: "I am a…", placeholder: "Select an option" },
      message: {
        label: "Message",
        placeholder: "How can we help?",
      },
    },
    roleOptions: [
      { value: "patient", label: "Patient or customer" },
      { value: "doctor", label: "Practitioner (Doctor, Nurse, Physiotherapist)" },
      { value: "pharmacy", label: "Pharmacist" },
      { value: "driver", label: "Pharmacy delivery driver" },
      { value: "other", label: "Something else" },
    ],
    consentLabel: "I agree that AIM may contact me about my message.",
    submitLabel: "Send message",
    submittingLabel: "Sending…",
    errors: {
      nameRequired: "Please enter your name (at least 2 characters).",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalid: "Please enter a valid phone number.",
      roleRequired: "Please choose the option that fits you best.",
      messageShort: "Please write at least 10 characters.",
      messageLong: "Please keep your message under 1,000 characters.",
      consentRequired: "Please confirm so we can reply to you.",
    },
    success: {
      title: "Thanks, your message is ready to send",
      body: "This form isn't connected to a server yet, so nothing has been sent. Once it is, our team will reply by email.",
      resetLabel: "Write another message",
    },
  },
  details: {
    heading: "Other ways to reach us",
    description: "Contact details will be added here before launch.",
    hoursLabel: "Support hours",
    hours: "[PLACEHOLDER: support hours]",
    emergencyNote:
      "For medical emergencies, do not use this form. Call your local emergency number or visit the Emergency page.",
  },
};
