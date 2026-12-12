import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters")
    .regex(
      /^[\p{L}\p{M}][\p{L}\p{M} '\u2019.-]*[\p{L}\p{M}]$/u,
      "Please enter a valid name",
    ),

  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine(
      (value) => value === "" || isValidPhoneNumber(value),
      "Please enter a valid international phone number with country code",
    ),

  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .max(254, "Email address is too long")
    .email("Please enter a valid email address")
    .toLowerCase(),

  mortgageType: z
    .string()
    .min(1, "Please select mortgage type")
    .pipe(
      z.enum([
        "new-mortgage",
        "buyout-refinance",
        "non-resident",
        "equity-release",
        "handover-finance",
      ]),
    ),

  residencyStatus: z
    .string()
    .min(1, "Please select a valid residency status")
    .pipe(z.enum(["uae-resident", "non-uae-resident"])),

  privacyConsent: z.boolean().refine((value) => value === true, {
    message: "You must accept the Privacy Policy",
  }),

  marketingConsent: z.boolean(),
});

export type FormValues = z.output<typeof contactSchema>;
