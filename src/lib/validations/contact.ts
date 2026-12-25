import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(2, "Please add a short subject (at least 2 characters).")
    .max(200, "Subject must be 200 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a bit more detail (at least 10 characters).")
    .max(5000, "Message must be 5000 characters or fewer."),
  // Honeypot field: must remain empty for legitimate users
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
