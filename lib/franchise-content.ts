/**
 * ALL copy for the public franchise section (/franchise, /franchise/how-it-works,
 * /franchise/faq). Components must read text from here, never hardcode it.
 *
 * Content rules (from docs/content-audit/01-franchise-bidding.md, "safe to
 * publish" list, and the project brief):
 *  - no rupee amounts, percentages, earnings, payback or investment claims;
 *  - no "guaranteed" or "passive income" wording;
 *  - no "agreement" or "contract": say "accept the Terms & Conditions on the
 *    bidding platform";
 *  - no mention of auction auto-extend;
 *  - fees are described by structure only, never by amount.
 *
 * Every wording choice that still needs the owner's approval is listed in
 * docs/owner-confirmation.md.
 *
 * Only TYPE imports from `@/lib/data` are allowed here: `lib/data.ts` imports
 * the nav link below, so a runtime import would be circular.
 */

import type { CallToAction, FaqContent, PageIntro } from "@/lib/data";
import type { IconName } from "@/lib/icons";
import type { PublicStatus } from "@/lib/zones";

/* -------------------------------------------------------------------------
 * Types
 * ----------------------------------------------------------------------- */

export interface PageMeta {
  /** Becomes the <title> (the site title template appends "| AIM"). */
  title: string;
  description: string;
}

export interface IconItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface SectionIntro {
  headingId: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export interface TimelineStep extends IconItem {
  id: string;
  /** Short "what you need" note shown under the step. */
  need: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

/* -------------------------------------------------------------------------
 * Shared
 * ----------------------------------------------------------------------- */

/** Added to the Navbar and Footer by `lib/data.ts`. */
export const franchiseNavLink = { label: "Franchise", href: "/franchise" };

/**
 * The bidding platform lives outside this site. Its address comes from
 * NEXT_PUBLIC_BIDDING_URL (see .env.example); when that is unset or invalid
 * the call to action falls back to the contact page.
 */
export const biddingPlatform = {
  /** Where the call to action goes when NEXT_PUBLIC_BIDDING_URL is not usable. */
  fallbackHref: "/contact",
  /** Screen-reader note added to links that open the bidding platform. */
  newTabLabel: "(opens in a new tab)",
};

/** Added to the footer (and the franchise sub-navigation) by `lib/data.ts`. */
export const franchiseZonesNavLink = {
  label: "Zone availability",
  href: "/franchise/zones",
};

/** Small navigation strip shown at the top of every /franchise page. */
export const franchiseSubNav: { ariaLabel: string; items: CallToAction[] } = {
  ariaLabel: "Franchise sections",
  items: [
    { label: "Overview", href: "/franchise" },
    { label: "How it works", href: "/franchise/how-it-works" },
    franchiseZonesNavLink,
    { label: "FAQ", href: "/franchise/faq" },
  ],
};

export const franchiseCtas: {
  /** Label only: the destination is resolved by `getBiddingLink()`. */
  registerLabel: string;
  howItWorks: CallToAction;
  checkZones: CallToAction;
} = {
  registerLabel: "Register on the bidding platform",
  howItWorks: {
    label: "See how it works",
    href: "/franchise/how-it-works",
  },
  checkZones: {
    label: "Check zone availability",
    href: franchiseZonesNavLink.href,
  },
};

/** The fee wording the owner asked for. Reused on several pages. */
export const feesNote =
  "Registration, a refundable per-zone deposit, and the winning-bid settlement are shown clearly on the bidding platform before you pay.";

export const eligibilityLine = "Graduate preferred, 1-3 years of experience.";

export const franchiseBreadcrumbs = {
  home: { name: "Home", href: "/" } satisfies BreadcrumbItem,
  franchise: { name: "Franchise", href: "/franchise" } satisfies BreadcrumbItem,
  howItWorks: {
    name: "How it works",
    href: "/franchise/how-it-works",
  } satisfies BreadcrumbItem,
  faq: { name: "FAQ", href: "/franchise/faq" } satisfies BreadcrumbItem,
};

export const zoneBackLink: CallToAction = {
  label: "Back to all zones",
  href: franchiseZonesNavLink.href,
};

/* -------------------------------------------------------------------------
 * /franchise
 * ----------------------------------------------------------------------- */

export interface FranchisePageContent {
  meta: PageMeta;
  hero: {
    badge: string;
    headline: string;
    headlineHighlight: string;
    subheading: string;
    illustrationLabel: string;
  };
  benefits: { intro: SectionIntro; items: IconItem[] };
  whoFor: {
    intro: SectionIntro;
    profiles: IconItem[];
  };
  process: {
    intro: SectionIntro;
    stepLabel: string;
    steps: IconItem[];
    timelineCta: CallToAction;
  };
  finalCta: {
    headingId: string;
    title: string;
    description: string;
    secondary: CallToAction;
  };
}

export const franchisePage: FranchisePageContent = {
  meta: {
    title: "AIM Franchise Partner",
    description:
      "Become an AIM Franchise Partner. Bid for a zone on the AIM bidding platform and run AIM's healthcare services in your area.",
  },
  hero: {
    badge: "AIM Franchise",
    headline: "Run AIM healthcare in your",
    headlineHighlight: "own zone",
    subheading:
      "Bid for a zone on the AIM bidding platform and bring seven healthcare services to your area.",
    illustrationLabel: "A grid of zones, with a few becoming franchise zones.",
  },
  benefits: {
    intro: {
      headingId: "franchise-benefits-heading",
      eyebrow: "Why AIM",
      title: "What you get as a franchise partner",
    },
    items: [
      {
        icon: "MapPin",
        title: "Zone-exclusive territory",
        description:
          "Each zone has one franchise partner. Win it, and it's yours to run.",
      },
      {
        icon: "Smartphone",
        title: "AIM-managed platform and apps",
        description:
          "AIM looks after the platform and the AIM Patient, AIM Practitioner, AIM Pharmacy and AIM Driver apps.",
      },
      {
        icon: "LayoutDashboard",
        title: "A franchise login on AIM admin",
        description: "Your own login on AIM admin to run your zone.",
      },
    ],
  },
  whoFor: {
    intro: {
      headingId: "franchise-who-heading",
      eyebrow: "Who it's for",
      title: "Made for people who know their local market",
      description: eligibilityLine,
    },
    profiles: [
      {
        icon: "Stethoscope",
        title: "Healthcare professionals",
        description: "You know local care and the people who deliver it.",
      },
      {
        icon: "Lightbulb",
        title: "Entrepreneurs",
        description: "You like building something and leading a team.",
      },
      {
        icon: "BriefcaseMedical",
        title: "Medical representatives",
        description: "You already work with doctors and pharmacies.",
      },
      {
        icon: "Store",
        title: "Local business owners",
        description: "You're established in your community.",
      },
    ],
  },
  process: {
    intro: {
      headingId: "franchise-process-heading",
      eyebrow: "How it works",
      title: "Five steps from sign-in to your zone",
    },
    stepLabel: "Step",
    steps: [
      {
        icon: "LogIn",
        title: "Sign in and apply",
        description: "Sign in on the bidding platform and complete your application.",
      },
      {
        icon: "MapPinned",
        title: "Choose your zones",
        description:
          "Pick one or more zones. Registration and the refundable deposit are paid at checkout.",
      },
      {
        icon: "Gavel",
        title: "Bid live",
        description: "Join the live auction. The highest bid wins.",
      },
      {
        icon: "Wallet",
        title: "Win and pay",
        description: "Winners complete payment within the payment window.",
      },
      {
        icon: "Rocket",
        title: "Subscribe and start",
        description: "Subscribe on AIM admin and start operating.",
      },
    ],
    timelineCta: {
      label: "View the full timeline",
      href: "/franchise/how-it-works",
    },
  },
  finalCta: {
    headingId: "franchise-cta-heading",
    title: "Ready to bid for your zone?",
    description:
      "Register on the bidding platform when you're ready. You'll accept the Terms & Conditions there.",
    secondary: { label: "Read the FAQ", href: "/franchise/faq" },
  },
};

/* -------------------------------------------------------------------------
 * /franchise/how-it-works
 * ----------------------------------------------------------------------- */

export interface HowItWorksPageContent {
  meta: PageMeta;
  intro: PageIntro;
  stepLabel: string;
  needLabel: string;
  timelineLabel: string;
  steps: TimelineStep[];
  closing: { headingId: string; title: string; description: string };
}

export const howItWorksPage: HowItWorksPageContent = {
  meta: {
    title: "How the franchise process works",
    description:
      "Six steps from signing in on the AIM bidding platform to running your zone: apply, register, pay the refundable deposit, bid live, complete payment and start operating.",
  },
  intro: {
    eyebrow: "How it works",
    title: "From sign-in to running your zone",
    description:
      "Six steps across the bidding platform and AIM admin. Scroll to follow them.",
  },
  stepLabel: "Step",
  needLabel: "What you need",
  timelineLabel: "Franchise process timeline",
  steps: [
    {
      id: "sign-in",
      icon: "LogIn",
      title: "Sign in and apply",
      description:
        "Sign in on the bidding platform and complete your franchise application. You'll accept the Terms & Conditions there.",
      need: "Your AIM ID or registered mobile number, plus your ID proof and address details.",
    },
    {
      id: "registration",
      icon: "CreditCard",
      title: "Pay registration at first zone checkout",
      description:
        "Registration is a one-time step, paid when you check out for your first zone.",
      need: "An online payment method. The amount is shown before you pay.",
    },
    {
      id: "zones-deposit",
      icon: "MapPinned",
      title: "Choose zones and pay the refundable deposit",
      description:
        "Filter by state, city and area, then pick one or more zones. Each zone has a refundable deposit.",
      need: "The zones you're interested in and an online payment method.",
    },
    {
      id: "bid",
      icon: "Gavel",
      title: "Bid live: highest bid wins",
      description:
        "Join the live auction and place your bid. Each new bid must beat the current highest bid.",
      need: "Your bid ready before the auction closes. A deposit alone doesn't place a bid.",
    },
    {
      id: "winner-payment",
      icon: "Wallet",
      title: "Winner completes payment within the payment window",
      description:
        "If you win, complete the winning-bid settlement online within the payment window.",
      need: "An online payment method. The payment window is shown on the platform.",
    },
    {
      id: "subscribe",
      icon: "Rocket",
      title: "Subscribe on AIM admin and start operating",
      description:
        "Use your franchise login on AIM admin to subscribe, then start operating in your zone.",
      need: "Your franchise login on AIM admin.",
    },
  ],
  closing: {
    headingId: "how-it-works-cta-heading",
    title: "Ready to start?",
    description: feesNote,
  },
};

/* -------------------------------------------------------------------------
 * /franchise/faq
 * ----------------------------------------------------------------------- */

export interface FranchiseFaqPageContent {
  meta: PageMeta;
  intro: PageIntro;
  faq: FaqContent;
}

export const franchiseFaqPage: FranchiseFaqPageContent = {
  meta: {
    title: "Franchise FAQ",
    description:
      "Answers about applying to be an AIM Franchise Partner: who can apply, how zone auctions work, the refundable deposit, what happens if you don't win, and how to get support.",
  },
  intro: {
    eyebrow: "Franchise FAQ",
    title: "Franchise questions, answered",
    description:
      "The basics of applying, bidding and getting started as an AIM Franchise Partner.",
  },
  faq: {
    id: "franchise-faq",
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    description: "General answers. Full details are on the bidding platform.",
    contactPrompt: "Still have a question?",
    contactCta: { label: "Contact us", href: "/contact" },
    items: [
      {
        id: "who-can-apply",
        question: "Who can apply?",
        answer:
          "Graduate preferred, with 1-3 years of experience in sales, healthcare or local business. Strong communication is essential. We look for healthcare professionals, entrepreneurs, medical representatives and local business owners.",
      },
      {
        id: "how-to-start",
        question: "How do I get started?",
        answer:
          "Register on the bidding platform: sign in with your AIM ID or registered mobile number and complete your application. You'll accept the Terms & Conditions on the bidding platform.",
      },
      {
        id: "fees",
        question: "What do I pay?",
        answer: feesNote,
      },
      {
        id: "how-auctions-work",
        question: "How do the auctions work?",
        answer:
          "Zones are offered in live online auctions. Bids are accepted only while an auction is live, each new bid must beat the current highest bid, and the highest bid wins.",
      },
      {
        id: "deposit",
        question: "What is the deposit for?",
        answer:
          "The refundable per-zone deposit lets you take part in that zone's auction. Paying it does not place a bid for you.",
      },
      {
        id: "not-win",
        question: "What happens if I don't win?",
        answer:
          "Your deposit is refundable. The Terms & Conditions on the bidding platform explain how refunds work.",
      },
      {
        id: "win",
        question: "What happens if I win?",
        answer:
          "You complete payment within the payment window shown on the bidding platform. If payment isn't completed in time, the zone may be offered to another bidder.",
      },
      {
        id: "more-than-one-zone",
        question: "Can I join more than one zone?",
        answer:
          "Yes. You can select one or more zones. A refundable deposit applies to each zone you join.",
      },
      {
        id: "services",
        question: "Which AIM services will my zone cover?",
        answer:
          "AIM's seven services: audio, video and home-visit consultation, nurse consultation, physiotherapist, emergency and pharmacy.",
      },
      {
        id: "support",
        question: "How do I get support?",
        answer:
          "Use the support option on the bidding platform, or contact the AIM team through our contact page.",
      },
    ],
  },
};

/* -------------------------------------------------------------------------
 * Zone availability: /franchise/zones, /franchise/zones/[id], auction banner
 *
 * Rules: no prices, base amounts, bid amounts, fees or percentages, and never
 * say who owns a sold zone. `{token}` placeholders are filled by `fill()` in
 * lib/zone-utils.ts.
 * ----------------------------------------------------------------------- */

/** Required wording shown near the results. Do not change without sign-off. */
export const availabilityNote =
  "Availability is updated periodically. The final status and details are confirmed on the AIM bidding platform.";

export interface ZoneStatusContent {
  /** Badge text. Also the filter chip text. */
  label: string;
  /** One sentence for the zone detail page. */
  description: string;
}

export const zoneStatusContent: Record<PublicStatus, ZoneStatusContent> = {
  available: {
    label: "Available",
    description:
      "This zone is currently available. Register on the bidding platform to take part in zone auctions.",
  },
  scheduled: {
    label: "Auction scheduled",
    description:
      "An auction is scheduled for this zone. The final start time is confirmed on the bidding platform.",
  },
  live: {
    label: "Live",
    description:
      "An auction is live for this zone right now. Join it on the bidding platform.",
  },
  sold: {
    label: "Sold",
    description: "This zone is no longer available.",
  },
};

export interface ZonesPageContent {
  meta: PageMeta;
  header: {
    headingId: string;
    eyebrow: string;
    headline: string;
    text: string;
    counters: { total: string; available: string; sold: string };
  };
  filters: {
    ariaLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    stateLabel: string;
    allStates: string;
    cityLabel: string;
    allCities: string;
    cityDisabled: string;
    statusLabel: string;
    allStatuses: string;
    clear: string;
  };
  results: {
    /** `{shown}` and `{total}`. */
    summary: string;
    zoneCountOne: string;
    /** `{count}` */
    zoneCountMany: string;
    lastUpdatedLabel: string;
  };
  card: {
    /** Visible on the card and the detail page for Available zones. */
    registerLabel: string;
    pincodeLabel: string;
    pincodesLabel: string;
    areasLabel: string;
    /** `{count}` */
    moreAreas: string;
  };
  empty: { title: string; description: string };
}

export const zonesPage: ZonesPageContent = {
  meta: {
    title: "Check zone availability",
    description:
      "See which AIM franchise zones are available, scheduled for auction, live or sold. Search by pincode, area or city.",
  },
  header: {
    headingId: "zones-heading",
    eyebrow: "Zone availability",
    headline: "Find out which zones are open",
    text: "Search by pincode, area or city to see which AIM franchise zones are available.",
    counters: { total: "Total zones", available: "Available", sold: "Sold" },
  },
  filters: {
    ariaLabel: "Filter zones",
    searchLabel: "Search",
    searchPlaceholder: "Pincode, area, city or zone",
    stateLabel: "State",
    allStates: "All states",
    cityLabel: "City",
    allCities: "All cities",
    cityDisabled: "Select a state first",
    statusLabel: "Status",
    allStatuses: "All",
    clear: "Clear filters",
  },
  results: {
    summary: "Showing {shown} of {total} zones",
    zoneCountOne: "1 zone",
    zoneCountMany: "{count} zones",
    lastUpdatedLabel: "Last updated",
  },
  card: {
    registerLabel: "Register to bid",
    pincodeLabel: "Pincode",
    pincodesLabel: "Pincodes",
    areasLabel: "Areas",
    moreAreas: "+{count} more",
  },
  empty: {
    title: "No zones match your filters",
    description:
      "Try a different pincode, area or city, or clear the filters to see every zone.",
  },
};

export interface ZoneDetailContent {
  meta: {
    /** `{zone}` is "City Zone N". */
    title: string;
    /** `{zone}`, `{city}`, `{state}`, `{pincodes}`. */
    description: string;
  };
  statusLabel: string;
  locationHeading: string;
  stateLabel: string;
  cityLabel: string;
  regionLabel: string;
  areaTypeLabel: string;
  pincodesHeading: string;
  areasHeading: string;
  how: {
    headingId: string;
    title: string;
    steps: { title: string; description: string }[];
    stepLabel: string;
  };
  /** Shown instead of the steps when a zone is sold. */
  soldNote: { title: string; description: string; cta: CallToAction };
}

export const zoneDetailContent: ZoneDetailContent = {
  meta: {
    title: "{zone}: franchise zone",
    description:
      "Franchise zone {zone}, {city}, {state}. Pincodes covered: {pincodes}. See the areas it covers and how to take part.",
  },
  statusLabel: "Status",
  locationHeading: "Location",
  stateLabel: "State",
  cityLabel: "City",
  regionLabel: "Region",
  areaTypeLabel: "Area type",
  pincodesHeading: "Pincodes covered",
  areasHeading: "Areas covered",
  how: {
    headingId: "zone-how-heading",
    title: "How to participate",
    stepLabel: "Step",
    steps: [
      {
        title: "Register on the bidding platform",
        description:
          "Sign in with your AIM ID or registered mobile number and complete your application.",
      },
      {
        title: "Choose this zone",
        description:
          "Select the zone and pay the refundable deposit at checkout.",
      },
      {
        title: "Bid live",
        description: "Join the live auction. The highest bid wins.",
      },
    ],
  },
  soldNote: {
    title: "This zone is no longer available",
    description: "You can look at the zones that are still open.",
    cta: {
      label: "See available zones",
      href: "/franchise/zones?status=available",
    },
  },
};

export interface AuctionBannerContent {
  /** Accessible name of the banner region. */
  ariaLabel: string;
  eyebrow: string;
  /** Used when an auction has no `title` in data/auctions.json. */
  titleFallback: string;
  zonesLabel: string;
  /** `{count}` */
  moreZones: string;
  startLabel: string;
  countdownLabel: string;
  startsInLabel: string;
  units: { days: string; hours: string; minutes: string; seconds: string };
  live: { badge: string; title: string; text: string };
}

export const auctionBannerContent: AuctionBannerContent = {
  ariaLabel: "Upcoming zone auction",
  eyebrow: "Zone auction",
  titleFallback: "Zone auction on the bidding platform",
  zonesLabel: "Zones in this auction",
  moreZones: "+{count} more",
  startLabel: "Start time (IST)",
  countdownLabel: "Time until the auction starts",
  startsInLabel: "Starts in",
  units: {
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
  },
  live: {
    badge: "Live now",
    title: "The auction is live",
    text: "Join it on the bidding platform.",
  },
};

/* -------------------------------------------------------------------------
 * Express interest (multi-select flow on /franchise/zones)
 * ----------------------------------------------------------------------- */

/** Copy for the interest flow. `{token}` values are filled with `fill()`. */
export const zoneInterestContent = {
  /** Zone card and city header controls. */
  select: {
    label: "Select",
    selectedLabel: "Selected",
    /** `{zone}` */
    ariaSelect: "Select {zone} to express interest",
    ariaDeselect: "Remove {zone} from your selection",
    selectAllCity: "Select all available in this city",
    deselectAllCity: "Remove all in this city",
    /** `{max}` */
    limitReached: "You can select up to {max} zones at a time.",
  },
  tray: {
    ariaLabel: "Your selected zones",
    heading: "Your selected zones",
    empty: "Select available zones to express interest. You can pick zones from different cities and states.",
    countOne: "1 zone selected",
    /** `{count}` */
    countMany: "{count} zones selected",
    clearAll: "Clear all",
    /** `{zone}` */
    remove: "Remove {zone}",
    continueOne: "Continue with 1 zone",
    /** `{count}` */
    continueMany: "Continue with {count} zones",
    showList: "Show selected zones",
    hideList: "Hide selected zones",
  },
  notConfigured: "Interest form is not configured in this environment",
  loadError: {
    title: "We could not load the zones right now",
    description: "Please check your connection and try again in a moment.",
    retry: "Try again",
  },
  form: {
    title: "Express interest",
    description:
      "Tell us how to reach you. We will contact you about the zones below.",
    close: "Close",
    zonesHeading: "Selected zones",
    /** `{zone}` */
    removeZone: "Remove {zone}",
    noZones: "No zones selected. Close this form and select at least one zone.",
    nameLabel: "Full name",
    mobileLabel: "Mobile number",
    mobileHint: "10-digit Indian mobile number",
    emailLabel: "Email",
    messageLabel: "Message (optional)",
    messagePlaceholder: "Anything you would like us to know",
    consent:
      "I agree that AIM may contact me about these zones and upcoming auctions",
    privacy:
      "We use your details only to contact you about these zones and upcoming auctions.",
    submit: "Submit interest",
    submitting: "Submitting…",
    errors: {
      nameRequired: "Please enter your full name (2 to 80 characters).",
      mobileInvalid: "Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.",
      emailInvalid: "Please enter a valid email address.",
      messageLong: "Please keep your message under 300 characters.",
      consentRequired: "Please tick the box to continue.",
      zonesRequired: "Select between 1 and 20 zones.",
    },
  },
  success: {
    title: "Thank you. We have your interest.",
    addedHeading: "Interest noted for",
    alreadyHeading: "You had already asked about",
    unavailableHeading: "No longer available",
    next: "Our team will contact you about the next steps and the auction dates for these zones.",
    done: "Back to zones",
  },
  /** Messages the API route returns. Never include server details. */
  apiMessages: {
    validation: "Please check the form and try again.",
    tooFast: "Please take a moment to check your details, then submit again.",
    rateLimited: "Too many requests. Please try again in a few minutes.",
    duplicate:
      "You have already expressed interest in these zones. Our team will contact you.",
    unavailable:
      "These zones are no longer available. Please refresh the list and choose again.",
    generic: "Something went wrong, please try again.",
    notConfigured: "Interest form is not configured in this environment",
  },
  /** Zone detail page. */
  detail: {
    expressInterest: "Express interest in this zone",
    registerSecondary: "Register on the bidding platform",
  },
  /** Prefix and consent line sent to the API (see buildInterestMessage). */
  consentLine: "Consent: agreed to be contacted on {date} via AIM website.",
} as const;
