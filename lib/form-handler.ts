import "server-only";
import { z } from "zod";
import { sendEmail, type Email } from "./email";
import { allowRequest, clientAddress } from "./rate-limit";
import { fieldErrors, type FieldErrors } from "./schemas";

export type FormResult = { ok: true } | { ok: false; reason: "invalid" | "limit" | "send"; errors?: FieldErrors };

const reply = (result: FormResult, status: number) => Response.json(result, { status });

type Options<T> = {
  name: string;
  maxBytes: number;
  schema: z.ZodType<T>;
  /** Builds the email, or returns field errors found only on the server. */
  build: (data: T, form: FormData) => Promise<Email | { errors: FieldErrors }>;
};

/** Shared steps for both forms: rate limit, size limit, honeypot, validation, sending. */
export function formHandler<T>({ name, maxBytes, schema, build }: Options<T>) {
  return async function POST(request: Request) {
    if (!allowRequest(`${name}:${clientAddress(request.headers)}`)) return reply({ ok: false, reason: "limit" }, 429);

    const size = Number(request.headers.get("content-length"));
    if (!size) return reply({ ok: false, reason: "invalid" }, 411);
    if (size > maxBytes) return reply({ ok: false, reason: "invalid" }, 413);

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return reply({ ok: false, reason: "invalid" }, 400);
    }

    // Only bots fill in the hidden field. Let them think it worked.
    if (form.get("extra_info")) return reply({ ok: true }, 200);

    const text = Object.fromEntries([...form].filter(([, value]) => typeof value === "string"));
    const parsed = schema.safeParse(text);
    if (!parsed.success) return reply({ ok: false, reason: "invalid", errors: fieldErrors(parsed.error) }, 422);

    const email = await build(parsed.data, form);
    if ("errors" in email) return reply({ ok: false, reason: "invalid", errors: email.errors }, 422);

    try {
      await sendEmail(email);
    } catch (error) {
      // Never log the form contents. These messages hold only a status or a setting name.
      console.error(`${name} form: email not sent.`, error instanceof Error ? error.message : "Unknown error");
      return reply({ ok: false, reason: "send" }, 502);
    }
    return reply({ ok: true }, 200);
  };
}
