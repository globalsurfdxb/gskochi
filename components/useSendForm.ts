"use client";

import { useRef, useState } from "react";
import type { z } from "zod";
import type { FormResult } from "@/lib/form-handler";
import { fieldErrors, withoutError, type FieldErrors } from "@/lib/schemas";

export type SendStatus = "idle" | "sending" | "sent" | "limit" | "failed";

/** Validation, sending and messages shared by both forms. Typed text stays in place unless sending works. */
export function useSendForm(url: string, schema: z.ZodType) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<SendStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const showErrors = (found: FieldErrors) => {
    setErrors(found);
    const fields = [...(form.current?.elements ?? [])] as HTMLInputElement[];
    fields.find((field) => field.name in found)?.focus();
  };

  /** Returns true when the message was sent. */
  const send = async (data: FormData, extraErrors: FieldErrors = {}) => {
    if (status === "sending") return false;
    const parsed = schema.safeParse(Object.fromEntries(data));
    const found = { ...(parsed.success ? {} : fieldErrors(parsed.error)), ...extraErrors };
    showErrors(found);
    if (Object.keys(found).length > 0) return false;

    setStatus("sending");
    try {
      const response = await fetch(url, { method: "POST", body: data });
      const result = (await response.json()) as FormResult;
      if (result.ok) {
        form.current?.reset();
        setStatus("sent");
        return true;
      }
      if (result.reason === "invalid" && result.errors) {
        setStatus("idle");
        showErrors(result.errors);
      } else {
        setStatus(result.reason === "limit" ? "limit" : "failed");
      }
    } catch {
      setStatus("failed");
    }
    return false;
  };

  /** Clears old messages as soon as the visitor changes something. */
  const onInput = (event: React.FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    if (status !== "sending") setStatus("idle");
    if (name in errors) setErrors((current) => withoutError(current, name));
  };

  return { form, status, errors, setErrors, send, onInput };
}
