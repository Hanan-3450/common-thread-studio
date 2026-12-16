import { z } from "zod";

export const PROJECT_TYPES = [
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Mobile App Development",
  "Game Development",
] as const;

export const BUDGET_PRESETS = [
  "$2,000 – $5,000",
  "$5,000 – $12,000",
  "$12,000+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your full name (at least 2 characters)." })
    .max(80, { error: "Name must be 80 characters or fewer." }),
  email: z.email({ error: "Please enter a valid email address." }),
  company: z
    .string()
    .trim()
    .max(80, { error: "Company name must be 80 characters or fewer." })
    .optional()
    .default(""),
  projectType: z.enum(PROJECT_TYPES, {
    error: "Please choose a service area.",
  }),
  budget: z
    .string()
    .trim()
    .min(2, {
      error: "Please enter an estimated budget (for example: $3,500 or Flexible).",
    })
    .max(60, { error: "Budget must be 60 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(15, {
      error:
        "Tell us a bit more about your scope or goals (at least 15 characters).",
    })
    .max(1500, { error: "Message must be 1,500 characters or fewer." }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;