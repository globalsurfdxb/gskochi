"use client";

import Link from "next/link";
import { useState } from "react";
import { topics } from "@/content/site";
import { contactSchema } from "@/lib/schemas";
import { Field, FormMessage, Honeypot } from "./FormParts";
import { useSendForm } from "./useSendForm";

export function ContactForm({ topic }: { topic: string }) {
  const { form, status, errors, send, onInput } = useSendForm("/api/contact", contactSchema);
  const [selected, setSelected] = useState(topic);
  const { email } = topics.find(({ id }) => id === selected) ?? topics[0];

  return (
    <form
      ref={form}
      method="post"
      action="/api/contact"
      noValidate
      onInput={onInput}
      onSubmit={(event) => {
        event.preventDefault();
        void send(new FormData(event.currentTarget));
      }}
      className="panel form relative"
    >
      <h1 tabIndex={-1}>Say hello</h1>
      <p className="text-soft">
        Got a question for us, or for one of the companies in Dubai? Write to us here and we’ll get it to the right
        person.
      </p>
      <Honeypot />
      <Field name="name" label="Name" half error={errors.name}>
        {(control) => <input {...control} autoComplete="name" />}
      </Field>
      <Field name="email" label="Email" half error={errors.email}>
        {(control) => <input {...control} type="email" autoComplete="email" />}
      </Field>
      <Field name="phone" label="Phone" half optional error={errors.phone}>
        {(control) => <input {...control} type="tel" autoComplete="tel" />}
      </Field>
      <Field name="topic" label="I am writing about" half error={errors.topic}>
        {(control) => (
          <select {...control} value={selected} onChange={(event) => setSelected(event.target.value)}>
            {topics.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        {(control) => <textarea {...control} />}
      </Field>
      <div>
        <button className="btn" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </button>
      </div>
      <p className="text-[14px] text-soft">
        Applying for a job? <Link href="/careers#apply">Use the application form</Link>.
      </p>
      <FormMessage status={status} sentTitle="Message sent" email={email} />
    </form>
  );
}
