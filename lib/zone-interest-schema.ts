import { z } from "zod";
import { zoneInterestContent } from "@/lib/franchise-content";

const { errors } = zoneInterestContent.form;

export const MAX_INTEREST_ZONES = 20;
export const MIN_SUBMIT_SECONDS = 3;

const MOBILE_PATTERN = /^(?:\+91|0)?([6-9]\d{9})$/;

/** "+91 98765-43210" / "098765 43210" -> "9876543210". Null if invalid. */
export function normaliseMobile(value: string): string | null {
  const match = MOBILE_PATTERN.exec(value.replace(/[\s-]/g, ""));
  return match ? match[1] : null;
}

/** Fields the visitor types. Used by the form AND the server route. */
export const interestFieldsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, errors.nameRequired)
    .max(80, errors.nameRequired),
  mobile: z
    .string()
    .trim()
    .refine((value) => normaliseMobile(value) !== null, {
      message: errors.mobileInvalid,
    }),
  email: z
    .string()
    .trim()
    .max(254, errors.emailInvalid)
    .pipe(z.email(errors.emailInvalid)),
  note: z.string().trim().max(300, errors.messageLong),
  consent: z.boolean().refine((value) => value, {
    message: errors.consentRequired,
  }),
});

export type InterestFieldsValues = z.output<typeof interestFieldsSchema>;

/** Full request body of POST /api/franchise/interest. */
export const interestRequestSchema = interestFieldsSchema.extend({
  selectedZoneIds: z
    .array(z.string().trim().min(1).max(120))
    .min(1, errors.zonesRequired)
    .max(MAX_INTEREST_ZONES, errors.zonesRequired),
  /** Honeypot: real visitors never see or fill it. */
  website: z.string().max(0).default(""),
  /** ms since epoch when the form was opened. */
  startedAt: z.number().finite(),
});

export type InterestRequest = z.output<typeof interestRequestSchema>;

export type InterestErrorCode =
  | "validation"
  | "too_fast"
  | "rate_limited"
  | "duplicate"
  | "unavailable"
  | "not_configured"
  | "generic";

/** The ONLY thing the browser gets back: no ids, no server details. */
export interface InterestResponse {
  ok: boolean;
  code?: InterestErrorCode;
  message?: string;
  addedCount?: number;
  /** Zone display names. */
  added?: string[];
  alreadyRequested?: string[];
  noLongerAvailable?: string[];
}
