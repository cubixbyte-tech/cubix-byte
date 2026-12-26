"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Plus } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";
import { consultationFormContent } from "@/content/contact";
import {
  copyTextToClipboard,
  formatConsultationEnquiry,
  type PreparedEnquiry,
} from "@/lib/enquiry-delivery";

type FormValues = {
  fullName: string;
  email: string;
  companyName: string;
  topic: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.topic.trim()) {
    errors.topic = "Please share a brief note about what you'd like to discuss.";
  }

  if (values.preferredDate) {
    const today = getTodayIsoDate();
    if (values.preferredDate < today) {
      errors.preferredDate = "Please choose today or a future date.";
    }
  }

  if (values.preferredTime && !values.preferredDate) {
    errors.preferredDate = "Please choose a preferred date to go with your time.";
  }

  return errors;
}

const inputBaseClass =
  "w-full rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-foreground placeholder:text-muted-foreground transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

const labelClass = "typography-body-small mb-1.5 block font-medium text-foreground";

export function ConsultationForm() {
  const idPrefix = useId();
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    companyName: "",
    topic: "",
    preferredDate: "",
    preferredTime: "",
    timezone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [minDate, setMinDate] = useState<string>("");
  const [schedulingOpen, setSchedulingOpen] = useState<boolean>(false);
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const fallbackRef = useRef<HTMLTextAreaElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMinDate(getTodayIsoDate());
      try {
        const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (detected) {
          setValues((prev) => (prev.timezone ? prev : { ...prev, timezone: detected }));
        }
      } catch {
        // Leave editable timezone empty if detection is unavailable.
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (prepared) {
      setPrepared(null);
      setStatusMessage("");
      setCopyState("idle");
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0] as keyof FormValues | undefined;
    if (firstInvalid) {
      if (
        firstInvalid === "preferredDate" ||
        firstInvalid === "preferredTime" ||
        firstInvalid === "timezone"
      ) {
        setSchedulingOpen(true);
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(`${idPrefix}-${firstInvalid}`);
        el?.focus();
      });
      setStatusMessage("Please review the highlighted fields before preparing your email.");
      return;
    }

    const enquiry = formatConsultationEnquiry({
      fullName: values.fullName,
      email: values.email,
      companyName: values.companyName,
      topic: values.topic,
      preferredDate: values.preferredDate,
      preferredTime: values.preferredTime,
      timezone: values.timezone,
    });

    setPrepared(enquiry);
    setCopyState("idle");
    setStatusMessage(
      enquiry.isLongMailto
        ? "Enquiry prepared. Because your note is detailed, please review or copy the full text below if your email app truncates the draft."
        : `Enquiry prepared. Use the button below to open your email application and send the draft to ${enquiry.to}.`,
    );

    requestAnimationFrame(() => {
      statusRef.current?.focus();
    });
  }

  async function handleCopy() {
    if (!prepared) return;
    const textToCopy = `To: ${prepared.to}\nSubject: ${prepared.subject}\n\n${prepared.body}`;
    const result = await copyTextToClipboard(textToCopy);
    if (result.ok) {
      setCopyState("copied");
      setStatusMessage(
        `Enquiry copied to your clipboard. Paste it into an email to ${prepared.to}.`,
      );
    } else {
      setCopyState("failed");
      setStatusMessage(
        "Automatic copy was blocked. The prepared enquiry text is selected below so you can copy it manually.",
      );
      requestAnimationFrame(() => {
        fallbackRef.current?.focus();
        fallbackRef.current?.select();
      });
    }
  }

  const fullNameId = `${idPrefix}-fullName`;
  const emailId = `${idPrefix}-email`;
  const companyId = `${idPrefix}-companyName`;
  const topicId = `${idPrefix}-topic`;
  const dateId = `${idPrefix}-preferredDate`;
  const timeId = `${idPrefix}-preferredTime`;
  const tzId = `${idPrefix}-timezone`;
  const tzListId = `${idPrefix}-tz-list`;

  const schedulingSummary = values.preferredDate
    ? `${values.preferredDate}${values.preferredTime ? ` · ${values.preferredTime}` : ""}${values.timezone ? ` (${values.timezone})` : ""}`
    : values.timezone
      ? `Timezone: ${values.timezone}`
      : "Optional date, time & timezone";

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h2 className="typography-h4 text-foreground">
        {consultationFormContent.heading}
      </h2>
      <p className="typography-body-small mt-1.5 text-muted-foreground">
        {consultationFormContent.supportingNotice}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={fullNameId} className={labelClass}>
              Full name <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <input
              id={fullNameId}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${fullNameId}-error` : undefined}
              value={values.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={inputBaseClass}
            />
            {errors.fullName && (
              <p id={`${fullNameId}-error`} className="typography-caption mt-1.5 text-danger" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={emailId} className={labelClass}>
              Email address <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={inputBaseClass}
            />
            {errors.email && (
              <p id={`${emailId}-error`} className="typography-caption mt-1.5 text-danger" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor={companyId} className={labelClass}>
            Company name{" "}
            <span className="typography-caption font-normal text-muted-foreground">
              (optional)
            </span>
          </label>
          <input
            id={companyId}
            name="companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor={topicId} className={labelClass}>
            Discussion topic or project context{" "}
            <span className="text-primary" aria-hidden="true">*</span>
          </label>
          <textarea
            id={topicId}
            name="topic"
            rows={4}
            required
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? `${topicId}-error` : undefined}
            value={values.topic}
            onChange={(e) => updateField("topic", e.target.value)}
            placeholder="Share a brief overview of what you'd like to explore."
            className={`${inputBaseClass} resize-y`}
          />
          {errors.topic && (
            <p id={`${topicId}-error`} className="typography-caption mt-1.5 text-danger" role="alert">
              {errors.topic}
            </p>
          )}
        </div>

        <details
          open={schedulingOpen}
          onToggle={(e) => setSchedulingOpen(e.currentTarget.open)}
          className="group border-y border-border py-3.5"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring [&::-webkit-details-marker]:hidden">
            <span className="min-w-0">
              <span className="typography-body-small block font-medium text-foreground">
                Preferred consultation timing{" "}
                <span className="typography-caption font-normal text-muted-foreground">
                  (optional)
                </span>
              </span>
              <span className="typography-caption block truncate text-muted-foreground">
                {schedulingSummary}
              </span>
            </span>
            <Plus
              aria-hidden="true"
              className="size-4 shrink-0 text-primary transition-transform duration-200 motion-reduce:transition-none group-open:rotate-45"
            />
          </summary>

          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={dateId} className={labelClass}>
                  Preferred date
                </label>
                <input
                  id={dateId}
                  name="preferredDate"
                  type="date"
                  min={minDate || undefined}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? `${dateId}-error` : undefined}
                  value={values.preferredDate}
                  onChange={(e) => updateField("preferredDate", e.target.value)}
                  className={inputBaseClass}
                />
                {errors.preferredDate && (
                  <p id={`${dateId}-error`} className="typography-caption mt-1.5 text-danger" role="alert">
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={timeId} className={labelClass}>
                  Preferred time
                </label>
                <input
                  id={timeId}
                  name="preferredTime"
                  type="time"
                  value={values.preferredTime}
                  onChange={(e) => updateField("preferredTime", e.target.value)}
                  className={inputBaseClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor={tzId} className={labelClass}>
                Timezone{" "}
                <span className="typography-caption font-normal text-muted-foreground">
                  (editable)
                </span>
              </label>
              <input
                id={tzId}
                name="timezone"
                type="text"
                list={tzListId}
                autoComplete="off"
                value={values.timezone}
                onChange={(e) => updateField("timezone", e.target.value)}
                placeholder="e.g. Europe/London or America/New_York"
                className={inputBaseClass}
              />
              <datalist id={tzListId}>
                {consultationFormContent.commonTimezones.map((tz) => (
                  <option key={tz} value={tz} />
                ))}
              </datalist>
              <p className="typography-caption mt-1.5 text-muted-foreground">
                Preferred times are not confirmed automatically; our team will coordinate a time with you.
              </p>
            </div>
          </div>
        </details>

        <Button type="submit" className="w-full justify-center">
          {consultationFormContent.submitLabel}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      </form>

      <div aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {prepared && (
        <div
          ref={statusRef}
          tabIndex={-1}
          className="mt-6 rounded-md border border-border-strong bg-background p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <p className="typography-label text-primary">Enquiry prepared</p>
          <p className="typography-body-small mt-1.5 text-foreground">
            Your email draft is ready for{" "}
            <span className="font-medium">{prepared.to}</span>. Nothing has been
            sent yet—please open your email application and send it manually.
          </p>

          {prepared.isLongMailto && (
            <p className="typography-caption mt-2 rounded-xs bg-warning-surface px-3 py-2 text-warning">
              Your message is quite detailed. Some email apps truncate long{" "}
              <code className="font-mono">mailto:</code> links, so please copy the
              prepared text below if anything looks missing.
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink
              href={prepared.mailtoHref}
              onClick={() =>
                setStatusMessage(
                  `Email application requested. Please review and send the draft to ${prepared.to}.`,
                )
              }
            >
              <Mail size={16} aria-hidden="true" />
              Open Email Application
            </ButtonLink>
            <Button variant="outline" onClick={handleCopy}>
              {copyState === "copied" ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  Enquiry Copied
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  Copy Enquiry Text
                </>
              )}
            </Button>
          </div>

          <div className="mt-4">
            <label
              htmlFor={`${idPrefix}-preview`}
              className="typography-caption mb-1.5 block text-muted-foreground"
            >
              Prepared email text (selectable fallback)
            </label>
            <textarea
              ref={fallbackRef}
              id={`${idPrefix}-preview`}
              readOnly
              rows={7}
              value={`To: ${prepared.to}\nSubject: ${prepared.subject}\n\n${prepared.body}`}
              className="w-full rounded-sm border border-border-strong bg-surface p-3 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            />
          </div>
        </div>
      )}
    </div>
  );
}
