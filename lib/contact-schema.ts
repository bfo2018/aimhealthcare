import { z } from "zod";
import { contactPage, contactRoles } from "@/lib/data";

const { errors } = contactPage.form;

/**
 * Validation for the contact form. Messages come from `lib/data.ts`.
 * The form starts with role "" (nothing chosen), which the enum rejects with
 * `roleRequired`.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, errors.nameRequired)
    .max(100, errors.nameRequired),
  email: z.string().trim().pipe(z.email(errors.emailInvalid)),
  // Optional: empty is fine, otherwise digits, spaces and + ( ) - only.
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\+?[\d\s()-]{7,20}$/.test(value), {
      message: errors.phoneInvalid,
    }),
  role: z.enum(contactRoles, { message: errors.roleRequired }),
  message: z
    .string()
    .trim()
    .min(10, errors.messageShort)
    .max(1000, errors.messageLong),
  consent: z.boolean().refine((value) => value, {
    message: errors.consentRequired,
  }),
});

export type ContactFormValues = z.output<typeof contactSchema>;
