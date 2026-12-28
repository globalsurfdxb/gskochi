"use client";

import { useEffect, useRef, useState } from "react";
import { applicationRoles, futureRole } from "@/content/jobs";
import { applicationSchema, CV_MAX_MB, cvSchema, experienceOptions, noticeOptions, withoutError } from "@/lib/schemas";
import { APPLY_EVENT } from "./ApplyLink";
import { Field, FieldError, FormMessage, Honeypot } from "./FormParts";
import { useSendForm } from "./useSendForm";

export function ApplicationForm({ role }: { role: string }) {
  const { form, status, errors, setErrors, send, onInput } = useSendForm("/api/careers", applicationSchema);
  const [selected, setSelected] = useState(role);
  const [cv, setCv] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const { email } = applicationRoles.find(({ id }) => id === selected) ?? futureRole;

  // "Apply for this role" chooses the role and moves here, keeping anything already typed.
  useEffect(() => {
    const focusHeading = () => heading.current?.focus({ preventScroll: true });
    if (window.location.hash === "#apply") focusHeading();
    const apply = (event: Event) => {
      setSelected((event as CustomEvent<string>).detail);
      focusHeading();
    };
    window.addEventListener(APPLY_EVENT, apply);
    return () => window.removeEventListener(APPLY_EVENT, apply);
  }, []);

  const chooseCv = (file: File | undefined) => {
    if (!file) return;
    const parsed = cvSchema.safeParse(file);
    setCv(parsed.success ? file : null);
    setErrors((current) =>
      parsed.success
        ? withoutError(current, "cv")
        : { ...current, cv: parsed.error.issues[0]?.message ?? "Choose a PDF, DOC or DOCX file." },
    );
  };

  return (
    <form
      ref={form}
      id="apply"
      method="post"
      action="/api/careers"
      encType="multipart/form-data"
      noValidate
      onInput={onInput}
      onSubmit={async (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        data.delete("cv");
        if (cv) data.append("cv", cv, cv.name);
        const sent = await send(data, cv ? {} : { cv: errors.cv ?? "Add your CV to apply." });
        if (sent) setCv(null);
      }}
      className="panel form relative scroll-mt-gutter"
    >
      <div>
        <h2 ref={heading} tabIndex={-1}>
          Send us your CV
        </h2>
        <p className="mt-3 text-soft">
          Can’t see the right job? Pick “Future role” and tell us what you’re good at.
        </p>
      </div>
      <Honeypot />
      <Field name="role" label="Role" error={errors.role}>
        {(control) => (
          <select {...control} value={selected} onChange={(event) => setSelected(event.target.value)}>
            {applicationRoles.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field name="name" label="Full name" half error={errors.name}>
        {(control) => <input {...control} autoComplete="name" />}
      </Field>
      <Field name="email" label="Email" half error={errors.email}>
        {(control) => <input {...control} type="email" autoComplete="email" />}
      </Field>
      <Field name="phone" label="Phone" half error={errors.phone}>
        {(control) => <input {...control} type="tel" autoComplete="tel" />}
      </Field>
      <Field name="location" label="Current location" half error={errors.location}>
        {(control) => <input {...control} autoComplete="address-level2" />}
      </Field>
      <Field name="experience" label="Total experience" half error={errors.experience}>
        {(control) => (
          <select {...control} defaultValue="1–3 years">
            {experienceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="notice" label="Notice period" half error={errors.notice}>
        {(control) => (
          <select {...control} defaultValue="30 days">
            {noticeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="portfolio" label="Portfolio or LinkedIn" optional error={errors.portfolio}>
        {(control) => <input {...control} inputMode="url" autoComplete="url" />}
      </Field>
      <div>
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            chooseCv(event.dataTransfer.files[0]);
          }}
          className={`relative block rounded-[14px] border-[1.5px] px-5 py-[26px] text-center text-[16px] focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-gs-it hover:border-gs-it hover:bg-gs-it-tint ${cv ? "border-solid" : "border-dashed"} ${cv || dragging ? "border-gs-it" : "border-field-line"} ${dragging ? "bg-gs-it-tint" : "bg-field"}`}
        >
          <b className="block font-medium wrap-anywhere text-gs-it">{cv ? cv.name : "Choose your CV or drop it here"}</b>
          <small id="cv-hint" className="text-[14px] text-soft">
            {cv
              ? `${Math.max(1, Math.round(cv.size / 1024))} KB. Choose again to replace it.`
              : `PDF, DOC or DOCX, up to ${CV_MAX_MB} MB`}
          </small>
          <input
            type="file"
            name="cv"
            accept=".pdf,.doc,.docx"
            aria-label="CV file"
            aria-required="true"
            aria-invalid={errors.cv ? true : undefined}
            aria-describedby="cv-hint cv-error"
            onChange={(event) => {
              chooseCv(event.target.files?.[0]);
              event.target.value = "";
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
        <FieldError id="cv-error" message={errors.cv} />
      </div>
      <Field name="note" label="Anything you’d like to add?" optional error={errors.note}>
        {(control) => <textarea {...control} />}
      </Field>
      <div>
        <label className="flex items-start gap-3 text-[16px]">
          <input
            type="checkbox"
            name="consent"
            aria-required="true"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-[22px] flex-none accent-gs-it"
          />
          <span>I’m happy for Global Surf IT to use my details and CV to consider my application.</span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
      </div>
      <div>
        <button className="btn" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Submit application"}
        </button>
      </div>
      <FormMessage status={status} sentTitle="Application received" email={email} />
    </form>
  );
}
