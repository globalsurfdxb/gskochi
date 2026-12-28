import { z } from "zod";
import { applicationRoles } from "@/content/jobs";
import { topics } from "@/content/site";

// Zod must not generate code at run time: the content security policy blocks it.
z.config({ jitless: true });

export const experienceOptions = ["Fresher", "Under 1 year", "1–3 years", "3–5 years", "5–8 years", "Over 8 years"] as const;
export const noticeOptions = ["Available now", "15 days", "30 days", "60 days", "90 days"] as const;

// Vercel refuses requests over 4.5 MB, so keep this at 4 there.
export const CV_MAX_MB = 4;
export const CV_MAX_BYTES = CV_MAX_MB * 1024 * 1024;

/** One line of text: line breaks and repeated spaces are removed, which also keeps email headers safe. */
const line = (required: string, max = 120) =>
  z
    .string()
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(1, required).max(max, `Keep this under ${max} characters.`));

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(254, "Enter a valid email address, like name@example.com.")
  .pipe(z.email("Enter a valid email address, like name@example.com."));

const isPhone = (value: string) => /^\+?[\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""));
const phoneMessage = "Enter a valid phone number.";

const oneOf = (ids: string[], message: string) => z.string().refine((value) => ids.includes(value), message);

export const contactSchema = z.object({
  name: line("Enter your name."),
  email,
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || isPhone(value), phoneMessage),
  topic: oneOf(
    topics.map(({ id }) => id),
    "Choose a topic.",
  ),
  message: z.string().trim().min(1, "Write your message.").max(5000, "Keep your message under 5,000 characters."),
});

export const applicationSchema = z.object({
  role: oneOf(
    applicationRoles.map(({ id }) => id),
    "Choose a role.",
  ),
  name: line("Enter your full name."),
  email,
  phone: z.string().trim().min(1, "Enter your phone number.").refine((value) => value === "" || isPhone(value), phoneMessage),
  location: line("Enter your current location."),
  experience: z.enum(experienceOptions, "Choose your experience."),
  notice: z.enum(noticeOptions, "Choose your notice period."),
  portfolio: z
    .string()
    .trim()
    .max(300, "Keep this under 300 characters.")
    .refine((value) => value === "" || /^(https?:\/\/)?[^\s./]+\.\S+$/i.test(value), "Enter a web address, like linkedin.com/in/name."),
  note: z.string().trim().max(5000, "Keep this under 5,000 characters."),
  consent: z.literal("on", "Tick this box so we can consider your application."),
});

/** Name and size checks, shared by browser and server. The server also checks the file’s contents. */
export const cvSchema = z
  .custom<File>((value) => value instanceof File && value.size > 0, "Add your CV to apply.")
  .refine((file) => /\.(pdf|docx?)$/i.test(file.name), "Choose a PDF, DOC or DOCX file.")
  .refine((file) => file.size <= CV_MAX_BYTES, `This file is over ${CV_MAX_MB} MB. Choose a smaller one.`);

export type FieldErrors = Record<string, string>;

/** First message for each field. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const { path, message } of error.issues) errors[String(path[0])] ??= message;
  return errors;
}

export const withoutError = (errors: FieldErrors, name: string): FieldErrors =>
  Object.fromEntries(Object.entries(errors).filter(([key]) => key !== name));
