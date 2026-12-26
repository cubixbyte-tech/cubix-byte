"use client";

import { useId, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Button, ButtonLink, Eyebrow } from "@/components/ui";
import { projectIntroductionContent } from "@/content/start-a-project";
import {
  copyTextToClipboard,
  formatProjectIntroduction,
  type PreparedEnquiry,
} from "@/lib/enquiry-delivery";

type FormValues = {
  interests: string[];
  idea: string;
  fullName: string;
  email: string;
};

type FormErrors = Partial<Record<"fullName" | "email", string>>;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your name.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}

const inputBaseClass =
  "w-full rounded-sm border border-border-strong bg-surface px-4 py-3 text-foreground placeholder:text-muted-foreground transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

const labelClass = "typography-body-small mb-1.5 block font-medium text-foreground";

export function ProjectIntroductionForm() {
  const idPrefix = useId();
  const [values, setValues] = useState<FormValues>({
    interests: [],
    idea: "",
    fullName: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const fallbackRef = useRef<HTMLTextAreaElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);

  function clearPrepared() {
    if (prepared) {
      setPrepared(null);
      setStatusMessage("");
      setCopyState("idle");
    }
  }

  function toggleInterest(label: string) {
    setValues((prev) => {
      const exists = prev.interests.includes(label);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== label)
          : [...prev.interests, label],
      };
    });
    clearPrepared();
  }

  function updateField(key: "idea" | "fullName" | "email", value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key !== "idea" && errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    clearPrepared();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0] as
      | "fullName"
      | "email"
      | undefined;
    if (firstInvalid) {
      document.getElementById(`${idPrefix}-${firstInvalid}`)?.focus();
      setStatusMessage("Please add your name and a valid email address before preparing your email.");
      return;
    }

    const enquiry = formatProjectIntroduction({
      interests: values.interests,
      idea: values.idea,
      fullName: values.fullName,
      email: values.email,
    });

    setPrepared(enquiry);
    setCopyState("idle");
    setStatusMessage(
      enquiry.isLongMailto
        ? "Project introduction prepared. Because your note is detailed, please review or copy the full text below if your email app truncates the draft."
        : `Project introduction prepared. Open your email application to review and send the draft to ${enquiry.to}.`,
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
        `Project introduction copied to your clipboard. Paste it into an email to ${prepared.to}.`,
      );
    } else {
      setCopyState("failed");
      setStatusMessage(
        "Automatic copy was blocked. The prepared email text is selected below so you can copy it manually.",
      );
      requestAnimationFrame(() => {
        fallbackRef.current?.focus();
        fallbackRef.current?.select();
      });
    }
  }

  const ideaId = `${idPrefix}-idea`;
  const nameId = `${idPrefix}-fullName`;
  const emailId = `${idPrefix}-email`;
  const interestGroupId = `${idPrefix}-interests`;

  return (
    <section
      aria-labelledby="project-intro-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-2">
          <Eyebrow>{projectIntroductionContent.eyebrow}</Eyebrow>
          <h2
            id="project-intro-heading"
            className="typography-h2 mt-3 text-balance text-foreground"
          >
            {projectIntroductionContent.heading}
          </h2>
          <p className="typography-body mt-4 max-w-[44ch] text-muted-foreground">
            {projectIntroductionContent.description}
          </p>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <p id={interestGroupId} className={labelClass}>
                {projectIntroductionContent.interestLabel}{" "}
                <span className="typography-caption font-normal text-muted-foreground">
                  ({projectIntroductionContent.interestHint})
                </span>
              </p>
              <div
                role="group"
                aria-labelledby={interestGroupId}
                className="mt-2.5 flex flex-wrap gap-2.5"
              >
                {projectIntroductionContent.interests.map((interest) => {
                  const selected = values.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleInterest(interest)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                        selected
                          ? "border-primary bg-surface-inverse text-foreground-inverse"
                          : "border-border-strong bg-surface text-foreground hover:bg-surface-muted/60"
                      }`}
                    >
                      {selected && (
                        <Check
                          size={14}
                          aria-hidden="true"
                          className="shrink-0 text-accent"
                        />
                      )}
                      <span>{interest}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor={ideaId} className={labelClass}>
                Tell us about your idea{" "}
                <span className="typography-caption font-normal text-muted-foreground">
                  (optional)
                </span>
              </label>
              <textarea
                id={ideaId}
                name="idea"
                rows={4}
                value={values.idea}
                onChange={(e) => updateField("idea", e.target.value)}
                placeholder="A sentence or two is plenty—or leave this blank and we'll talk it through."
                className={`${inputBaseClass} resize-y`}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={nameId} className={labelClass}>
                  Your name <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id={nameId}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? `${nameId}-error` : undefined}
                  value={values.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className={inputBaseClass}
                />
                {errors.fullName && (
                  <p
                    id={`${nameId}-error`}
                    className="typography-caption mt-1.5 text-danger"
                    role="alert"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={emailId} className={labelClass}>
                  Your email <span className="text-primary" aria-hidden="true">*</span>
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
                  <p
                    id={`${emailId}-error`}
                    className="typography-caption mt-1.5 text-danger"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit">
                {projectIntroductionContent.submitLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
              <p className="typography-caption max-w-[38ch] text-muted-foreground">
                {projectIntroductionContent.supportingNotice}
              </p>
            </div>
          </form>

          <div aria-live="polite" className="sr-only">
            {statusMessage}
          </div>

          {prepared && (
            <div
              ref={statusRef}
              tabIndex={-1}
              className="mt-8 rounded-md border border-border-strong bg-surface p-6 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <p className="typography-label text-primary">
                Project introduction prepared
              </p>
              <p className="typography-body-small mt-1.5 text-foreground">
                Your email draft is ready for{" "}
                <span className="font-medium">{prepared.to}</span>. Nothing has
                been sent yet—please open your email application to review and
                send it manually.
              </p>

              {prepared.isLongMailto && (
                <p className="typography-caption mt-2 rounded-xs bg-warning-surface px-3 py-2 text-warning">
                  Your message is quite detailed. Some email apps truncate long{" "}
                  <code className="font-mono">mailto:</code> links, so please copy
                  the prepared text below if anything looks missing.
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
                  className="w-full rounded-sm border border-border-strong bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
