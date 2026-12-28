"use client";

import { useEffect, useRef } from "react";
import type { SendStatus } from "./useSendForm";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  half?: boolean;
  /** Receives the attributes the input, select or textarea needs. */
  children: (control: {
    name: string;
    className: string;
    "aria-required"?: true;
    "aria-invalid"?: true;
    "aria-describedby"?: string;
  }) => React.ReactNode;
};

export function Field({ name, label, error, optional, half, children }: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <div className={`field ${half ? "half" : ""}`}>
      <label className="field">
        <span>
          {label}
          {optional && <small> optional</small>}
        </span>
        {children({
          name,
          className: "control",
          "aria-required": optional ? undefined : true,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        })}
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      {message}
    </p>
  );
}

/** Hidden from people. Bots that fill in every field give themselves away. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this empty
        <input name="extra_info" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

type MessageProps = { status: SendStatus; sentTitle: string; email: string };

export function FormMessage({ status, sentTitle, email }: MessageProps) {
  const box = useRef<HTMLDivElement>(null);
  const visible = status === "sent" || status === "limit" || status === "failed";
  useEffect(() => {
    if (visible) box.current?.focus();
  }, [visible, status]);
  if (!visible) return null;

  const link = <a href={`mailto:${email}`}>{email}</a>;
  return (
    <div
      ref={box}
      tabIndex={-1}
      role={status === "sent" ? "status" : "alert"}
      className="grid gap-3 rounded-[14px] bg-gs-it-tint p-[22px] focus:outline-none"
    >
      <h3>{status === "sent" ? sentTitle : "This did not send"}</h3>
      {status === "sent" && <p>We will reply to your email address.</p>}
      {status === "failed" && <p>Check your connection and try again, or email {link}.</p>}
      {status === "limit" && <p>You have tried a few times already. Wait ten minutes and try again, or email {link}.</p>}
    </div>
  );
}
