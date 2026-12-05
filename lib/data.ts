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
 */
export type AccentColor =
  "primary" | "sky" | "indigo" | "violet" | "amber" | "emergency" | "success";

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
  tagline: "Healthcare, at your doorstep",
  description:
    "AIM is a healthcare platform that brings audio and video consultations, home visits, nurse and physiotherapist bookings, ambulance requests and medicine orders to one place.",
  socialServicesLine: "Consultations · Nursing · Ambulance · Pharmacy",
  homeLabel: "AIM, go to homepage",
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Apps", href: "/apps" },
    { label: "Pharmacy", href: "/pharmacy" },
    franchiseNavLink,
    joinNavLink,
    { label: "Emergency", href: "/emergency", emphasis: "emergency" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  /**
   * Name of the partner app: "Healthcare Partner" (docs/owner-confirmation.md, J1).
   * Used on /join/doctor.
   */
  partnerApp: { name: "Healthcare Partner" },
  downloadCta: { label: "Download App", href: "/apps" },
  menu: {
    openLabel: "Open menu",
    closeLabel: "Close menu",
    navLabel: "Main navigation",
  },
  skipToContentLabel: "Skip to content",
  footer: {
    blurb:
      "One platform for consultations, care at home, ambulance requests and medicines, built for patients, doctors, pharmacies and drivers.",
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
      { label: "Phone", value: "[PLACEHOLDER: phone number]" },
      { label: "Email", value: "[PLACEHOLDER: email address]" },
      { label: "Address", value: "[PLACEHOLDER: office address]" },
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
  /** Longer description for the /services detail section. */
  overview: string;
  /** Who or what the service suits (short tags; Physiotherapist lists its app categories). */
  bestFor: string[];
  /** How the service works, in order (3 short steps). Follows the Patient app flow. */
  steps: string[];
  /** Key of the lucide icon in `lib/icons.ts`. */
  icon: IconName;
  /** Lottie JSON under /public/lottie/. A placeholder shows if it's missing. */
  lottie: string;
  accent: AccentColor;
  features: string[];
  href: string;
  /** Overrides the default "Learn more" action on the service card. */
  cta?: CallToAction;
}

export const services: Service[] = [
  {
    id: "audio-consultation",
    title: "Audio Consultation",
    shortDescription:
      "Request an instant call with an online doctor and talk by phone, without travelling.",
    icon: "Phone",
    lottie: "/lottie/doctor-audio.json",
    accent: "sky",
    overview:
      "Pick a doctor who is online, add your symptoms, pay in the app and talk by phone. There is no appointment time to choose: once your request is made, you start the call from the app.",
    bestFor: [
      "Quick questions for a doctor",
      "Talking to a doctor without travelling",
      "Describing how you feel by voice",
    ],
    steps: [
      "Pick a doctor who is online and add your symptoms",
      "Pay in the app, or use your wallet",
      "Start the call with your doctor from the app",
    ],
    features: [
      "Instant call with an online doctor",
      "Add symptoms, photos or a voice note first",
      "Pay online or from your wallet",
      "Book for yourself or a family member",
    ],
    href: "/services#audio-consultation",
  },
  {
    id: "video-consultation",
    title: "Video Consultation",
    shortDescription:
      "Request an instant video call with an online doctor, right from your phone.",
    icon: "Video",
    lottie: "/lottie/doctor-video.json",
    accent: "primary",
    overview:
      "Pick a doctor who is online, add your symptoms, pay in the app and join a video call. There is no appointment time to choose: once your request is made, you join the call from the app.",
    bestFor: [
      "Talking to a doctor face to face",
      "Showing a doctor what is bothering you",
      "Seeing a doctor without travelling",
    ],
    steps: [
      "Pick a doctor who is online and add your symptoms",
      "Pay in the app, or use your wallet",
      "Join the video call with your doctor from the app",
    ],
    features: [
      "Instant video call with an online doctor",
      "Search doctors by name and filter by distance or fees",
      "Add symptoms, photos or a voice note first",
      "Pay online or from your wallet",
    ],
    href: "/services#video-consultation",
  },
  {
    id: "home-visit-consultation",
    title: "Home-Visit Consultation",
    shortDescription:
      "Request a doctor to visit your address and follow their journey on a live map.",
    icon: "House",
    lottie: "/lottie/doctor-home-visit.json",
    accent: "indigo",
    overview:
      "Request a doctor to come to the address you choose. There is no date or time to pick: send your request, and once a doctor accepts you can follow their status and route on a live map. You pay in the app.",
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
      "Doctor visits the address you choose",
      "No time to pick: just send a request",
      "Live map and status once a doctor accepts",
      "Pay online or from your wallet",
    ],
    href: "/services#home-visit-consultation",
  },
  {
    id: "nurse-consultation",
    title: "Nurse Consultation",
    shortDescription:
      "Book a nurse to visit your home: choose the care you need, pick dates and times, and pay in the app.",
    icon: "Stethoscope",
    lottie: "/lottie/nurse.json",
    accent: "violet",
    overview:
      "Book a nurse to visit your home. Choose the type of nurse and the care you need, pick dates and times on a calendar and pay in the app. Once a nurse accepts, you see their details and can track them live.",
    bestFor: [
      "Visits planned for dates you choose",
      "Longer nursing shifts",
      "Booking a nurse for a family member",
    ],
    steps: [
      "Choose the type of nurse and the care you need",
      "Pick dates and times on the calendar and pay in the app",
      "Get confirmation when a nurse accepts, then track them live",
    ],
    features: [
      "Choose the type of nurse and the care you need",
      "Pick dates and times on a calendar",
      "Pay online or from your wallet",
      "Nurse details and live tracking once accepted",
    ],
    href: "/services#nurse-consultation",
  },
  {
    id: "physiotherapist",
    title: "Physiotherapist",
    shortDescription:
      "Book a physiotherapist for sessions at home: choose a category and dates, then pay in the app.",
    icon: "Activity",
    lottie: "/lottie/physio.json",
    accent: "amber",
    overview:
      "Physiotherapy sessions at your home. Choose a physiotherapy category and dates, check a physiotherapist's available times and book a home session. Once a physiotherapist accepts, you can call them, see their ETA and track them live.",
    bestFor: [
      "Musculoskeletal Physiotherapy",
      "Neurological Physiotherapy",
      "Cardio-Respiratory Physiotherapy",
      "Pediatric Physiotherapy",
      "Geriatric Physiotherapy",
      "Post-Operative Physiotherapy",
      "Sports Physiotherapy",
      "Rehabilitation Physiotherapy",
    ],
    steps: [
      "Choose a physiotherapy category and dates",
      "Check available times, then book and pay in the app",
      "Once accepted, call, check the ETA and track live",
    ],
    features: [
      "Sessions at your home",
      "Choose a category and dates",
      "Check a physiotherapist's available times",
      "Pay online or from your wallet",
    ],
    href: "/services#physiotherapist",
  },
  {
    id: "emergency",
    title: "Emergency",
    shortDescription:
      "Request an ambulance from a nearby hospital or a private provider and follow it on a live map.",
    icon: "Siren",
    lottie: "/lottie/emergency.json",
    accent: "emergency",
    overview:
      "AIM Emergency is for requesting an ambulance. Confirm your pickup address, choose a nearby hospital or a private ambulance, and follow the ambulance on a live map once it is accepted. It complements, and never replaces, your local emergency number.",
    bestFor: [
      "Needing an ambulance",
      "Requesting one for a family member or someone else",
      "Following where your ambulance is",
    ],
    steps: [
      "Confirm your pickup address",
      "Choose a nearby hospital or a private ambulance",
      "Follow the ambulance on a live map",
    ],
    features: [
      "Ambulance from a nearby hospital or a private provider",
      "Pick a hospital on the map, or any nearby one",
      "Share your pickup point",
      "Provider details, call button and live tracking",
    ],
    href: "/emergency",
    cta: { label: "Request an Ambulance", href: "/emergency" },
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    shortDescription:
      "Choose a nearby partner pharmacy, upload a prescription or type the medicines you need, place the order and track it.",
    icon: "Pill",
    lottie: "/lottie/pharmacy.json",
    accent: "success",
    overview:
      "Choose a nearby partner pharmacy first, then upload your prescription or type the names of the medicines you need and place the order. Follow your order in the app and pay the bill when it is out for delivery.",
    bestFor: [
      "Ordering for yourself or a family member",
      "Getting medicines without a trip to the shop",
      "Following your order step by step",
    ],
    steps: [
      "Choose a nearby partner pharmacy",
      "Upload a prescription or type your medicines, then place the order",
      "Track the order and pay the bill when it is out for delivery",
    ],
    features: [
      "Choose a nearby partner pharmacy",
      "Upload a prescription or type medicine names, then place the order",
      "Track your order, with live tracking once a driver is assigned",
      "Pay the bill when it is out for delivery",
    ],
    href: "/pharmacy",
    cta: { label: "Order Medicine", href: "/pharmacy" },
  },
];

/* -------------------------------------------------------------------------
 * Apps
 * ----------------------------------------------------------------------- */

export type AppId = "patient" | "doctor" | "pharmacy-shop" | "driver";

export interface AppScreenshot {
  /** Path under /public/screenshots/. `null` renders the placeholder frame. */
  src: string | null;
  alt: string;
  /** Caption shown inside the placeholder frame. */
  placeholderLabel: string;
}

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
  /** Headline features. The Patient app lists the top features from the content audit. */
  features: AppFeature[];
  screenshot: AppScreenshot;
  storeLinks: AppStoreLinks;
}

export const apps: AppInfo[] = [
  {
    id: "patient",
    name: "AIM Patient",
    shortName: "Patient",
    audience: "For patients & customers",
    tagline:
      "Talk to a doctor, book care at home, order medicines and request an ambulance, all from one app.",
    icon: "UserRound",
    accent: "primary",
    features: [
      {
        icon: "Video",
        label: "Talk to an online doctor by phone or video, and pay in the app",
      },
      {
        icon: "House",
        label: "Request a doctor to visit your saved address and track them on a map",
      },
      {
        icon: "Stethoscope",
        label: "Book a home nurse: choose the care, pick dates and times",
      },
      {
        icon: "Activity",
        label: "Book home physiotherapy: choose a category and dates",
      },
      {
        icon: "Pill",
        label: "Choose a nearby pharmacy, upload a prescription or type medicines, then follow your order",
      },
      {
        icon: "Siren",
        label: "Request an ambulance and follow it on a live map",
      },
      {
        icon: "FileText",
        label: "Keep prescriptions and reports together, and add family members",
      },
    ],
    screenshot: {
      src: null,
      alt: "Screenshot of the AIM Patient app",
      placeholderLabel: "Patient app screenshot",
    },
    storeLinks: { appStore: null, playStore: null },
  },
  {
    id: "doctor",
    name: "AIM Doctor",
    shortName: "Doctor",
    audience: "For doctors & care partners",
    tagline:
      "Audio, video and home visits and prescriptions, all in one app.",
    icon: "Stethoscope",
    accent: "indigo",
    features: [
      { icon: "Tag", label: "Set your own fees" },
      { icon: "MapPin", label: "Choose your service area" },
      { icon: "Power", label: "Go online or offline" },
      { icon: "Video", label: "Audio, video and home visits in one app" },
      { icon: "FileText", label: "Write prescriptions in the app" },
      { icon: "Wallet", label: "Wallet with bank or UPI withdrawal" },
    ],
    screenshot: {
      src: null,
      alt: "Screenshot of the AIM Doctor app",
      placeholderLabel: "Doctor app screenshot",
    },
    storeLinks: { appStore: null, playStore: null },
  },
  {
    id: "pharmacy-shop",
    name: "AIM Pharmacy Shop",
    shortName: "Pharmacy Shop",
    audience: "For pharmacies & medicine shops",
    tagline:
      "Receive medicine orders, manage stock and reach more patients nearby.",
    icon: "Store",
    accent: "success",
    features: [
      { icon: "ClipboardList", label: "Receive and confirm incoming orders" },
      { icon: "ShieldCheck", label: "View the prescriptions patients upload" },
      { icon: "Boxes", label: "Manage inventory and availability" },
      { icon: "Truck", label: "Hand off orders to delivery drivers" },
    ],
    screenshot: {
      src: null,
      alt: "Screenshot of the AIM Pharmacy Shop app",
      placeholderLabel: "Pharmacy shop app screenshot",
    },
    storeLinks: { appStore: null, playStore: null },
  },
  {
    id: "driver",
    name: "AIM Driver",
    shortName: "Driver",
    audience: "For delivery & emergency drivers",
    tagline:
      "Pick up and deliver medicines or respond to emergencies with clear navigation.",
    icon: "Truck",
    accent: "amber",
    features: [
      { icon: "MapPin", label: "Receive nearby pickup and delivery requests" },
      { icon: "Navigation", label: "Turn-by-turn navigation to every stop" },
      { icon: "Activity", label: "Update order status in real time" },
      {
        icon: "PackageCheck",
        label: "Confirm delivery with proof of handover",
      },
      { icon: "Wallet", label: "View completed trips and earnings" },
    ],
    screenshot: {
      src: null,
      alt: "Screenshot of the AIM Driver app",
      placeholderLabel: "Driver app screenshot",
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
}

export const hero: HeroContent = {
  badge: "All-in-one healthcare platform",
  headline: "Complete healthcare,",
  headlineHighlight: "right where you are",
  subheading:
    "Talk to a doctor by audio or video, request a home visit, book a nurse or physiotherapist, request an ambulance and order medicines, all from one app.",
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
  storeGroupLabel: "Download the AIM app",
  secondaryCta: { label: "Explore services", href: "#services" },
  statLabels: { services: "Care services", apps: "Connected apps" },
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
    emergencyLabel: "Request an ambulance",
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
      caption: "Request an ambulance",
      icon: "HeartPulse",
      lottie: "/lottie/hero-heart.json",
      accent: serviceAccent("emergency"),
      position: "right",
    },
  ],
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
}

export const servicesSection: ServicesSectionContent = {
  id: "services",
  eyebrow: "Our services",
  title: "Everything you need for your health, in one place",
  description:
    "From a quick call with a doctor to medicines at your door, AIM brings seven connected services together.",
  learnMoreLabel: "Learn more",
  learnMoreAbout: "about",
  emergencyEyebrow: "When every minute counts",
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
  featuresHeading: string;
  downloadHeading: string;
}

export const appsSection: AppsSectionContent = {
  id: "apps",
  eyebrow: "Our apps",
  title: "Four apps, one connected platform",
  description:
    "Patients, doctors, pharmacies and drivers each get an app built for their job, all working together behind the scenes.",
  tabListLabel: "AIM apps",
  featuresHeading: "What you can do",
  downloadHeading: "Get the app",
};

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
  title: "From order to delivery in four steps",
  description: "Here is what happens every time you order medicine with AIM.",
  stepLabel: "Step",
  /** The whole flow is the Pharmacy service, so it uses the Pharmacy accent. */
  accent: serviceAccent("pharmacy"),
  steps: [
    {
      id: "order",
      appId: "patient",
      title: "You place the order",
      description:
        "In the AIM Patient app, choose a nearby partner pharmacy, then upload your prescription or type the medicines you need and place the order.",
      icon: "Smartphone",
      accent: serviceAccent("pharmacy"),
    },
    {
      id: "accept",
      appId: "pharmacy-shop",
      title: "Pharmacy prepares",
      description:
        "The pharmacy reviews your order, prepares the medicines and issues the bill.",
      icon: "Store",
      accent: serviceAccent("pharmacy"),
    },
    {
      id: "pickup",
      appId: "driver",
      title: "Driver is assigned",
      description:
        "A delivery driver is assigned to your order, and you can track it live in the app.",
      icon: "Truck",
      accent: serviceAccent("pharmacy"),
    },
    {
      id: "delivered",
      appId: null,
      title: "Pay and receive",
      description:
        "When the order is out for delivery, pay the bill in the app and share the 4-digit code with the delivery partner.",
      icon: "House",
      accent: serviceAccent("pharmacy"),
    },
  ],
  cta: { label: "Order Medicine", href: "/pharmacy" },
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
      description: "Care partners on the platform",
      icon: "Stethoscope",
      placeholder: true,
    },
    {
      id: "pharmacies",
      value: 150,
      suffix: "+",
      label: "Partner pharmacies",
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
      accent: "indigo",
      placeholder: true,
    },
    {
      id: "pharmacy-1",
      quote:
        "New orders arrive clearly and I can hand them to a driver in a couple of taps. It has simplified our counter.",
      name: "Sample Pharmacist",
      role: "Pharmacy owner",
      appId: "pharmacy-shop",
      accent: "success",
      placeholder: true,
    },
    {
      id: "driver-1",
      quote:
        "Pickups and drop-offs are easy to follow, and the navigation takes me straight to each address.",
      name: "Sample Driver",
      role: "Delivery partner",
      appId: "driver",
      accent: "amber",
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
  title: "Frequently asked questions",
  description: "Quick answers about how AIM works.",
  contactPrompt: "Can't find what you're looking for?",
  contactCta: { label: "Contact us", href: "/contact" },
  items: [
    {
      id: "what-is-aim",
      question: "What is AIM?",
      answer:
        "AIM is a healthcare platform that brings audio and video consultations, home visits, nurse and physiotherapist bookings, ambulance requests and medicine orders together in one place.",
    },
    {
      id: "signup",
      question: "How do I sign up?",
      answer:
        "Download the AIM Patient app, enter your details and your mobile number, and confirm it with a one-time code (OTP). You then save your address and accept the Terms & Conditions.",
    },
    {
      id: "book-consultation",
      question: "How do I talk to a doctor?",
      answer:
        "Open the AIM Patient app and choose Audio or Video Consultation. Pick a doctor who is online, add your symptoms, pay in the app and start the call. There is no appointment time to pick. For a home visit you send a request for your address, and for a nurse or physiotherapist you pick dates and times.",
    },
    {
      id: "emergency",
      question: "What happens when I request an ambulance?",
      answer:
        "In the Patient app you confirm your pickup address and choose a nearby hospital or a private ambulance. Once your request is accepted you can see the provider's details and follow the ambulance on a live map. In a life-threatening situation, always contact your local emergency number as well.",
    },
    {
      id: "order-medicine",
      question: "How do I order medicines?",
      answer:
        "In the Patient app, choose a nearby partner pharmacy, then upload your prescription or type the medicines you need and place the order. You can track it in the app and pay the bill when it is out for delivery.",
    },
    {
      id: "prescription",
      question: "Do I need a prescription to order medicines?",
      answer:
        "The app asks whether you have a prescription. If you do, you upload photos of it. If you don't, you type each medicine name and the quantity you want. Always follow your doctor's and pharmacist's advice.",
    },
    {
      id: "payment",
      question: "How do I pay?",
      answer:
        "You pay in the app, online or from your AIM wallet. For medicine orders you pay the pharmacy's bill when the order is out for delivery.",
    },
    {
      id: "support",
      question: "What if I need help with the app?",
      answer:
        "You can raise a support ticket from the app, follow the replies in the ticket and rate the help you received.",
    },
    {
      id: "diagnosis",
      question: "Does this website give a diagnosis?",
      answer:
        "No. The information on this website is general and is not a diagnosis. For medical advice, talk to a doctor.",
    },
    {
      id: "partners",
      question: "I'm a doctor, pharmacy or driver. How do I join?",
      answer:
        "Each role has its own AIM app: AIM Doctor, AIM Pharmacy Shop and AIM Driver. Download the one that matches your role and follow the sign-up steps, or contact us to learn more. You can start on the Join AIM page.",
      link: { label: "Join AIM", href: "/join" },
    },
    {
      id: "download",
      question: "Where can I download the apps?",
      answer:
        "The apps will be available on the App Store and Google Play. Store links are coming soon, so check back here for the latest.",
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
  storeGroupLabel: string;
  secondaryCta: CallToAction;
}

export const cta: CtaContent = {
  id: "download",
  title: "Take better care of your health, starting today",
  description:
    "Download the AIM app to talk to a doctor, order medicines and request an ambulance, all in one place.",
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

export interface ServicesPageContent {
  intro: PageIntro;
  /** Hub (hero visual) copy. */
  hub: {
    /** aria-label for the services hub navigation landmark. */
    ariaLabel: string;
  };
  featuresHeading: string;
  bestForHeading: string;
  stepsHeading: string;
  downloadCta: CallToAction;
}

export const servicesPage: ServicesPageContent = {
  intro: {
    eyebrow: "Our services",
    title: "Seven ways AIM looks after your health",
    description:
      "Talk to a doctor by audio or video, request a home visit, book a nurse or physiotherapist, request an ambulance and order medicines, all in one place.",
  },
  hub: { ariaLabel: "AIM services overview" },
  featuresHeading: "What's included",
  bestForHeading: "Best for",
  stepsHeading: "How it works",
  downloadCta: { label: "Get the app", href: "/apps" },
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
    title: "Four apps, built for everyone in the care chain",
    description:
      "Patients, doctors, pharmacies and drivers each get an app designed for their job. Together they keep care, medicines and deliveries moving.",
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
      "Everything happens in the AIM Patient app, from choosing a pharmacy to receiving your order.",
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
        "When the order is out for delivery, pay the bill online or from your wallet, then share the 4-digit code with the delivery partner.",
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
          "Open the AIM Patient app and choose Pharmacy. Pick a nearby partner pharmacy, upload your prescription or type the medicines you need, and place the order. Track it in the app and pay the bill when it is out for delivery.",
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
          "Yes. The app shows your order's status from placed to delivered, and a Track Live button opens once a driver is assigned.",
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
      "In an emergency, act fast. Call your local emergency number first, then use the AIM Patient app to request an ambulance and follow it on a live map.",
  },
  call: {
    label: "Call emergency number",
    number: null,
    placeholderLabel: "[PLACEHOLDER: add local emergency number]",
    helper: "Stay calm and speak clearly.",
    appCta: { label: "Request an ambulance in the AIM app", href: "/apps" },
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
          "Give the exact address or landmarks. In the AIM Patient app you confirm your pickup address when you request an ambulance.",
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
      "AIM complements, and never replaces, your local emergency number. In the Patient app you can request an ambulance from a nearby hospital or a private provider and follow it on a live map.",
  },
  prepare: {
    title: "Be ready before you need it",
    description: "A few minutes now can make a real difference later.",
    items: [
      {
        icon: "Smartphone",
        title: "Install the AIM Patient app",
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
      "Getting healthcare often means juggling phone calls, travel, pharmacy trips and waiting. AIM brings consultations, home care, ambulance requests and medicine orders into a single, connected app.",
      "Patients book and order from one app, while doctors, pharmacies and drivers each have their own app that keeps everyone in sync, from the first consultation to the medicine at your door.",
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
          "Patients, doctors, pharmacies and drivers work together on one platform.",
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
      "Questions about the apps, partnerships or joining AIM as a doctor, pharmacy or driver? Send us a message and we'll get back to you.",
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
      { value: "doctor", label: "Doctor or care partner" },
      { value: "pharmacy", label: "Pharmacy or medicine shop" },
      { value: "driver", label: "Driver" },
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
