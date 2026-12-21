"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, Mail } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { buttonClassNames } from "@/components/ui/button-classes";

const needs = [
  "A new product or MVP",
  "AI or workflow automation",
  "A website or mobile app",
  "Improving an existing product",
  "Not sure yet",
];
const timelines = [
  "As soon as possible",
  "Within 1–3 months",
  "In 3–6 months",
  "Just exploring",
];
const budgets = [
  "Under $10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000+",
  "Still deciding",
];
type Answers = {
  need: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  details: string;
};

export function Estimator({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    need: "",
    timeline: "",
    budget: "",
    name: "",
    email: "",
    details: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [prepared, setPrepared] = useState(false);

  const mailto = useMemo(() => {
    const body = [
      `Name: ${answers.name}`,
      `Email: ${answers.email}`,
      `What I need: ${answers.need}`,
      `Timeline: ${answers.timeline}`,
      `Budget range: ${answers.budget}`,
      `A little more context: ${answers.details || "Not provided"}`,
    ].join("\n");
    return `mailto:hello@cubixbyte.com?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
  }, [answers]);

  const update = (key: keyof Answers, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const next = () => {
    const value =
      step === 0
        ? answers.need
        : step === 1
          ? answers.timeline
          : answers.budget;
    if (!value) {
      setError("Choose an option to continue.");
      return;
    }
    setError("");
    setStep((current) => current + 1);
  };

  const prepareEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !answers.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)
    ) {
      setError("Add your name and a valid email address to continue.");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    setLoading(false);
    setPrepared(true);
  };

  return (
    <div className={`min-h-0 rounded-[15px] border border-[#e4e9f0] bg-white px-[18px] py-[22px] shadow-[0_18px_46px_rgba(22,38,67,0.07)] min-[761px]:min-h-[485px] min-[761px]:px-[29px] min-[761px]:pt-[27px] min-[761px]:pb-[21px] ${compact ? "min-h-0" : ""}`}>
      {prepared ? (
        <div className="flex min-h-[420px] flex-col items-start justify-center" role="status">
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-[14px] bg-[#e8f7f0] text-[#10b981]">
            <Check size={24} aria-hidden="true" />
          </div>
          <Eyebrow>Your plan is ready</Eyebrow>
          <h3 className="mb-0 max-w-[380px] text-[26px] leading-tight font-bold tracking-tight text-[#0b0f19]">One last step: send us your note.</h3>
          <p className="mt-[13px] mb-[21px] max-w-[420px] text-xs leading-relaxed text-[#334155]">
            We haven&apos;t received anything yet. Open your email app to review
            and send your project details to our team.
          </p>
          <a className={buttonClassNames("primary")} href={mailto}>
            <Mail size={17} aria-hidden="true" /> Open email to send
          </a>
          <button
            className="mt-[9px] min-h-11 border-0 bg-transparent p-0 text-[11px] font-bold text-[#2563eb]"
            type="button"
            onClick={() => {
              setPrepared(false);
              setStep(3);
            }}
          >
            Edit my answers
          </button>
        </div>
      ) : (
        <>
          <div>
            <div className="flex justify-between text-[9px] font-bold tracking-[0.11em] text-[#6d7b91]">
              <span>PROJECT SNAPSHOT</span>
              <span>STEP {step + 1} OF 4</span>
            </div>
            <div className="mt-[11px] mb-[25px] h-1 overflow-hidden rounded-md bg-[#edf0f5]" aria-hidden="true">
              <span className="block h-full rounded-md bg-gradient-to-r from-[#1455e8] to-[#35a9ed] transition-[width] duration-300" style={{ width: `${(step + 1) * 25}%` }} />
            </div>
          </div>
          <form onSubmit={prepareEmail} noValidate>
            {step === 0 && (
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-[7px] text-[17px] leading-snug font-bold tracking-tight text-[#1c293f] min-[761px]:text-[19px]">What are you looking to build?</legend>
                <p className="mb-[17px] text-[11px] text-[#738096]">
                  Pick the closest fit. We&apos;ll work out the details
                  together.
                </p>
                <div className="grid gap-[7px]">
                  {needs.map((item) => (
                    <label
                      className={`flex min-h-11 cursor-pointer items-center rounded-lg border px-[14px] text-[11px] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-500 ${answers.need === item ? "border-[#3d70e8] bg-[#f5f8ff] text-[#244eae]" : "border-[#e5e9f0] text-[#46556d] hover:border-[#a7bced] hover:bg-[#fbfcff]"}`}
                      key={item}
                    >
                      <input className="sr-only" type="radio" name="need" value={item} checked={answers.need === item} onChange={(event) => update("need", event.target.value)} />
                      <span>{item}</span>
                      <i className={`ml-auto h-4 w-4 rounded-full bg-white ${answers.need === item ? "border-[5px] border-[#2563eb]" : "border border-[#cbd3df]"}`} />
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {step === 1 && (
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-[7px] text-[17px] leading-snug font-bold tracking-tight text-[#1c293f] min-[761px]:text-[19px]">When would you like to get started?</legend>
                <p className="mb-[17px] text-[11px] text-[#738096]">A rough estimate is all we need for now.</p>
                <div className="grid gap-[7px]">
                  {timelines.map((item) => (
                    <label
                      className={`flex min-h-11 cursor-pointer items-center rounded-lg border px-[14px] text-[11px] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-500 ${answers.timeline === item ? "border-[#3d70e8] bg-[#f5f8ff] text-[#244eae]" : "border-[#e5e9f0] text-[#46556d] hover:border-[#a7bced] hover:bg-[#fbfcff]"}`}
                      key={item}
                    >
                      <input
                        className="sr-only"
                        type="radio"
                        name="timeline"
                        value={item}
                        checked={answers.timeline === item}
                        onChange={(event) =>
                          update("timeline", event.target.value)
                        }
                      />
                      <span>{item}</span>
                      <i className={`ml-auto h-4 w-4 rounded-full bg-white ${answers.timeline === item ? "border-[5px] border-[#2563eb]" : "border border-[#cbd3df]"}`} />
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {step === 2 && (
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-[7px] text-[17px] leading-snug font-bold tracking-tight text-[#1c293f] min-[761px]:text-[19px]">Do you have a budget range in mind?</legend>
                <p className="mb-[17px] text-[11px] text-[#738096]">This helps us suggest the right-sized first step.</p>
                <div className="grid gap-[7px]">
                  {budgets.map((item) => (
                    <label
                      className={`flex min-h-11 cursor-pointer items-center rounded-lg border px-[14px] text-[11px] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-500 ${answers.budget === item ? "border-[#3d70e8] bg-[#f5f8ff] text-[#244eae]" : "border-[#e5e9f0] text-[#46556d] hover:border-[#a7bced] hover:bg-[#fbfcff]"}`}
                      key={item}
                    >
                      <input
                        className="sr-only"
                        type="radio"
                        name="budget"
                        value={item}
                        checked={answers.budget === item}
                        onChange={(event) =>
                          update("budget", event.target.value)
                        }
                      />
                      <span>{item}</span>
                      <i className={`ml-auto h-4 w-4 rounded-full bg-white ${answers.budget === item ? "border-[5px] border-[#2563eb]" : "border border-[#cbd3df]"}`} />
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {step === 3 && (
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-[7px] text-[17px] leading-snug font-bold tracking-tight text-[#1c293f] min-[761px]:text-[19px]">Where should we send your next step?</legend>
                <p className="mb-[17px] text-[11px] text-[#738096]">We&apos;ll follow up within four business hours.</p>
                <label className="mt-3 mb-[5px] block text-[10px] font-bold text-[#44536a]" htmlFor="lead-name">
                  Your name
                </label>
                <input
                  className="min-h-11 w-full rounded-[7px] border border-[#dce2eb] bg-white px-[11px] py-[9px] text-xs text-[#18243a] focus:border-[#3970e6] focus:outline-3 focus:outline-blue-500/15"
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  value={answers.name}
                  onChange={(event) => update("name", event.target.value)}
                  required
                />
                <label className="mt-3 mb-[5px] block text-[10px] font-bold text-[#44536a]" htmlFor="lead-email">
                  Work email
                </label>
                <input
                  className="min-h-11 w-full rounded-[7px] border border-[#dce2eb] bg-white px-[11px] py-[9px] text-xs text-[#18243a] focus:border-[#3970e6] focus:outline-3 focus:outline-blue-500/15"
                  id="lead-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={answers.email}
                  onChange={(event) => update("email", event.target.value)}
                  required
                />
                <label className="mt-3 mb-[5px] block text-[10px] font-bold text-[#44536a]" htmlFor="lead-details">
                  Anything else we should know? <span>(optional)</span>
                </label>
                <textarea
                  className="min-h-[68px] w-full resize-y rounded-[7px] border border-[#dce2eb] bg-white px-[11px] py-[9px] text-xs text-[#18243a] focus:border-[#3970e6] focus:outline-3 focus:outline-blue-500/15"
                  id="lead-details"
                  name="details"
                  rows={3}
                  value={answers.details}
                  onChange={(event) => update("details", event.target.value)}
                />
              </fieldset>
            )}
            {error && (
              <p className="mt-3 mb-0 text-[11px] text-[#b42318]" role="alert">
                {error}
              </p>
            )}
            <div className="mt-[19px] flex justify-between gap-2.5">
              {step > 0 && (
                <Button
                  variant="quiet"
                  type="button"
                  className="!min-h-11 text-[11px]"
                  onClick={() => {
                    setStep((current) => current - 1);
                    setError("");
                  }}
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </Button>
              )}
              {step < 3 ? (
                <Button
                  type="button"
                  className="!min-h-11 text-[11px]"
                  onClick={next}
                >
                  Continue <ArrowRight size={16} aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={loading}
                  className="!min-h-11 text-[11px]"
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        className="animate-spin motion-reduce:animate-none"
                        size={17}
                        aria-hidden="true"
                      />{" "}
                      Preparing email…
                    </>
                  ) : (
                    <>
                      Prepare my email{" "}
                      <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
          <p className="mt-4 mb-0 text-center text-[9px] text-[#8792a3]">
            No pressure. No commitment. Your email app sends the enquiry.
          </p>
        </>
      )}
    </div>
  );
}
