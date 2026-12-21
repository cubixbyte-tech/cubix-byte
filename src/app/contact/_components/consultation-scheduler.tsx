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

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !date ||
      (today && date < today) ||
      !time ||
      !isWeekday ||
      !goal.trim() ||
      !launch ||
      !budget ||
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setError(
        "Choose a weekday and time, complete each project question, and add a valid work email.",
      );
      return;
    }

    setError("");
    setLoading(true);
    window.location.href = mailto;
    window.setTimeout(() => {
      setLoading(false);
      setReady(true);
    }, 350);
  };

  if (ready) {
    return (
      <section className="consultation-confirmation" aria-live="polite">
        <span className="confirmation-icon">
          <CalendarCheck2 size={24} />
        </span>
        <p className="eyebrow">YOUR REQUEST IS READY</p>
        <h2>One last step to get it on our calendar.</h2>
        <p>
          Your email app should open with your consultation request. Send that
          email and we’ll confirm your preferred time with a calendar invite.
        </p>
        <div className="confirmation-appointment">
          <span>
            <Clock3 size={17} />
          </span>
          <div>
            <b>
              {date} at {time}
            </b>
            <small>{timezone} · 30-minute consultation · preferred time</small>
          </div>
        </div>
        <p className="confirmation-note">
          <ShieldCheck size={15} /> No calendar invite has been sent yet; your
          slot is confirmed when our team replies.
        </p>
        <a className="button button-primary" href={mailto}>
          <Mail size={17} /> Open request email
        </a>
        <button
          className="text-button"
          type="button"
          onClick={() => setReady(false)}
        >
          Edit my request
        </button>
      </section>
    );
  }

  return (
    <form className="consultation-form" onSubmit={submit} noValidate>
      <div className="consultation-form-heading">
        <span className="consultation-form-icon">
          <CalendarCheck2 size={19} />
        </span>
        <div>
          <p className="eyebrow">REQUEST YOUR SESSION</p>
          <h2>Choose a time that suits you.</h2>
        </div>
      </div>
      <p className="consultation-form-lede">
        Pick a preferred weekday and time. We’ll confirm availability by email
        before adding anything to your calendar.
      </p>
      <fieldset className="scheduler-fieldset">
        <legend>
          <span>01</span> Preferred date &amp; time
        </legend>
        <div className="schedule-fields">
          <label className="field-label" htmlFor="consult-date">
            Preferred weekday
          </label>
          <input
            className="form-input"
            id="consult-date"
            type="date"
            min={today}
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setError("");
            }}
            required
          />
          <label className="field-label" htmlFor="consult-time">
            Preferred time
          </label>
          <select
            className="form-input"
            id="consult-time"
            value={time}
            onChange={(event) => {
              setTime(event.target.value);
              setError("");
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
        </div>
        <p
          className={`timezone-note${date && !isWeekday ? " timezone-error" : ""}`}
        >
          <Globe2 size={14} />
          {date && !isWeekday
            ? "Please choose a weekday; calls are scheduled Monday to Friday."
            : `Times shown in ${timezone}. Your selection is a request, not a confirmed booking.`}
        </p>
      </fieldset>
      <fieldset className="scheduler-fieldset">
        <legend>
          <span>02</span> Quick project brief
        </legend>
        <label className="field-label" htmlFor="consult-goal">
          What are you looking to achieve?
        </label>
        <textarea
          className="form-input form-textarea"
          id="consult-goal"
          rows={3}
          value={goal}
          onChange={(event) => {
            setGoal(event.target.value);
            setError("");
          }}
          placeholder="A product idea, a bottleneck, a workflow to improve…"
          required
        />
        <label className="field-label" htmlFor="consult-launch">
          Ideal target launch window
        </label>
        <select
          className="form-input"
          id="consult-launch"
          value={launch}
          onChange={(event) => {
            setLaunch(event.target.value);
            setError("");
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
        <label className="field-label" htmlFor="consult-budget">
          Estimated budget range
        </label>
        <select
          className="form-input"
          id="consult-budget"
          value={budget}
          onChange={(event) => {
            setBudget(event.target.value);
            setError("");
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
        <div className="identity-fields">
          <div>
            <label className="field-label" htmlFor="consult-name">
              Name
            </label>
            <input
              className="form-input"
              id="consult-name"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="consult-email">
              Work email
            </label>
            <input
              className="form-input"
              id="consult-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              required
            />
          </div>
        </div>
      </fieldset>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button
        className="button button-primary consultation-submit"
        disabled={loading}
        type="submit"
      >
        {loading ? (
          <>
            <LoaderCircle className="spin" size={17} /> Preparing your request…
          </>
        ) : (
          <>
            Prepare my consultation request <ArrowRight size={17} />
          </>
        )}
      </button>
      <p className="consultation-privacy">
        <Check size={14} /> No obligation. Your details are not sent until you
        send the email draft.
      </p>
    </form>
  );
}
