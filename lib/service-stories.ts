/**
 * Animated "story" scenes for the service sections (see
 * components/sections/ServiceStory.tsx).
 *
 * ONE SOURCE OF TRUTH
 * The text of every step comes from `service.steps` in `lib/data.ts` (the
 * corrected "How it works" steps). A scene never carries its own wording: it
 * only points at a step by index (`step`). Several scenes may belong to one
 * step (for example "doctor accepts", "doctor on the way", "doctor arrives"
 * all belong to the last step of a home visit). `getStorySteps()` checks that
 * every scene points at a real step and that every step has a scene, so the
 * animation can never drift away from the written flow.
 *
 * The only wording in this file is the optional PRESCRIPTION step (see
 * `prescriptionScenesEnabled`) and the small UI labels in `storyUi`.
 */

import type { ServiceId } from "@/lib/data";

/* -------------------------------------------------------------------------
 * Owner-confirmation switch
 * ----------------------------------------------------------------------- */

/**
 * The prescription scenes (the doctor writes a prescription in the app, the
 * patient receives it in the app and can view it) are confirmed by
 * docs/content-audit/06-prescription-flow.md for Audio, Video and Home-Visit.
 * Nurse and Physiotherapist have NO prescription scene (the audit says they
 * only write a diagnosis).
 *
 * true: Audio, Video and Home-Visit each get two extra steps (text in
 *       `prescriptionSteps` below) and three extra scenes, shown after the
 *       last "How it works" step.
 * false: none of them is rendered anywhere.
 */
export const prescriptionScenesEnabled = true;

/** Wording of the prescription steps. Used only when the flag is on. */
const PRESCRIPTION_STEPS = [
  "Your doctor writes a prescription in the app",
  "You receive it in the app and can view it",
];
const prescriptionSteps: Partial<Record<ServiceId, string[]>> = {
  "audio-consultation": PRESCRIPTION_STEPS,
  "video-consultation": PRESCRIPTION_STEPS,
  "home-visit-consultation": PRESCRIPTION_STEPS,
};

/* -------------------------------------------------------------------------
 * Types
 * ----------------------------------------------------------------------- */

/** One illustrated scene. The drawing for each kind lives in components/story. */
export type SceneKind =
  | "pick-doctor" // patient picks an online doctor (audio or video)
  | "pay" // patient pays in the app or from the wallet
  | "call-audio" // doctor's phone rings, the doctor answers, sound waves
  | "call-video" // video frame with a live indicator
  | "rx-write" // OPTIONAL: the doctor writes on a prescription sheet in the app
  | "rx-send" // OPTIONAL: the sheet slides to the patient's phone
  | "rx-view" // OPTIONAL: the patient views the prescription in the app
  | "address" // patient chooses the address on a map
  | "send-request" // request sent (and paid) in the app
  | "accept" // the provider accepts on their phone
  | "map-track" // map with a pin moving along a route
  | "arrive" // provider (or ambulance) arrives at the patient
  | "nurse-type" // choose the type of nurse and the care
  | "calendar" // pick a date and time on a calendar, then pay
  | "physio-category" // choose a physiotherapy category and dates
  | "availability" // check available times, then book
  | "session" // physiotherapist does a home session
  | "emergency-tap" // patient taps the emergency button
  | "choose-ambulance" // nearby hospital or private ambulance, then assigned
  | "rx-upload" // upload a prescription or type medicine names, then place the order
  | "pharmacy-choose" // choose a nearby partner pharmacy (the first step)
  | "pharmacy-accept" // the pharmacist accepts and prepares the order
  | "handover"; // the driver hands over the medicine bag

export type PatientLook = "patient" | "patientB";
export type ProviderRole =
  "doctor" | "nurse" | "physio" | "pharmacist" | "driver" | "ambulance";

export interface StoryScene {
  id: string;
  /** Index into the service's steps (`service.steps` in lib/data.ts). */
  step: number;
  kind: SceneKind;
  /** Which patient character acts in this scene. */
  patient: PatientLook;
  /** Who the patient is dealing with (also drives what moves on the map). */
  provider?: ProviderRole;
  /** pick-doctor only. */
  mode?: "audio" | "video";
  /** map-track only: the bill card that appears while the order is out for delivery. */
  withBill?: boolean;
  /** arrive only: distance the provider walks in from the left. Default 230. */
  walkInPx?: number;
  durationMs: number;
  /** Rendered only while `prescriptionScenesEnabled` is true. */
  optional?: "prescription";
}

/* -------------------------------------------------------------------------
 * Scenes per service (ordered)
 * ----------------------------------------------------------------------- */

const D = 4600; // default: a calm ~4.5 s per step
const SHORT = 3200; // used when one step is shown over several scenes
/**
 * Home-visit and nurse "arrives": how far (scene units) the provider walks in
 * from the left. The provider ends at x = 92, so this starts the walk at x = 16: fully
 * inside the 400-wide scene the whole time (the slight camera zoom at the start
 * of a scene hides about 7 units at each edge).
 */
const HOME_VISIT_WALK_IN = 76;

export const serviceScenes: Record<ServiceId, StoryScene[]> = {
  "audio-consultation": [
    { id: "pick", step: 0, kind: "pick-doctor", mode: "audio", patient: "patient", provider: "doctor", durationMs: D },
    { id: "pay", step: 1, kind: "pay", patient: "patient", durationMs: D },
    { id: "call", step: 2, kind: "call-audio", patient: "patient", provider: "doctor", durationMs: 5400 },
    { id: "rx-write", step: 3, kind: "rx-write", patient: "patient", provider: "doctor", durationMs: D, optional: "prescription" },
    { id: "rx-send", step: 4, kind: "rx-send", patient: "patient", provider: "doctor", durationMs: SHORT, optional: "prescription" },
    { id: "rx-view", step: 4, kind: "rx-view", patient: "patient", provider: "doctor", durationMs: D, optional: "prescription" },
  ],
  "video-consultation": [
    { id: "pick", step: 0, kind: "pick-doctor", mode: "video", patient: "patientB", provider: "doctor", durationMs: D },
    { id: "pay", step: 1, kind: "pay", patient: "patientB", durationMs: D },
    { id: "call", step: 2, kind: "call-video", patient: "patientB", provider: "doctor", durationMs: 5400 },
    { id: "rx-write", step: 3, kind: "rx-write", patient: "patientB", provider: "doctor", durationMs: D, optional: "prescription" },
    { id: "rx-send", step: 4, kind: "rx-send", patient: "patientB", provider: "doctor", durationMs: SHORT, optional: "prescription" },
    { id: "rx-view", step: 4, kind: "rx-view", patient: "patientB", provider: "doctor", durationMs: D, optional: "prescription" },
  ],
  "home-visit-consultation": [
    { id: "address", step: 0, kind: "address", patient: "patientB", durationMs: D },
    { id: "send", step: 1, kind: "send-request", patient: "patientB", provider: "doctor", durationMs: D },
    { id: "accept", step: 2, kind: "accept", patient: "patientB", provider: "doctor", durationMs: SHORT },
    { id: "track", step: 2, kind: "map-track", patient: "patientB", provider: "doctor", durationMs: 4400 },
    { id: "arrive", step: 2, kind: "arrive", patient: "patientB", provider: "doctor", walkInPx: HOME_VISIT_WALK_IN, durationMs: 3600 },
    { id: "rx-write", step: 3, kind: "rx-write", patient: "patientB", provider: "doctor", durationMs: D, optional: "prescription" },
    { id: "rx-send", step: 4, kind: "rx-send", patient: "patientB", provider: "doctor", durationMs: SHORT, optional: "prescription" },
    { id: "rx-view", step: 4, kind: "rx-view", patient: "patientB", provider: "doctor", durationMs: D, optional: "prescription" },
  ],
  "nurse-consultation": [
    { id: "type", step: 0, kind: "nurse-type", patient: "patient", provider: "nurse", durationMs: D },
    { id: "calendar", step: 1, kind: "calendar", patient: "patient", provider: "nurse", durationMs: 5200 },
    { id: "accept", step: 2, kind: "accept", patient: "patient", provider: "nurse", durationMs: SHORT },
    { id: "track", step: 2, kind: "map-track", patient: "patient", provider: "nurse", durationMs: 4400 },
    { id: "arrive", step: 2, kind: "arrive", patient: "patient", provider: "nurse", walkInPx: HOME_VISIT_WALK_IN, durationMs: 3600 },
  ],
  physiotherapist: [
    { id: "category", step: 0, kind: "physio-category", patient: "patientB", provider: "physio", durationMs: D },
    { id: "availability", step: 1, kind: "availability", patient: "patientB", provider: "physio", durationMs: 5200 },
    { id: "accept", step: 2, kind: "accept", patient: "patientB", provider: "physio", durationMs: SHORT },
    { id: "track", step: 2, kind: "map-track", patient: "patientB", provider: "physio", durationMs: 4400 },
    { id: "session", step: 2, kind: "session", patient: "patientB", provider: "physio", durationMs: 4200 },
  ],
  emergency: [
    { id: "tap", step: 0, kind: "emergency-tap", patient: "patient", provider: "ambulance", durationMs: D },
    { id: "choose", step: 1, kind: "choose-ambulance", patient: "patient", provider: "ambulance", durationMs: 4800 },
    { id: "track", step: 2, kind: "map-track", patient: "patient", provider: "ambulance", durationMs: 4400 },
    { id: "arrive", step: 2, kind: "arrive", patient: "patient", provider: "ambulance", durationMs: 3800 },
  ],
  pharmacy: [
    { id: "choose", step: 0, kind: "pharmacy-choose", patient: "patientB", provider: "pharmacist", durationMs: 4800 },
    { id: "upload", step: 1, kind: "rx-upload", patient: "patientB", durationMs: 5600 },
    { id: "accept", step: 2, kind: "pharmacy-accept", patient: "patientB", provider: "pharmacist", durationMs: SHORT },
    { id: "deliver", step: 2, kind: "map-track", patient: "patientB", provider: "driver", withBill: true, durationMs: 5000 },
    { id: "handover", step: 2, kind: "handover", patient: "patientB", provider: "driver", durationMs: 3800 },
  ],
};

/* -------------------------------------------------------------------------
 * Resolution helpers (used by the server and the client the same way)
 * ----------------------------------------------------------------------- */

/** Scenes that are actually rendered (prescription scenes only when the flag is on). */
export function getStoryScenes(serviceId: ServiceId): StoryScene[] {
  return serviceScenes[serviceId].filter(
    (scene) => scene.optional !== "prescription" || prescriptionScenesEnabled,
  );
}

/**
 * The text steps shown next to the scene: the corrected steps from
 * `lib/data.ts`, plus the prescription step only when the flag is on.
 * Throws at build time if a scene points at a missing step or a step has no
 * scene.
 */
export function getStorySteps(serviceId: ServiceId, steps: string[]): string[] {
  const resolved = [...steps];
  const extra = prescriptionSteps[serviceId];
  if (prescriptionScenesEnabled && extra) resolved.push(...extra);

  const scenes = getStoryScenes(serviceId);
  for (const scene of scenes) {
    if (scene.step < 0 || scene.step >= resolved.length) {
      throw new Error(
        `service-stories: scene "${serviceId}/${scene.id}" points at step ${scene.step}, but the service has ${resolved.length} steps.`,
      );
    }
  }
  resolved.forEach((_, index) => {
    if (!scenes.some((scene) => scene.step === index)) {
      throw new Error(
        `service-stories: step ${index} of "${serviceId}" has no scene.`,
      );
    }
  });
  return resolved;
}

/* -------------------------------------------------------------------------
 * UI labels
 * ----------------------------------------------------------------------- */

export const storyUi = {
  /** Accessible name of the steps list. */
  stepsLabel: "How it works",
  /** Start of the screen-reader summary of the whole journey. */
  summaryLead: "The journey, step by step:",
  stepWord: "Step",
  pause: "Pause the animation",
  play: "Play the animation",
} as const;
