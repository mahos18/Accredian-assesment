import { z } from "zod";

export const leadFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name is too long"),
  companyName: z
    .string()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name is too long"),
  workEmail: z
    .string()
    .email("Please enter a valid work email address"),
  phoneNumber: z
    .string()
    .min(7, "Phone number must be at least 7 digits")
    .regex(/^[+\d\s\-()]+$/, "Please enter a valid phone number"),
  organizationSize: z
    .string()
    .min(1, "Please select your organization size"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message is too long"),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
