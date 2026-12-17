"use client";

import Link from "next/link";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BookingsLink } from "@/components/brand";
import { recordAnalytics } from "@/lib/analytics";
import { eventTypes, inquirySchema, inquiryServices, referralOptions, type Inquiry, type InquiryValues } from "@/lib/inquiry";
import { sitePath } from "@/lib/site-path";

function Field({ name, label, error, required, wide, children }: {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "form-field form-field--wide" : "form-field"}>
      <label htmlFor={name}>{label}{required && <span className="required-mark" aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p className="field-error" id={name + "-error"}>{error}</p>}
    </div>
  );
}

export function InquiryForm({ connected, service }: { connected: boolean; service?: InquiryValues["service"] }) {
  const [submissionError, setSubmissionError] = useState("");
  const [accepted, setAccepted] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const requestId = useRef<{ body: string; key: string } | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<InquiryValues, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    mode: "onTouched",
    defaultValues: { service: service || "" },
  });

  useEffect(() => {
    if (accepted) confirmation.current?.focus();
  }, [accepted]);

  function input(name: keyof InquiryValues) {
    return {
      ...register(name),
      id: name,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }

  async function onSubmit(values: Inquiry) {
    if (!connected) return;
    setSubmissionError("");
    try {
      const body = JSON.stringify(values);
      if (body !== requestId.current?.body) requestId.current = { body, key: crypto.randomUUID() };
      const response = await fetch(sitePath("/api/inquiries"), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestId.current.key },
        body,
        signal: AbortSignal.timeout(16_000),
      });
      const result: { ok?: boolean; message?: string } = await response.json();
      if (response.ok && result.ok === true) {
        setAccepted(true);
        recordAnalytics("inquiry_success");
      } else {
        setSubmissionError(result.message || "Your inquiry couldn’t be sent. Please try again.");
      }
    } catch {
      setSubmissionError("We couldn’t confirm delivery. Please try again or email Kouri directly.");
    }
  }

  if (accepted) {
    return (
      <div className="inquiry-success" role="status" ref={confirmation} tabIndex={-1}>
        <CircleCheck size={29} strokeWidth={1.6} aria-hidden="true" />
        <h2>Thank you for your inquiry.</h2>
        <p>Your message has been sent to Style With Grace Events. Kouri can reply using the email address you shared.</p>
        <Link href="/events" className="text-link">Explore Our Events <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <form className="inquiry-form" noValidate onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      onChangeCapture={(event) => {
        if (connected && !started.current && event.target instanceof HTMLElement && event.target.id !== "inquiry-website") {
          started.current = true;
          recordAnalytics("inquiry_form_start");
        }
      }}>
      {!connected && (
        <div className="form-notice" role="status">
          <p><strong>Online inquiries are temporarily unavailable.</strong></p>
          <p>You can send your details directly to <BookingsLink placement="inquiry_unavailable" />.</p>
        </div>
      )}
      <p className="form-instructions">Fields marked with an asterisk are required.</p>
      <div className="form-grid">
        <Field name="fullName" label="Full name" required error={errors.fullName?.message}>
          <input {...input("fullName")} autoComplete="name" maxLength={100} required />
        </Field>
        <Field name="email" label="Email address" required error={errors.email?.message}>
          <input {...input("email")} type="email" autoComplete="email" maxLength={254} required />
        </Field>
        <Field name="phone" label="Phone number" error={errors.phone?.message}>
          <input {...input("phone")} type="tel" autoComplete="tel" maxLength={40} />
        </Field>
        <Field name="eventType" label="Event type" required error={errors.eventType?.message}>
          <select {...input("eventType")} required defaultValue="">
            <option value="" disabled>Choose an event type</option>
            {eventTypes.map((value) => <option key={value}>{value}</option>)}
          </select>
        </Field>
        <Field name="timeframe" label="Event date or approximate timeframe" error={errors.timeframe?.message}>
          <input {...input("timeframe")} placeholder="e.g., October or date flexible" maxLength={120} />
        </Field>
        <Field name="city" label="Event city or venue" error={errors.city?.message}>
          <input {...input("city")} placeholder="e.g., Palmdale or venue not selected" maxLength={120} />
        </Field>
        <Field name="guestCount" label="Estimated guest count" error={errors.guestCount?.message}>
          <input {...input("guestCount")} placeholder="e.g., 35 or not sure yet" maxLength={60} />
        </Field>
        <Field name="budget" label="Estimated budget for planning and design" error={errors.budget?.message}>
          <input {...input("budget")} placeholder="A range is welcome, or “I’d like guidance”" maxLength={120} />
        </Field>
        <Field name="service" label="Services of interest" error={errors.service?.message}>
          <select {...input("service")} defaultValue={service || ""}>
            <option value="">Choose a service</option>
            {inquiryServices.map((value) => <option key={value}>{value}</option>)}
          </select>
        </Field>
        <Field name="referral" label="How did you hear about us?" error={errors.referral?.message}>
          <select {...input("referral")}>
            <option value="">Select an option</option>
            {referralOptions.map((value) => <option key={value}>{value}</option>)}
          </select>
        </Field>
        <Field name="vision" label="Tell us about your vision" wide error={errors.vision?.message}>
          <textarea {...input("vision")} rows={5} maxLength={2000} placeholder="Share the feeling, colors, or ideas you’re drawn to." />
        </Field>
        <Field name="inspiration" label="Inspiration link" wide error={errors.inspiration?.message}>
          <input {...input("inspiration")} type="url" placeholder="https://" maxLength={500} />
        </Field>
        <div hidden aria-hidden="true">
          <label htmlFor="inquiry-website">Website</label>
          <input {...register("website")} id="inquiry-website" tabIndex={-1} autoComplete="off" maxLength={120} />
        </div>
      </div>
      {submissionError && (
        <div className="form-notice form-notice--error" role="alert">
          <p>{submissionError}</p>
          <p><BookingsLink placement="inquiry_error" /></p>
        </div>
      )}
      <div className="form-submit">
        <button className="button button--ink" type="submit" disabled={!connected || isSubmitting}>
          {isSubmitting ? "Sending Your Inquiry…" : "Send My Inquiry"}
          {isSubmitting ? <LoaderCircle className="submit-spinner" size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
        </button>
        {isSubmitting && <span className="sr-only" role="status">Sending your inquiry.</span>}
        <p>Submitting an inquiry does not reserve an event date. <Link href="/privacy">Privacy Policy</Link></p>
      </div>
    </form>
  );
}
