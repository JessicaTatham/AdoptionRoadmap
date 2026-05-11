"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Intake, Report } from "@/lib/pathway-finder-prompt";

const STORAGE_KEY = "adoption-roadmap-intake-v1";
const REPORT_KEY = "adoption-roadmap-report-v1";

type Step =
  | "intro"
  | "step1"
  | "step2"
  | "step3"
  | "step4"
  | "email"
  | "loading"
  | "report"
  | "error";

type PartialIntake = Partial<Intake>;

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

const LOADING_PHASES = [
  "Reviewing your eligibility for each path...",
  "Looking at the realistic costs for your situation...",
  "Working out a sensible timeline...",
  "Pulling together your next steps...",
];

const FIT_STYLES: Record<string, string> = {
  "Strong fit": "bg-teal-600 text-cream-50",
  "Possible fit": "bg-terracotta-500 text-cream-50",
  "Worth exploring": "bg-stone-400 text-cream-50",
};

export function PathwayFinder() {
  const [step, setStep] = useState<Step>("intro");
  const [intake, setIntake] = useState<PartialIntake>({});
  const [email, setEmail] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setIntake(JSON.parse(saved));
      const savedReport = localStorage.getItem(REPORT_KEY);
      if (savedReport) {
        setReport(JSON.parse(savedReport));
        setStep("report");
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(intake));
    } catch {}
  }, [intake, hydrated]);

  useEffect(() => {
    if (step !== "loading") return;
    const id = setInterval(
      () => setLoadingPhase((p) => (p + 1) % LOADING_PHASES.length),
      6500,
    );
    return () => clearInterval(id);
  }, [step]);

  function update<K extends keyof Intake>(key: K, value: Intake[K]) {
    setIntake((prev) => ({ ...prev, [key]: value }));
  }

  function toggleArrayItem<T extends string>(
    key: keyof Intake,
    item: T,
    current: T[] | undefined,
  ) {
    const arr = current ?? [];
    const next = arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
    update(key, next as Intake[typeof key]);
  }

  async function submitReport() {
    setStep("loading");
    setLoadingPhase(0);
    setErrorMessage("");
    try {
      const res = await fetch("/api/pathway-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intake,
          email,
          subscribeToNewsletter: true,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        report?: Report;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.report) {
        setErrorMessage(data.error ?? "We couldn't generate your report.");
        setStep("error");
        return;
      }
      setReport(data.report);
      try {
        localStorage.setItem(REPORT_KEY, JSON.stringify(data.report));
      } catch {}
      setStep("report");
    } catch {
      setErrorMessage("Couldn't reach the server. Please try again.");
      setStep("error");
    }
  }

  function resetAndStartOver() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(REPORT_KEY);
    } catch {}
    setIntake({});
    setEmail("");
    setReport(null);
    setErrorMessage("");
    setStep("intro");
  }

  const step1Valid =
    !!intake.state &&
    !!intake.familyStructure &&
    !!intake.existingChildren;
  const step2Valid =
    !!intake.incomeRange &&
    !!intake.savingsAvailable &&
    !!intake.employerBenefits;
  const step3Valid =
    !!intake.openPaths &&
    intake.openPaths.length > 0 &&
    !!intake.openAgeRange &&
    !!intake.openSpecialNeeds &&
    !!intake.openSiblings;
  const step4Valid = !!intake.whyAdopting;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!hydrated) {
    return <section className="px-6 py-20" aria-hidden />;
  }

  if (step === "intro") {
    return (
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-warm-500">
            Pathway Finder
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
            Your personalized adoption roadmap.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-warm-700">
            In about 15 minutes you&rsquo;ll get:
          </p>
          <ul className="mt-5 space-y-3 text-warm-700">
            <li className="flex gap-3"><span className="text-stone-400">·</span>Your top adoption paths, ranked for your situation.</li>
            <li className="flex gap-3"><span className="text-stone-400">·</span>Realistic costs and timelines for each.</li>
            <li className="flex gap-3"><span className="text-stone-400">·</span>Specific next steps you can take this week.</li>
            <li className="flex gap-3"><span className="text-stone-400">·</span>A short read on the hardest part of your specific path.</li>
          </ul>
          <p className="mt-8 text-sm text-warm-500">
            Free. No agency will contact you. We don&rsquo;t sell your information.
          </p>
          <button
            type="button"
            onClick={() => setStep("step1")}
            className="mt-10 inline-flex h-13 items-center rounded-full bg-terracotta-500 px-7 py-3 text-base font-medium text-cream-50 transition hover:bg-terracotta-600"
          >
            Begin
          </button>
          {Object.keys(intake).length > 0 ? (
            <p className="mt-6 text-sm text-warm-500">
              You have some answers saved from before.{" "}
              <button
                type="button"
                onClick={resetAndStartOver}
                className="underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                Start fresh
              </button>
              .
            </p>
          ) : null}
        </div>
      </section>
    );
  }

  if (step === "loading") {
    return (
      <section className="px-6 py-28">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs uppercase tracking-[0.18em] text-warm-500">
            Working
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Building your roadmap.
          </h2>
          <p className="mt-8 font-serif text-xl italic text-warm-700">
            {LOADING_PHASES[loadingPhase]}
          </p>
          <p className="mt-12 text-sm text-warm-500">
            This usually takes 30 to 60 seconds. Don&rsquo;t close this page.
          </p>
        </div>
      </section>
    );
  }

  if (step === "error") {
    return (
      <section className="px-6 py-20">
        <div className="mx-auto max-w-xl">
          <p className="text-xs uppercase tracking-[0.18em] text-terracotta-600">
            Something went wrong
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink">
            {errorMessage}
          </h2>
          <p className="mt-6 text-warm-700">
            Your answers are saved. You can try again in a minute.
          </p>
          <button
            type="button"
            onClick={submitReport}
            className="mt-8 inline-flex h-12 items-center rounded-full bg-terracotta-500 px-6 text-base font-medium text-cream-50 transition hover:bg-terracotta-600"
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (step === "report" && report) {
    return <ReportView report={report} onStartOver={resetAndStartOver} />;
  }

  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl">
        {step !== "email" ? (
          <ProgressIndicator step={step} />
        ) : (
          <p className="text-xs uppercase tracking-[0.18em] text-warm-500">
            Almost there
          </p>
        )}

        {step === "step1" ? (
          <Step1 intake={intake} update={update} />
        ) : null}
        {step === "step2" ? (
          <Step2 intake={intake} update={update} />
        ) : null}
        {step === "step3" ? (
          <Step3
            intake={intake}
            update={update}
            toggleArrayItem={toggleArrayItem}
          />
        ) : null}
        {step === "step4" ? (
          <Step4 intake={intake} update={update} />
        ) : null}
        {step === "email" ? (
          <EmailStep email={email} setEmail={setEmail} />
        ) : null}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          {step === "step1" ? (
            <button
              type="button"
              onClick={() => setStep("intro")}
              className="text-sm text-warm-700 underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              Back
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                const prev: Step =
                  step === "step2"
                    ? "step1"
                    : step === "step3"
                      ? "step2"
                      : step === "step4"
                        ? "step3"
                        : "step4";
                setStep(prev);
              }}
              className="text-sm text-warm-700 underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              Back
            </button>
          )}

          {step === "email" ? (
            <button
              type="button"
              onClick={submitReport}
              disabled={!emailValid}
              className="inline-flex h-12 items-center rounded-full bg-terracotta-500 px-6 text-base font-medium text-cream-50 transition hover:bg-terracotta-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send my report
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                const order: Step[] = ["step1", "step2", "step3", "step4", "email"];
                const i = order.indexOf(step as Step);
                setStep(order[i + 1] ?? "email");
              }}
              disabled={
                (step === "step1" && !step1Valid) ||
                (step === "step2" && !step2Valid) ||
                (step === "step3" && !step3Valid) ||
                (step === "step4" && !step4Valid)
              }
              className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-base font-medium text-cream-50 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Continue
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function ProgressIndicator({ step }: { step: Step }) {
  const stepNumber =
    step === "step1" ? 1 : step === "step2" ? 2 : step === "step3" ? 3 : 4;
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-warm-500">
      <span>Step {stepNumber} of 4</span>
      <div className="flex flex-1 gap-1">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className={`h-0.5 flex-1 ${
              n <= stepNumber ? "bg-ink" : "bg-stone-400/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

type StepProps = {
  intake: PartialIntake;
  update: <K extends keyof Intake>(key: K, value: Intake[K]) => void;
};

function Step1({ intake, update }: StepProps) {
  return (
    <div>
      <h2 className="mt-4 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        Tell us about your household.
      </h2>
      <p className="mt-4 text-warm-700">
        We use this to match you with the rules and options that apply where
        you live.
      </p>

      <div className="mt-10 space-y-10">
        <Field label="What state do you live in?">
          <select
            value={intake.state ?? ""}
            onChange={(e) => update("state", e.target.value)}
            className="h-12 w-full max-w-sm rounded-full border border-stone-400/60 bg-cream-50 px-5 text-ink focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          >
            <option value="">Select a state</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>

        <Field label="What does your household look like?">
          <RadioGroup
            name="familyStructure"
            value={intake.familyStructure}
            onChange={(v) => update("familyStructure", v as Intake["familyStructure"])}
            options={[
              { value: "single", label: "Single" },
              { value: "married", label: "Married" },
              { value: "partnered", label: "Partnered, not married" },
            ]}
          />
        </Field>

        <Field label="Do you have children at home already?">
          <RadioGroup
            name="existingChildren"
            value={intake.existingChildren}
            onChange={(v) => update("existingChildren", v as Intake["existingChildren"])}
            options={[
              { value: "none", label: "No" },
              { value: "one_or_more", label: "Yes" },
            ]}
          />
        </Field>
      </div>
    </div>
  );
}

function Step2({ intake, update }: StepProps) {
  return (
    <div>
      <h2 className="mt-4 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        The financial picture.
      </h2>
      <p className="mt-4 text-warm-700">
        We don&rsquo;t share these answers with anyone. They tell us which
        paths are realistic and how much the tax credit and employer benefits
        can close the gap.
      </p>

      <div className="mt-10 space-y-10">
        <Field label="What&rsquo;s your annual household income?">
          <RadioGroup
            name="incomeRange"
            value={intake.incomeRange}
            onChange={(v) => update("incomeRange", v as Intake["incomeRange"])}
            options={[
              { value: "under_60k", label: "Under $60,000" },
              { value: "60_100k", label: "$60,000 to $100,000" },
              { value: "100_150k", label: "$100,000 to $150,000" },
              { value: "150_250k", label: "$150,000 to $250,000" },
              { value: "over_250k", label: "Over $250,000" },
            ]}
          />
        </Field>

        <Field label="How much savings or available equity can you put toward adoption?">
          <RadioGroup
            name="savingsAvailable"
            value={intake.savingsAvailable}
            onChange={(v) => update("savingsAvailable", v as Intake["savingsAvailable"])}
            options={[
              { value: "under_10k", label: "Under $10,000" },
              { value: "10_25k", label: "$10,000 to $25,000" },
              { value: "25_50k", label: "$25,000 to $50,000" },
              { value: "over_50k", label: "Over $50,000" },
            ]}
          />
        </Field>

        <Field label="Does your employer offer adoption benefits?">
          <RadioGroup
            name="employerBenefits"
            value={intake.employerBenefits}
            onChange={(v) => update("employerBenefits", v as Intake["employerBenefits"])}
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
              { value: "unknown", label: "I don't know" },
            ]}
          />
        </Field>
      </div>
    </div>
  );
}

function Step3({
  intake,
  update,
  toggleArrayItem,
}: StepProps & {
  toggleArrayItem: <T extends string>(
    key: keyof Intake,
    item: T,
    current: T[] | undefined,
  ) => void;
}) {
  const openPaths = (intake.openPaths ?? []) as Intake["openPaths"];

  return (
    <div>
      <h2 className="mt-4 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        Openness.
      </h2>
      <p className="mt-4 text-warm-700">
        Be honest about what works for your family. Stretching too far on this
        section is the most common reason placements break down.
      </p>

      <div className="mt-10 space-y-10">
        <Field label="Which paths are you currently considering?">
          <p className="mb-4 text-sm text-warm-500">
            Pick all that apply. We&rsquo;ll still rank all three, but this
            tells us where you&rsquo;re starting.
          </p>
          <div className="space-y-3">
            {[
              { value: "foster", label: "Foster-to-Adopt" },
              { value: "domestic_infant", label: "Domestic Infant" },
              { value: "international", label: "International" },
            ].map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-stone-400/40 bg-cream-50 p-4 transition hover:border-teal-600/40"
              >
                <input
                  type="checkbox"
                  checked={openPaths.includes(option.value as typeof openPaths[number])}
                  onChange={() =>
                    toggleArrayItem("openPaths", option.value, openPaths)
                  }
                  className="h-4 w-4 accent-teal-600"
                />
                <span className="text-ink">{option.label}</span>
              </label>
            ))}
          </div>
        </Field>

        <Field label="What age range are you open to adopting?">
          <RadioGroup
            name="openAgeRange"
            value={intake.openAgeRange}
            onChange={(v) => update("openAgeRange", v as Intake["openAgeRange"])}
            options={[
              { value: "infant_only", label: "Newborn or infant only" },
              { value: "under_5", label: "Under 5" },
              { value: "5_to_12", label: "5 to 12" },
              { value: "any_age", label: "Any age" },
            ]}
          />
        </Field>

        <Field label="Are you open to a child with special needs?">
          <RadioGroup
            name="openSpecialNeeds"
            value={intake.openSpecialNeeds}
            onChange={(v) => update("openSpecialNeeds", v as Intake["openSpecialNeeds"])}
            options={[
              { value: "no", label: "No" },
              { value: "mild", label: "Mild only" },
              { value: "significant", label: "Yes, including significant needs" },
              { value: "open_to_discuss", label: "Open to discuss specifics" },
            ]}
          />
        </Field>

        <Field label="Could you adopt a sibling group?">
          <RadioGroup
            name="openSiblings"
            value={intake.openSiblings}
            onChange={(v) => update("openSiblings", v as Intake["openSiblings"])}
            options={[
              { value: "one_only", label: "Just one child" },
              { value: "small_group", label: "Two or three siblings" },
              { value: "no_limit", label: "No specific limit" },
            ]}
          />
        </Field>
      </div>
    </div>
  );
}

function Step4({ intake, update }: StepProps) {
  return (
    <div>
      <h2 className="mt-4 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        What&rsquo;s driving this?
      </h2>
      <p className="mt-4 text-warm-700">
        The reason matters. It shapes which path and which support resources
        make sense.
      </p>

      <div className="mt-10 space-y-10">
        <Field label="What best describes your situation?">
          <RadioGroup
            name="whyAdopting"
            value={intake.whyAdopting}
            onChange={(v) => update("whyAdopting", v as Intake["whyAdopting"])}
            options={[
              {
                value: "after_infertility",
                label: "We've been through fertility treatment and are turning to adoption.",
              },
              {
                value: "by_choice",
                label: "Adoption is our first or only choice for building a family.",
              },
              {
                value: "single_parent",
                label: "I'm single and ready to be a parent.",
              },
              {
                value: "lgbtq_family",
                label: "We're an LGBTQ+ family considering our path.",
              },
              {
                value: "second_child",
                label: "We have a child or children, and want to grow our family through adoption.",
              },
              {
                value: "exploring",
                label: "We're still in research mode and haven't decided yet.",
              },
            ]}
          />
        </Field>

        <Field
          label="Anything else we should know? (optional)"
          hint="If your sexual orientation, religion, or another factor affects the agencies that will work with you, mention it here. Otherwise leave blank."
        >
          <input
            type="text"
            value={intake.sexualOrientation ?? ""}
            onChange={(e) => update("sexualOrientation", e.target.value)}
            placeholder="Optional"
            className="h-12 w-full rounded-full border border-stone-400/60 bg-cream-50 px-5 text-ink placeholder:text-warm-500 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </Field>
      </div>
    </div>
  );
}

function EmailStep({
  email,
  setEmail,
}: {
  email: string;
  setEmail: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="mt-4 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        Where should we send your report?
      </h2>
      <p className="mt-4 text-warm-700">
        Your report will show on the next screen. We&rsquo;ll also email you a
        copy so you can come back to it.
      </p>

      <div className="mt-10">
        <Field label="Email address">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="h-12 w-full max-w-md rounded-full border border-stone-400/60 bg-cream-50 px-5 text-ink placeholder:text-warm-500 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </Field>

        <p className="mt-6 max-w-md text-sm text-warm-500">
          You&rsquo;ll be added to a low-volume newsletter (one email when
          something is worth your time, never more). No agency will contact
          you. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="font-serif text-lg text-ink">{label}</p>
      {hint ? <p className="mt-2 text-sm text-warm-500">{hint}</p> : null}
      <div className="mt-4">{children}</div>
    </div>
  );
}

function RadioGroup({
  name,
  value,
  onChange,
  options,
}: {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div className="space-y-3">
      {options.map((option) => (
        <label
          key={option.value}
          className={`flex cursor-pointer items-center gap-3 rounded-lg border bg-cream-50 p-4 transition ${
            value === option.value
              ? "border-teal-600 bg-white"
              : "border-stone-400/40 hover:border-teal-600/40"
          }`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="h-4 w-4 accent-teal-600"
          />
          <span className="text-ink">{option.label}</span>
        </label>
      ))}
    </div>
  );
}

function ReportView({
  report,
  onStartOver,
}: {
  report: Report;
  onStartOver: () => void;
}) {
  const sorted = [...report.pathAnalyses].sort((a, b) => a.rank - b.rank);

  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-warm-500">
            Your report
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Three paths, ranked for your situation.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-warm-700">
            We&rsquo;ve looked at where you live, your family situation, the
            financial picture, and your openness preferences. Here&rsquo;s how
            we&rsquo;d rank the three paths for you, and what to do this week.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-12">
          {sorted.map((pa, i) => (
            <PathCard key={pa.name} analysis={pa} rankIndex={i} />
          ))}
        </div>

        <section className="mt-20 rounded-lg border border-stone-400/40 bg-cream-100 p-8">
          <h2 className="font-serif text-2xl tracking-tight text-ink">
            Your top 3 next steps this week
          </h2>
          <ol className="mt-6 space-y-4 text-warm-700">
            {report.nextStepsThisWeek.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-serif text-stone-400">{i + 1}.</span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <p className="text-xs uppercase tracking-[0.18em] text-terracotta-600">
            Real talk
          </p>
          <p className="mt-4 text-lg leading-relaxed text-warm-700">
            {report.realTalk}
          </p>
        </section>

        <section className="mt-16 border-t border-warm-300/40 pt-12">
          <h2 className="font-serif text-2xl tracking-tight text-ink">
            What&rsquo;s next
          </h2>
          <p className="mt-3 text-warm-700">
            You&rsquo;ll also get a copy of this report in your inbox. Take
            your time with it. The decisions don&rsquo;t need to happen this
            week.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/guides"
              className="inline-flex h-12 items-center rounded-full border border-ink px-6 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
            >
              Read the guides
            </Link>
            <button
              type="button"
              onClick={onStartOver}
              className="text-sm text-warm-700 underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              Retake the finder
            </button>
          </div>
        </section>
      </div>
    </article>
  );
}

function PathCard({
  analysis,
  rankIndex,
}: {
  analysis: Report["pathAnalyses"][number];
  rankIndex: number;
}) {
  const rankLabel =
    rankIndex === 0 ? "Best fit for you" : rankIndex === 1 ? "Second" : "Third";

  return (
    <article className="border-t-2 border-ink pt-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs uppercase tracking-[0.18em] text-warm-500">
          {rankLabel}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            FIT_STYLES[analysis.fitLabel] ?? "bg-stone-400 text-cream-50"
          }`}
        >
          {analysis.fitLabel}
        </span>
      </div>
      <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        {analysis.name}
      </h2>

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-stone-400/40">
        <div className="bg-cream-50 px-5 py-4">
          <dt className="text-xs uppercase tracking-[0.14em] text-warm-500">
            Cost
          </dt>
          <dd className="mt-1 font-serif text-xl text-ink">
            {analysis.realisticCostRange}
          </dd>
        </div>
        <div className="bg-cream-50 px-5 py-4">
          <dt className="text-xs uppercase tracking-[0.14em] text-warm-500">
            Timeline
          </dt>
          <dd className="mt-1 font-serif text-xl text-ink">
            {analysis.realisticTimeline}
          </dd>
        </div>
      </dl>

      <p className="mt-6 text-lg leading-relaxed text-warm-700">
        {analysis.summary}
      </p>

      {analysis.keyConsiderations.length > 0 ? (
        <div className="mt-8">
          <h3 className="font-serif text-lg text-ink">Key considerations</h3>
          <ul className="mt-3 space-y-2 text-warm-700">
            {analysis.keyConsiderations.map((c, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-stone-400">·</span>
                <span className="leading-relaxed">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8">
        <h3 className="font-serif text-lg text-ink">
          Your top 3 next steps for this path
        </h3>
        <ol className="mt-3 space-y-3 text-warm-700">
          {analysis.topThreeNextSteps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-serif text-stone-400">{i + 1}.</span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
