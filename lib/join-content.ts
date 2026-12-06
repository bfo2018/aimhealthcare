/**
 * ALL copy for the public "Join AIM" section (/join and /join/doctor).
 * Components must read text from here, never hardcode it.
 *
 * Content rules (from docs/content-audit/03-doctor-partner-app.md, the
 * "safe to claim" list, and the project brief):
 *  - no commission or service-charge percentages, cancellation penalties,
 *    payout limits or payout timings, earnings or income claims;
 *  - no "guaranteed", "verified" or "certified" wording;
 *  - the only partner types are Doctor, Nurse and Physiotherapist;
 *  - clinics appear only as "doctors can manage their clinic queue";
 *  - "AIM reviews every profile before a partner can go online" is stated
 *    without saying how the review works;
 *  - prescriptions: "write prescriptions in the app", for doctors only.
 *
 * `{app}` is replaced with `siteConfig.partnerApp.name` (see `fillApp`), so
 * the AIM Practitioner App name is defined in one place. Content rules live in
 * docs/CONTENT_GUIDELINES.md.
 *
 * Only TYPE imports from `@/lib/data` are allowed here: `lib/data.ts` imports
 * the nav and footer links below, so a runtime import would be circular.
 */

import type {
  AccentColor,
  AppId,
  CallToAction,
  FaqContent,
  NavLink,
} from "@/lib/data";
import type { BreadcrumbItem, PageMeta, SectionIntro } from "@/lib/franchise-content";
import type { IconName } from "@/lib/icons";

/** Replaces `{app}` with the partner app's name. */
export function fillApp(text: string, appName: string): string {
  return text.replaceAll("{app}", appName);
}

/* -------------------------------------------------------------------------
 * Shared: navigation, footer, breadcrumbs, download button
 * ----------------------------------------------------------------------- */

/** Added to the Navbar by `lib/data.ts`. */
export const joinNavLink: NavLink = { label: "Join AIM", href: "/join" };

export const joinDoctorHref = "/join/doctor";
export const joinPharmacyHref = "/join/pharmacy";
export const joinDriverHref = "/join/driver";

/**
 * Official Pharmacy and Driver app names. Must match `apps` in `lib/data.ts`
 * (`pharmacy-shop`, `driver`). Store links are the existing `null` placeholders
 * on those entries.
 */
export const joinApps: Record<
  "shop" | "driver",
  { id: AppId; name: string; downloadLabel: string }
> = {
  shop: {
    id: "pharmacy-shop",
    name: "AIM Pharmacy App",
    downloadLabel: "Download the AIM Pharmacy App",
  },
  driver: {
    id: "driver",
    name: "AIM Driver App",
    downloadLabel: "AIM Driver App",
  },
};

/** The footer's "Join" column, added by `lib/data.ts`. */
export const joinFooter: { heading: string; links: NavLink[] } = {
  heading: "Join",
  links: [
    {
      label: "Practitioner (Doctor, Nurse, Physiotherapist)",
      href: joinDoctorHref,
    },
    { label: "Pharmacist", href: joinPharmacyHref },
    { label: "Franchise partner", href: "/franchise" },
  ],
};

export const joinBreadcrumbs = {
  home: { name: "Home", href: "/" } satisfies BreadcrumbItem,
  join: { name: "Join AIM", href: "/join" } satisfies BreadcrumbItem,
  doctor: {
    name: "Practitioner (Doctor, Nurse, Physiotherapist)",
    href: joinDoctorHref,
  } satisfies BreadcrumbItem,
  pharmacy: {
    name: "Pharmacist",
    href: joinPharmacyHref,
  } satisfies BreadcrumbItem,
  driver: {
    name: "Pharmacy delivery driver",
    href: joinDriverHref,
  } satisfies BreadcrumbItem,
};

/**
 * The download call to action. The store links are the existing placeholders
 * on the AIM Practitioner App entry in `lib/data.ts`; until a real link exists
 * the button is inert and says so. No store is ever named.
 */
export const joinDownload = {
  /** `{app}` is the full official app name (already includes "App"). */
  label: "Download the {app}",
  /** Shown on the inert button while there is no store link yet. */
  comingSoon: "Coming soon",
  /** Where the button goes when more than one store link exists. */
  chooserHref: "/apps#doctor",
};

/* -------------------------------------------------------------------------
 * /join (hub)
 * ----------------------------------------------------------------------- */

export interface JoinOption {
  id: "healthcare" | "franchise" | "pharmacy" | "driver";
  /** Only enabled options are shown on /join. */
  enabled: boolean;
  icon: IconName;
  accent: AccentColor;
  title: string;
  /** One line. */
  description: string;
  /** Small tag next to the title, for example "By invitation". */
  tag?: string;
  /** The single button on the card. */
  cta: CallToAction;
}

export interface JoinHubContent {
  meta: PageMeta;
  headingId: string;
  headline: string;
  line: string;
  optionsLabel: string;
  options: JoinOption[];
}

export const joinHub: JoinHubContent = {
  meta: {
    title: "Join AIM",
    description:
      "Join AIM as a practitioner (doctor, nurse or physiotherapist), a pharmacist or a franchise partner. Pharmacy delivery drivers join by invitation.",
  },
  headingId: "join-hub-heading",
  headline: "Join AIM",
  line: "Choose how you would like to work with us.",
  optionsLabel: "Ways to join AIM",
  options: [
    {
      id: "healthcare",
      enabled: true,
      icon: "Stethoscope",
      accent: "primary",
      title: "Practitioner (Doctor, Nurse, Physiotherapist)",
      description: "For doctors, nurses and physiotherapists.",
      cta: { label: "Join as a practitioner", href: joinDoctorHref },
    },
    {
      id: "franchise",
      enabled: true,
      icon: "MapPinned",
      accent: "primary",
      title: "Franchise partner",
      description: "Bid for a zone and run AIM in your area.",
      cta: { label: "Explore the franchise", href: "/franchise" },
    },
    {
      id: "pharmacy",
      enabled: true,
      icon: "Store",
      accent: "success",
      title: "Pharmacist",
      description:
        "Receive medicine orders and hand them to pharmacy delivery drivers.",
      cta: { label: "Join as a pharmacist", href: joinPharmacyHref },
    },
    {
      id: "driver",
      enabled: true,
      icon: "Truck",
      accent: "physio",
      title: "Pharmacy delivery driver",
      description: "Driver accounts are set up by AIM.",
      tag: "By invitation",
      cta: { label: "See how it works", href: joinDriverHref },
    },
  ],
};

/* -------------------------------------------------------------------------
 * /join/doctor
 * ----------------------------------------------------------------------- */

export interface PartnerRole {
  id: "doctor" | "nurse" | "physio";
  label: string;
  icon: IconName;
  /** 3-4 points. */
  canDo: string[];
  /** Names only. */
  documents: string[];
}

export interface PartnerStep {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface JoinDoctorPageContent {
  meta: PageMeta;
  hero: {
    headingId: string;
    badge: string;
    headline: string;
    headlineHighlight: string;
    subheading: string;
    secondaryCta: CallToAction;
    illustrationLabel: string;
    illustrationPause: string;
    illustrationPlay: string;
  };
  roles: {
    intro: SectionIntro;
    tabListLabel: string;
    canDoHeading: string;
    documentsHeading: string;
    documentsNote: string;
    items: PartnerRole[];
  };
  benefits: {
    intro: SectionIntro;
    items: { icon: IconName; title: string; description: string }[];
  };
  process: {
    intro: SectionIntro;
    /** Anchor id of the section (the hero's secondary CTA points at it). */
    sectionId: string;
    stepLabel: string;
    timelineLabel: string;
    steps: PartnerStep[];
  };
  faq: FaqContent;
  finalCta: {
    headingId: string;
    title: string;
    description: string;
    contact: CallToAction;
  };
}

const documents = [
  "Profile photo",
  "Government ID",
  "Qualification certificates",
  "Council registration number and certificate",
  "Work experience",
  "Working address",
];

export const joinDoctorPage: JoinDoctorPageContent = {
  meta: {
    title: "Join AIM as a practitioner",
    description:
      "Doctors, nurses and physiotherapists can join AIM. Download the {app}, complete your profile and go online once AIM has reviewed it.",
  },
  hero: {
    headingId: "join-doctor-hero-heading",
    badge: "For practitioners",
    headline: "Join AIM as a",
    headlineHighlight: "Practitioner (Doctor, Nurse, Physiotherapist)",
    subheading:
      "Doctors, nurses and physiotherapists use the AIM Practitioner App to go online and receive patient requests.",
    secondaryCta: { label: "See how to join", href: "#how-to-join" },
    illustrationLabel:
      "A doctor's phone rings with a patient request. The doctor accepts it and a checkmark appears.",
    illustrationPause: "Pause animation",
    illustrationPlay: "Play animation",
  },
  roles: {
    intro: {
      headingId: "join-roles-heading",
      eyebrow: "Your role",
      title: "What you can do in the app",
      description: "Pick your role to see what the app offers and what to have ready.",
    },
    tabListLabel: "Practitioner role",
    canDoHeading: "What you can do",
    documentsHeading: "Documents you need",
    documentsNote: "The app shows exactly what is needed for your role.",
    items: [
      {
        id: "doctor",
        label: "Doctor",
        icon: "Stethoscope",
        canDo: [
          "Offer audio, video and home visits from one app",
          "Set your own fee for each",
          "Write prescriptions in the app",
          "Manage your clinic queue",
        ],
        documents,
      },
      {
        id: "nurse",
        label: "Nurse",
        icon: "HeartPulse",
        canDo: [
          "Offer home nursing visits",
          "Choose the services you offer from a list",
          "Choose your service area, radius and working addresses",
          "Go online or offline whenever you like",
        ],
        documents,
      },
      {
        id: "physio",
        label: "Physiotherapist",
        icon: "Activity",
        canDo: [
          "Offer home physiotherapy sessions",
          "Set your own session fee",
          "Choose your service area, radius and working addresses",
          "Go online or offline and set your holidays",
        ],
        documents,
      },
    ],
  },
  benefits: {
    intro: {
      headingId: "join-benefits-heading",
      eyebrow: "Why AIM",
      title: "Built around how you work",
    },
    items: [
      {
        icon: "Tag",
        title: "Set your own fees",
        description:
          "Doctors set audio, video and home-visit fees. Physiotherapists set a session fee. Nurses choose services from a list.",
      },
      {
        icon: "MapPinned",
        title: "Choose where you work",
        description: "Set your service area, radius and working addresses.",
      },
      {
        icon: "Power",
        title: "Go online when you're ready",
        description:
          "Switch each service online or offline, and set your holidays.",
      },
      {
        icon: "Wallet",
        title: "Earnings go to a wallet",
        description: "Withdraw to your bank account or UPI.",
      },
    ],
  },
  process: {
    intro: {
      headingId: "join-process-heading",
      eyebrow: "How to join",
      title: "Five steps to go online",
    },
    sectionId: "how-to-join",
    stepLabel: "Step",
    timelineLabel: "How to join AIM as a practitioner",
    steps: [
      {
        id: "register",
        icon: "Download",
        title: "Download the app and register with your mobile number",
        description: "Open the {app} and sign up.",
      },
      {
        id: "profile",
        icon: "FileText",
        title: "Complete your profile and upload your documents",
        description: "The app shows what is still missing.",
      },
      {
        id: "area-fees",
        icon: "MapPinned",
        title: "Set your service area and fees",
        description:
          "Pick where you work, then set your fees or choose your services.",
      },
      {
        id: "review",
        icon: "ClipboardList",
        title: "AIM reviews your profile",
        description:
          "AIM reviews every profile before a practitioner can go online.",
      },
      {
        id: "online",
        icon: "Power",
        title: "Go online and start receiving requests",
        description: "Switch on the services you offer. Requests arrive in the app.",
      },
    ],
  },
  faq: {
    id: "join-faq",
    eyebrow: "FAQ",
    title: "Common questions",
    description: "Short answers about joining as a practitioner.",
    contactPrompt: "Still have a question?",
    contactCta: { label: "Contact us", href: "/contact" },
    items: [
      {
        id: "who-can-join",
        question: "Who can join?",
        answer:
          "Doctors, nurses and physiotherapists can register in the {app}. You will need your qualification certificates and your council registration details.",
      },
      {
        id: "documents",
        question: "What documents do I need?",
        answer:
          "A profile photo, a government ID, your qualification certificates, your council registration number and certificate, your work experience and a working address. The app shows exactly what is needed for your role.",
      },
      {
        id: "fees",
        question: "How are my fees set?",
        answer:
          "You set them in the app. Doctors set fees for audio, video and home visits. Physiotherapists set a session fee. Nurses choose the services they offer from a list.",
      },
      {
        id: "earnings",
        question: "How do I receive my earnings?",
        answer:
          "Earnings go to a wallet in the app. You can withdraw them to a bank account or UPI.",
      },
      {
        id: "after-submit",
        question: "What happens after I submit my profile?",
        answer:
          "AIM reviews every profile before a practitioner can go online. Once that is done, you can switch on the services you offer.",
      },
      {
        id: "support",
        question: "How do I get support?",
        answer:
          "Create a support ticket in the app, or send us a message through the contact page.",
      },
    ],
  },
  finalCta: {
    headingId: "join-cta-heading",
    title: "Ready to join AIM?",
    description: "Download the {app} and register with your mobile number.",
    contact: { label: "Questions? Contact us", href: "/contact" },
  },
};

/** The FAQ with `{app}` filled in. Feeds both the page and its FAQPage JSON-LD. */
export function resolveJoinFaq(appName: string): FaqContent {
  const { faq } = joinDoctorPage;
  return {
    ...faq,
    items: faq.items.map((item) => ({
      ...item,
      answer: fillApp(item.answer, appName),
    })),
  };
}

/* -------------------------------------------------------------------------
 * /join/pharmacy and /join/driver
 *
 * Facts come from docs/content-audit/04-pharmacy-shop-app.md and
 * 05-driver-app.md. Extra rules for these two pages: no commission, fee,
 * payout-limit, timing or earnings claims; no OTP or PIN digit counts; no GST,
 * own-delivery, chat or AI wording; no store names. The driver page is an
 * information page for invited pharmacy delivery drivers: no application,
 * no "register". See docs/CONTENT_GUIDELINES.md.
 * ----------------------------------------------------------------------- */

type JoinHero = JoinDoctorPageContent["hero"];
type JoinBenefits = JoinDoctorPageContent["benefits"];
type JoinProcess = JoinDoctorPageContent["process"];
type JoinFinalCta = JoinDoctorPageContent["finalCta"];

export interface JoinPharmacyPageContent {
  meta: PageMeta;
  hero: JoinHero;
  eligibility: {
    intro: SectionIntro;
    whoHeading: string;
    who: string[];
    documentsHeading: string;
    /** Names only. */
    documents: string[];
    documentsNote: string;
  };
  benefits: JoinBenefits;
  process: JoinProcess;
  faq: FaqContent;
  finalCta: JoinFinalCta;
}

export const joinPharmacyPage: JoinPharmacyPageContent = {
  meta: {
    title: "Join AIM as a pharmacist",
    description: `Pharmacists can join AIM. Download the ${joinApps.shop.name}, add your pharmacy and licence details, and go online once AIM has reviewed your profile.`,
  },
  hero: {
    headingId: "join-pharmacy-hero-heading",
    badge: "For pharmacists",
    headline: "Join AIM as a",
    headlineHighlight: "pharmacist",
    subheading:
      "Receive medicine orders in the AIM Pharmacy App and hand them to pharmacy delivery drivers.",
    secondaryCta: { label: "See how to join", href: "#how-to-join" },
    illustrationLabel:
      "An order arrives on the pharmacist's phone. The pharmacist accepts it and prepares the bag, and a pharmacy delivery driver picks it up.",
    illustrationPause: "Pause animation",
    illustrationPlay: "Play animation",
  },
  eligibility: {
    intro: {
      headingId: "join-eligibility-heading",
      eyebrow: "Who can join",
      title: "Made for pharmacists",
      description:
        "Pharmacists register the pharmacy. Staff are added by the pharmacist.",
    },
    whoHeading: "Who can join",
    who: [
      "Pharmacists register the pharmacy in the app",
      "Staff are added by the pharmacist in the app, each with their own access",
    ],
    documentsHeading: "Documents you need",
    documents: [
      "Owner photo and government ID",
      "Pharmacy name, photo and registration proof",
      "Pharmacy licence number, expiry date, issuing authority and certificate",
      "Pharmacy address with a map pin",
      "Weekly opening hours and holidays",
      "Bank account or UPI for payouts",
    ],
    documentsNote: "Have these ready when you register.",
  },
  benefits: {
    intro: {
      headingId: "join-benefits-heading",
      eyebrow: "Why AIM",
      title: "Run your pharmacy orders from one app",
    },
    items: [
      {
        icon: "Truck",
        title: "No delivery fleet needed",
        description:
          "Pharmacy delivery drivers deliver your orders. A handover code is used at pickup.",
      },
      {
        icon: "FileText",
        title: "Accept or skip orders",
        description: "See the prescription up close before you decide.",
      },
      {
        icon: "BellRing",
        title: "Keep customers informed",
        description:
          "Tell the customer about partial availability or delays.",
      },
      {
        icon: "ReceiptText",
        title: "Bill in the app",
        description: "Create the bill in the app.",
      },
      {
        icon: "Users",
        title: "Add your staff",
        description: "Add staff, each with their own access.",
      },
      {
        icon: "Wallet",
        title: "A pharmacy wallet",
        description: "Withdraw to your bank account or UPI.",
      },
      {
        icon: "LifeBuoy",
        title: "Support tickets",
        description: "Raise a support ticket in the app when you need help.",
      },
    ],
  },
  process: {
    intro: {
      headingId: "join-process-heading",
      eyebrow: "How to join",
      title: "Five steps to go online",
    },
    sectionId: "how-to-join",
    stepLabel: "Step",
    timelineLabel: "How to join AIM as a pharmacist",
    steps: [
      {
        id: "register",
        icon: "Download",
        title: "Download the app and register as a pharmacist",
        description: `Open the ${joinApps.shop.name} and sign up.`,
      },
      {
        id: "shop",
        icon: "FileText",
        title: "Add your pharmacy and licence details",
        description: "Upload your documents. The app shows what is still missing.",
      },
      {
        id: "address-hours",
        icon: "MapPinned",
        title: "Set your address and opening hours",
        description:
          "Pin your pharmacy on the map, then set your weekly hours and holidays.",
      },
      {
        id: "review",
        icon: "ClipboardList",
        title: "AIM reviews your profile",
        description:
          "AIM reviews every profile before a pharmacy can go online.",
      },
      {
        id: "online",
        icon: "Power",
        title: "Go online and receive orders",
        description: "Switch your pharmacy online. Orders arrive in the app.",
      },
    ],
  },
  faq: {
    id: "join-faq",
    eyebrow: "FAQ",
    title: "Common questions",
    description: "Short answers about joining as a pharmacist.",
    contactPrompt: "Still have a question?",
    contactCta: { label: "Contact us", href: "/contact" },
    items: [
      {
        id: "who-can-join",
        question: "Who can join?",
        answer: `Pharmacists can register in the ${joinApps.shop.name}. Pharmacists add their staff in the app, and each staff member gets their own access.`,
      },
      {
        id: "documents",
        question: "What documents do I need?",
        answer:
          "Your photo and government ID. Your pharmacy name, photo and registration proof. Your pharmacy licence number, expiry date, issuing authority and certificate. Your pharmacy address with a map pin, your weekly opening hours and holidays, and a bank account or UPI for payouts.",
      },
      {
        id: "delivery",
        question: "Do I need my own delivery fleet?",
        answer:
          "No. Pharmacy delivery drivers deliver the orders. A handover code is used when the driver collects an order from your pharmacy.",
      },
      {
        id: "orders",
        question: "What can I do with an order?",
        answer:
          "Accept or skip it, and look at the prescription up close. You can tell the customer if only part of the order is available or if it will be delayed, and create the bill in the app.",
      },
      {
        id: "wallet",
        question: "How do I withdraw money?",
        answer:
          "Your pharmacy has a wallet in the app. You can withdraw from it to a bank account or UPI.",
      },
      {
        id: "support",
        question: "How do I get support?",
        answer:
          "Create a support ticket in the app, or send us a message through the contact page.",
      },
    ],
  },
  finalCta: {
    headingId: "join-cta-heading",
    title: "Ready to join AIM?",
    description: `Download the ${joinApps.shop.name} and register as a pharmacist.`,
    contact: { label: "Questions? Contact us", href: "/contact" },
  },
};

export interface JoinDriverPageContent {
  meta: PageMeta;
  hero: JoinHero;
  /** "What a delivery looks like": same timeline as the other join pages. */
  delivery: JoinProcess;
  benefits: JoinBenefits;
  faq: FaqContent;
  /** For drivers AIM has already invited. No application. */
  finalCta: JoinFinalCta;
}

export const joinDriverPage: JoinDriverPageContent = {
  meta: {
    title: "AIM pharmacy delivery drivers",
    description: `Ambulance drivers use the AIM Patient App. This page is for pharmacy delivery drivers who use the AIM Driver App. Driver accounts are set up by AIM. If AIM has invited you, sign in to the ${joinApps.driver.name} with the details you were given.`,
  },
  hero: {
    headingId: "join-driver-hero-heading",
    badge: "By invitation",
    headline: "For AIM",
    headlineHighlight: "pharmacy delivery drivers",
    subheading: `Ambulance drivers use the AIM Patient App. This page is for pharmacy delivery drivers who use the AIM Driver App. Driver accounts are set up by AIM. If AIM has invited you, sign in to the ${joinApps.driver.name} with the details you were given.`,
    secondaryCta: { label: "See what a delivery looks like", href: "#delivery" },
    illustrationLabel:
      "A delivery order arrives on the driver's phone. The driver accepts it, a map pin moves to the pharmacy and then to the customer's home, and a handover check appears.",
    illustrationPause: "Pause animation",
    illustrationPlay: "Play animation",
  },
  delivery: {
    intro: {
      headingId: "join-delivery-heading",
      eyebrow: "Delivery steps",
      title: "What a delivery looks like",
    },
    sectionId: "delivery",
    stepLabel: "Step",
    timelineLabel: "What an AIM pharmacy delivery looks like",
    steps: [
      {
        id: "request",
        icon: "BellRing",
        title: "Receive an order in your zone",
        description:
          "Orders arrive in your delivery queue. Accept one in the app.",
      },
      {
        id: "shop",
        icon: "Store",
        title: "Go to the pharmacy",
        description: "Follow the route in the app. Call the pharmacy with a tap.",
      },
      {
        id: "collect",
        icon: "KeyRound",
        title: "Collect the order with a handover code",
        description: "Confirm the pickup with a handover code.",
      },
      {
        id: "deliver",
        icon: "House",
        title: "Deliver to the customer with a handover code",
        description: "Confirm the delivery with a handover code.",
      },
      {
        id: "payment",
        icon: "QrCode",
        title: "Collect payment by QR if the customer hasn't paid",
        description: "Show the QR in the app at the door when the order is unpaid.",
      },
    ],
  },
  benefits: {
    intro: {
      headingId: "join-benefits-heading",
      eyebrow: "In the app",
      title: "Built around your shift",
    },
    items: [
      {
        icon: "MapPinned",
        title: "A queue for your zone",
        description: "Your delivery queue is limited to your zone.",
      },
      {
        icon: "Power",
        title: "One switch for your shift",
        description: "Go Online or Offline with one switch.",
      },
      {
        icon: "Navigation",
        title: "Step-by-step route",
        description: "Follow the route with maps, and call with a tap.",
      },
      {
        icon: "KeyRound",
        title: "Handover codes",
        description: "Used at every pickup and every delivery.",
      },
      {
        icon: "QrCode",
        title: "QR payment at the door",
        description: "Show a QR in the app when the order is unpaid.",
      },
      {
        icon: "Wallet",
        title: "A wallet",
        description: "Withdraw to your bank account or UPI.",
      },
      {
        icon: "LifeBuoy",
        title: "Support tickets",
        description: "Raise a support ticket in the app when you need help.",
      },
    ],
  },
  faq: {
    id: "join-faq",
    eyebrow: "FAQ",
    title: "Common questions",
    description: "Short answers for pharmacy delivery drivers.",
    contactPrompt: "Still have a question?",
    contactCta: { label: "Contact us", href: "/contact" },
    items: [
      {
        id: "apply",
        question: "Can I apply to become a pharmacy delivery driver?",
        answer: `Driver accounts are set up by AIM. If AIM has invited you, sign in to the ${joinApps.driver.name} with the details you were given.`,
      },
      {
        id: "zone",
        question: "Which deliveries will I see?",
        answer:
          "Your delivery queue is limited to your zone. Use the Online or Offline switch to start and end your shift.",
      },
      {
        id: "handover",
        question: "What are handover codes?",
        answer:
          "A handover code is used at every pickup and every delivery, so each handover is confirmed in the app.",
      },
      {
        id: "unpaid",
        question: "What if the customer hasn't paid?",
        answer:
          "When an order is unpaid, show the QR in the app at the door so the customer can pay.",
      },
      {
        id: "wallet-support",
        question: "How do I withdraw and get support?",
        answer:
          "Your wallet is in the app, and you can withdraw to a bank account or UPI. For help, create a support ticket in the app, or send us a message through the contact page.",
      },
    ],
  },
  finalCta: {
    headingId: "join-cta-heading",
    title: "Already invited by AIM?",
    description: `Sign in to the ${joinApps.driver.name} with the details you were given.`,
    contact: { label: "Questions? Contact us", href: "/contact" },
  },
};
