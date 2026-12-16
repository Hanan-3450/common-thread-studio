"use client";

import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import {
  BUDGET_PRESETS,
  PROJECT_TYPES,
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";

type FieldErrors = Partial<Record<keyof ContactFormValues, string[]>>;

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  projectType: "Frontend Development",
  budget: "",
  message: "",
};

interface SuccessResult {
  referenceId: string;
  name: string;
  projectType: string;
  budget: string;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SuccessResult | null>(null);

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const { fieldErrors: errors } = z.flattenError(parsed.error);
      setFieldErrors(errors);
      setFormError("Please review the highlighted fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(
          data.message ?? "Something went wrong. Please check your entries."
        );
        return;
      }

      setSubmitted({
        referenceId: data.referenceId,
        name: data.summary.name,
        projectType: data.summary.projectType,
        budget: data.summary.budget,
      });
      setValues(INITIAL_VALUES);
    } catch {
      setFormError("Network error while sending inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="glass-card rounded-2xl p-8"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-accent-soft text-accent-text">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
          Inquiry received, {submitted.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Thanks for reaching out about{" "}
          <strong className="font-semibold text-ink">
            {submitted.projectType}
          </strong>{" "}
          (Budget: <strong className="font-semibold text-ink">{submitted.budget}</strong>).
          We review every brief within one business day.
        </p>
        <p className="mt-4 inline-block rounded-lg border border-border bg-paper/70 px-3 py-1.5 font-mono text-xs text-ink">
          Reference ID: {submitted.referenceId}
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-card space-y-6 rounded-2xl p-6 sm:p-8"
    >
      {formError && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-red-400 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-800/70 dark:bg-red-950/60 dark:text-red-200"
        >
          {formError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-ink"
          >
            Full name <span className="text-accent-text">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            placeholder="Hanan Mohammed"
            className="mt-2 w-full rounded-xl border border-border bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70"
          />
          {fieldErrors.name?.[0] && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-ink"
          >
            Work email <span className="text-accent-text">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            placeholder="han@company.com"
            className="mt-2 w-full rounded-xl border border-border bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70"
          />
          {fieldErrors.email?.[0] && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-company"
          className="block text-sm font-semibold text-ink"
        >
          Company or organization{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={values.company}
          onChange={(e) => handleFieldChange("company", e.target.value)}
          placeholder="Addis Freight"
          className="mt-2 w-full rounded-xl border border-border bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70"
        />
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">
          Service area <span className="text-accent-text">*</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {PROJECT_TYPES.map((type) => {
            const isSelected = values.projectType === type;
            return (
              <label
                key={type}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isSelected
                    ? "border-gold bg-accent-soft text-ink"
                    : "border-border bg-paper/60 text-ink hover:border-gold/60"
                }`}
              >
                <input
                  type="radio"
                  name="projectType"
                  value={type}
                  checked={isSelected}
                  onChange={() => handleFieldChange("projectType", type)}
                  className="h-4 w-4 accent-gold"
                />
                <span>{type}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="contact-budget"
          className="block text-sm font-semibold text-ink"
        >
          Estimated budget <span className="text-accent-text">*</span>
        </label>
        <input
          id="contact-budget"
          name="budget"
          type="text"
          required
          value={values.budget}
          onChange={(e) => handleFieldChange("budget", e.target.value)}
          aria-invalid={Boolean(fieldErrors.budget)}
          aria-describedby={
            fieldErrors.budget ? "contact-budget-error" : "contact-budget-hint"
          }
          placeholder="Type your budget (e.g., $4,000 or ETB 180,000)"
          className="mt-2 w-full rounded-xl border border-border bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70"
        />
        <p id="contact-budget-hint" className="mt-1.5 text-xs text-muted">
          Enter any amount/currency, or pick a quick range below:
        </p>

        <div className="mt-2 flex flex-wrap gap-2">
          {BUDGET_PRESETS.map((preset) => {
            const isActive = values.budget === preset;
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleFieldChange("budget", preset)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-gold bg-accent-soft text-ink"
                    : "border-border bg-paper/60 text-muted hover:border-gold/60 hover:text-ink"
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>

        {fieldErrors.budget?.[0] && (
          <p
            id="contact-budget-error"
            className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
          >
            {fieldErrors.budget[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-ink"
        >
          Project brief or timeline <span className="text-accent-text">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : "contact-message-hint"
          }
          placeholder="Tell us about your platforms (web, mobile, game, API), goals, or target launch date..."
          className="mt-2 w-full rounded-xl border border-border bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70"
        />
        <p id="contact-message-hint" className="mt-1.5 text-xs text-muted">
          Minimum 15 characters.
        </p>
        {fieldErrors.message?.[0] && (
          <p
            id="contact-message-error"
            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
          >
            {fieldErrors.message[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg ring-1 ring-gold/60 transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending inquiry...
          </>
        ) : (
          <>
            Send project inquiry
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}