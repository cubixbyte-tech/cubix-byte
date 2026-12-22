"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  Clock3,
  Globe2,
  LoaderCircle,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";

const launchWindows = [
  "As soon as practical",
  "Within 1–3 months",
  "In 3–6 months",
  "Still exploring",
];
const budgetRanges = [
  "Under $10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000+",
  "Still deciding",
];
const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
];

type ConsultationField =
  | "consult-date"
  | "consult-time"
  | "consult-goal"
  | "consult-launch"
  | "consult-budget"
  | "consult-name"
  | "consult-email";

function FieldError({
  field,
  activeField,
  message,
}: {
  field: ConsultationField;
  activeField: ConsultationField | null;
  message: string;
}) {
  if (field !== activeField) return null;

  return (
    <p
      className="mt-1 text-xs text-red-700"
      id={`${field}-error`}
      role="alert"
    >
      {message}
    </p>
  );
}

function localDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function subscribeToLocalSettings() {
  return () => {};
}

function getLocalDate() {
  return localDateValue(new Date());
}

function getLocalTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "Your local time";
}

export function ConsultationScheduler() {
  const today = useSyncExternalStore(
    subscribeToLocalSettings,
    getLocalDate,
    () => "",
  );
  const timezone = useSyncExternalStore(
    subscribeToLocalSettings,
    getLocalTimezone,
    () => "Detecting your time zone…",
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [goal, setGoal] = useState("");
  const [launch, setLaunch] = useState("");
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<ConsultationField | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);

  const isWeekday = useMemo(() => {
    if (!date) return false;
    const [year, month, day] = date.split("-").map(Number);
    const weekday = new Date(year, month - 1, day).getDay();
    return weekday > 0 && weekday < 6;
  }, [date]);

  const mailto = useMemo(() => {
    const subject = "Private 30-minute consultation request";
    const body = [
      `Name: ${name}`,
      `Work email: ${email}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time} (${timezone})`,
      `What I want to achieve: ${goal}`,
      `Target launch window: ${launch}`,
      `Estimated budget: ${budget}`,
      "",
      "I understand this is a preferred slot request. Please confirm availability and send a calendar invite by reply.",
    ].join("\n");
    return `mailto:hello@cubixbyte.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [budget, date, email, goal, launch, name, time, timezone]);

  const clearError = () => {
    setError("");
    setErrorField(null);
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let invalidField: ConsultationField | null = null;
    let errorMessage = "";

    if (!date || (today && date < today)) {
      invalidField = "consult-date";
      errorMessage = "Choose a date that is today or later.";
    } else if (!time) {
      invalidField = "consult-time";
      errorMessage = "Choose a preferred time.";
    } else if (!isWeekday) {
      invalidField = "consult-date";
      errorMessage = "Choose a weekday; calls are scheduled Monday to Friday.";
    } else if (!goal.trim()) {
      invalidField = "consult-goal";
      errorMessage = "Tell us what you are looking to achieve.";
    } else if (!launch) {
      invalidField = "consult-launch";
      errorMessage = "Choose a target launch window.";
    } else if (!budget) {
      invalidField = "consult-budget";
      errorMessage = "Choose an estimated budget range.";
    } else if (!name.trim()) {
      invalidField = "consult-name";
      errorMessage = "Enter your name.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      invalidField = "consult-email";
      errorMessage = "Enter a valid work email address.";
    }

    if (invalidField) {
      setError(errorMessage);
      setErrorField(invalidField);
      event.currentTarget.querySelector<HTMLElement>(`#${invalidField}`)?.focus();
      return;
    }

    clearError();
    setLoading(true);
    window.location.href = mailto;
    window.setTimeout(() => {
      setLoading(false);
      setReady(true);
    }, 350);
  };

  if (ready) {
    return (
      <section className="flex min-h-[590px] flex-col items-start justify-center rounded-2xl border border-line bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.07)] max-md:min-h-[480px] max-md:p-5" aria-live="polite">
        <span className="mb-5 grid size-[50px] place-items-center rounded-[14px] bg-success-soft text-success-strong">
          <CalendarCheck2 size={24} aria-hidden="true" />
        </span>
        <p className="eyebrow">YOUR REQUEST IS READY</p>
        <h2 className="type-section-title-compact m-0 max-w-[500px]">One last step to get it on our calendar.</h2>
        <p className="my-3 max-w-[560px] text-ink-soft!">
          Your email app should open with your consultation request. Send that
          email and we’ll confirm your preferred time with a calendar invite.
        </p>
        <div className="mb-3.5 flex w-full items-center gap-2.5 rounded-[10px] border border-line p-3">
          <span className="grid size-[34px] place-items-center rounded-[9px] bg-brand-tint text-brand">
            <Clock3 size={17} aria-hidden="true" />
          </span>
          <div className="grid gap-0.5">
            <b className="text-sm text-ink">
              {date} at {time}
            </b>
            <small className="text-xs text-ink-soft">{timezone} · 30-minute consultation · preferred time</small>
          </div>
        </div>
        <p className="flex items-start gap-2 text-sm! text-ink-soft!">
          <ShieldCheck className="mt-0.5 shrink-0 text-muted" size={15} aria-hidden="true" /> No calendar invite has been sent yet; your
          slot is confirmed when our team replies.
        </p>
        <ButtonLink href={mailto}>
          <Mail size={17} /> Open request email
        </ButtonLink>
        <button
          className="mt-2 min-h-11 cursor-pointer border-0 bg-transparent p-0 text-sm font-bold text-brand-hover"
          type="button"
          onClick={() => setReady(false)}
        >
          Edit my request
        </button>
      </section>
    );
  }

  return (
    <form className="rounded-2xl border border-line bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.07)] max-md:p-5" onSubmit={submit} noValidate>
      <div className="flex items-center gap-3">
        <span className="grid size-[42px] shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
          <CalendarCheck2 size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="eyebrow mb-1">REQUEST YOUR SESSION</p>
          <h2 className="type-card-title m-0">Choose a time that suits you.</h2>
        </div>
      </div>
      <p className="my-3 mb-[18px] text-sm! text-ink-soft!">
        Pick a preferred weekday and time. We’ll confirm availability by email
        before adding anything to your calendar.
      </p>
      <fieldset className="mb-0 mt-[18px] min-w-0 border-0 border-t border-solid border-line p-0 pt-4 first:mt-0">
        <legend className="w-full pb-3 text-base font-bold text-ink">
          <span className="mr-2 text-xs tracking-widest text-brand">01</span> Preferred date &amp; time
        </legend>
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <div className="grid gap-1">
            <label className="text-sm font-semibold text-ink-soft" htmlFor="consult-date">
              Preferred weekday
            </label>
            <input
              className="block min-h-11 w-full rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
              id="consult-date"
              name="preferredDate"
              type="date"
              autoComplete="off"
              min={today}
              aria-invalid={errorField === "consult-date"}
              aria-describedby={
                errorField === "consult-date" ? "consult-date-error" : undefined
              }
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                clearError();
              }}
              required
            />
            <FieldError
              field="consult-date"
              activeField={errorField}
              message={error}
            />
          </div>
          <div className="grid gap-1">
            <label className="text-sm font-semibold text-ink-soft" htmlFor="consult-time">
              Preferred time
            </label>
            <select
              className="block min-h-11 w-full rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
              id="consult-time"
              name="preferredTime"
              autoComplete="off"
              aria-invalid={errorField === "consult-time"}
              aria-describedby={
                errorField === "consult-time" ? "consult-time-error" : undefined
              }
              value={time}
              onChange={(event) => {
                setTime(event.target.value);
                clearError();
              }}
              required
            >
              <option value="">Select a time</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <FieldError
              field="consult-time"
              activeField={errorField}
              message={error}
            />
          </div>
        </div>
        <p
          className={`mt-2 flex items-start gap-1.5 text-xs leading-normal ${date && !isWeekday ? "text-red-700" : "text-ink-soft"}`}
        >
          <Globe2 className="mt-0.5 shrink-0 text-muted" size={14} aria-hidden="true" />
          {date && !isWeekday
            ? "Please choose a weekday; calls are scheduled Monday to Friday."
            : `Times shown in ${timezone}. Your selection is a request, not a confirmed booking.`}
        </p>
      </fieldset>
      <fieldset className="mb-0 mt-[18px] min-w-0 border-0 border-t border-solid border-line p-0 pt-4">
        <legend className="w-full pb-3 text-base font-bold text-ink">
          <span className="mr-2 text-xs tracking-widest text-brand">02</span> Quick project brief
        </legend>
        <label className="mb-1 mt-1 block text-sm font-semibold text-ink-soft" htmlFor="consult-goal">
          What are you looking to achieve?
        </label>
        <textarea
          className="block min-h-[82px] w-full resize-y rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
          id="consult-goal"
          name="projectGoal"
          autoComplete="off"
          aria-invalid={errorField === "consult-goal"}
          aria-describedby={
            errorField === "consult-goal" ? "consult-goal-error" : undefined
          }
          rows={3}
          value={goal}
          onChange={(event) => {
            setGoal(event.target.value);
            clearError();
          }}
          placeholder="A product idea, a bottleneck, a workflow to improve…"
          required
        />
        <FieldError
          field="consult-goal"
          activeField={errorField}
          message={error}
        />
        <label className="mb-1 mt-3 block text-sm font-semibold text-ink-soft" htmlFor="consult-launch">
          Ideal target launch window
        </label>
        <select
          className="block min-h-11 w-full rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
          id="consult-launch"
          name="launchWindow"
          autoComplete="off"
          aria-invalid={errorField === "consult-launch"}
          aria-describedby={
            errorField === "consult-launch" ? "consult-launch-error" : undefined
          }
          value={launch}
          onChange={(event) => {
            setLaunch(event.target.value);
            clearError();
          }}
          required
        >
          <option value="">Select a window</option>
          {launchWindows.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <FieldError
          field="consult-launch"
          activeField={errorField}
          message={error}
        />
        <label className="mb-1 mt-3 block text-sm font-semibold text-ink-soft" htmlFor="consult-budget">
          Estimated budget range
        </label>
        <select
          className="block min-h-11 w-full rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
          id="consult-budget"
          name="budgetRange"
          autoComplete="off"
          aria-invalid={errorField === "consult-budget"}
          aria-describedby={
            errorField === "consult-budget" ? "consult-budget-error" : undefined
          }
          value={budget}
          onChange={(event) => {
            setBudget(event.target.value);
            clearError();
          }}
          required
        >
          <option value="">Select a range</option>
          {budgetRanges.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <FieldError
          field="consult-budget"
          activeField={errorField}
          message={error}
        />
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <div>
            <label className="mb-1 mt-3 block text-sm font-semibold text-ink-soft" htmlFor="consult-name">
              Name
            </label>
            <input
              className="block min-h-11 w-full rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
              id="consult-name"
              name="name"
              autoComplete="name"
              aria-invalid={errorField === "consult-name"}
              aria-describedby={
                errorField === "consult-name" ? "consult-name-error" : undefined
              }
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearError();
              }}
              required
            />
            <FieldError
              field="consult-name"
              activeField={errorField}
              message={error}
            />
          </div>
          <div>
            <label className="mb-1 mt-3 block text-sm font-semibold text-ink-soft" htmlFor="consult-email">
              Work email
            </label>
            <input
              className="block min-h-11 w-full rounded-md border border-line-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-3 focus:outline-blue-100"
              id="consult-email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              aria-invalid={errorField === "consult-email"}
              aria-describedby={
                errorField === "consult-email" ? "consult-email-error" : undefined
              }
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearError();
              }}
              required
            />
            <FieldError
              field="consult-email"
              activeField={errorField}
              message={error}
            />
          </div>
        </div>
      </fieldset>
      <Button
        className="mt-[19px] w-full text-sm"
        disabled={loading}
        type="submit"
      >
        {loading ? (
          <>
            <LoaderCircle className="animate-spin motion-reduce:animate-none" size={17} aria-hidden="true" /> Preparing your request…
          </>
        ) : (
          <>
            Prepare my consultation request <ArrowRight size={17} />
          </>
        )}
      </Button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs! text-ink-soft!">
        <Check className="text-success-strong" size={14} aria-hidden="true" /> No obligation. Your details are not sent until you
        send the email draft.
      </p>
    </form>
  );
}
