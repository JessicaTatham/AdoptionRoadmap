"use client";

import { useState } from "react";
import type { GrantIntake } from "@/lib/grant-finder-prompt";

type Step = 1 | 2 | 3 | 4 | 5;

type GrantMeta = {
  id: string;
  name: string;
  award: string;
  deadlines: string;
  applyUrl: string;
  faithRequired: boolean;
  lgbtqEligible: boolean;
  notes: string;
  documents: string[];
};

type GrantResult = {
  grantId: string;
  personalStatement: string;
  coverLetterOpener: string;
};

type ApiResponse = {
  ok: boolean;
  grants: GrantMeta[];
  results: GrantResult[];
};

const TOTAL_STEPS = 4;

function ProgressBar({ step }: { step: Step }) {
  return (
    <div className="mb-8 flex gap-1">
      {[1, 2, 3, 4].map((s) => (
        <div
          key={s}
          className={`h-1 flex-1 rounded-full transition-colors ${
            s <= step ? "bg-ink" : "bg-stone-300"
          }`}
        />
      ))}
    </div>
  );
}

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-lg border px-4 py-3.5 text-left text-sm transition ${
        selected
          ? "border-ink bg-ink text-cream-50"
          : "border-stone-400/60 text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function GrantFinder() {
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [activeGrant, setActiveGrant] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const [intake, setIntake] = useState<Partial<GrantIntake>>({});
  const [email, setEmail] = useState("");

  function set<K extends keyof GrantIntake>(key: K, value: GrantIntake[K]) {
    setIntake((prev) => ({ ...prev, [key]: value }));
  }

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/grant-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intake, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setResponse(data);
      if (data.grants?.length > 0) setActiveGrant(data.grants[0].id);
      setStep(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  if (step === 5 && response) {
    const noGrants = response.grants.length === 0;

    return (
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <h1 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
          {noGrants ? "No grants matched your profile." : `${response.grants.length} grant${response.grants.length === 1 ? "" : "s"} matched your profile.`}
        </h1>

        {noGrants ? (
          <div className="mt-8 space-y-4 text-warm-700">
            <p>Based on your answers, none of the grants we track match your current situation.</p>
            <p>The most common reasons: you need an approved home study before most grants will consider you, and foster adoption is excluded from several programs. If your home study is in progress, check back once it&rsquo;s approved.</p>
          </div>
        ) : (
          <div className="mt-10">
            {/* Grant tabs */}
            <div className="flex flex-wrap gap-2">
              {response.grants.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setActiveGrant(g.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    activeGrant === g.id
                      ? "bg-ink text-cream-50"
                      : "border border-stone-400/60 text-warm-700 hover:border-ink hover:text-ink"
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>

            {response.grants.map((grant) => {
              const result = response.results.find((r) => r.grantId === grant.id);
              if (activeGrant !== grant.id) return null;

              return (
                <div key={grant.id} className="mt-8 space-y-8">
                  {/* Grant overview */}
                  <div className="rounded-lg border border-stone-400/40 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-2xl text-ink">{grant.name}</h2>
                        <p className="mt-1 text-sm text-warm-500">{grant.award}</p>
                      </div>
                      <a
                        href={grant.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-full bg-terracotta-500 px-5 py-2.5 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
                      >
                        Apply →
                      </a>
                    </div>
                    <div className="mt-4 border-t border-stone-400/40 pt-4 text-sm text-warm-600">
                      <p><strong className="text-ink">Deadlines:</strong> {grant.deadlines}</p>
                      <p className="mt-2"><strong className="text-ink">Note:</strong> {grant.notes}</p>
                    </div>
                  </div>

                  {/* Documents needed */}
                  <div>
                    <h3 className="font-medium text-ink">Documents you&rsquo;ll need</h3>
                    <ul className="mt-3 space-y-2">
                      {grant.documents.map((doc) => (
                        <li key={doc} className="flex gap-3 text-sm text-warm-700">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {result && (
                    <>
                      {/* Cover letter opener */}
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-ink">Cover letter opener</h3>
                          <button
                            onClick={() => copy(result.coverLetterOpener, `${grant.id}-cover`)}
                            className="text-xs text-teal-600 hover:text-teal-700"
                          >
                            {copied === `${grant.id}-cover` ? "Copied" : "Copy"}
                          </button>
                        </div>
                        <div className="mt-3 rounded-lg border border-stone-400/40 bg-cream-50 p-4 text-sm leading-relaxed text-warm-700">
                          {result.coverLetterOpener}
                        </div>
                      </div>

                      {/* Personal statement */}
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-ink">Personal statement draft</h3>
                          <button
                            onClick={() => copy(result.personalStatement, `${grant.id}-ps`)}
                            className="text-xs text-teal-600 hover:text-teal-700"
                          >
                            {copied === `${grant.id}-ps` ? "Copied" : "Copy"}
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-warm-500">
                          Generated from your answers. Edit before submitting — make it yours.
                        </p>
                        <div className="mt-3 rounded-lg border border-stone-400/40 bg-cream-50 p-4 text-sm leading-relaxed text-warm-700 whitespace-pre-wrap">
                          {result.personalStatement}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-16 sm:py-20">
      <ProgressBar step={step} />

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-ink">Your first name</label>
            <input
              type="text"
              value={intake.name ?? ""}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Jess"
              className="mt-2 w-full rounded-lg border border-stone-400/60 px-4 py-3 text-sm text-ink placeholder:text-warm-400 focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Family structure</p>
            <div className="mt-2 space-y-2">
              {([
                ["single", "Single person adopting"],
                ["married", "Married couple"],
                ["unmarried_couple", "Unmarried couple"],
              ] as const).map(([val, label]) => (
                <OptionButton
                  key={val}
                  selected={intake.familyStructure === val}
                  onClick={() => set("familyStructure", val)}
                >
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Are you an LGBTQ+ family?</p>
            <div className="mt-2 space-y-2">
              {([["yes", "Yes"], ["no", "No"]] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.lgbtq === val} onClick={() => set("lgbtq", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Faith background</p>
            <p className="mt-1 text-xs text-warm-500">Some grants require this. Your answer affects which ones you qualify for.</p>
            <div className="mt-2 space-y-2">
              {([
                ["practicing_christian", "Practicing Christian"],
                ["other_faith", "Other faith background"],
                ["none", "No religious affiliation"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.faith === val} onClick={() => set("faith", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <button
            disabled={!intake.name || !intake.familyStructure || !intake.lgbtq || !intake.faith}
            onClick={() => setStep(2)}
            className="w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-warm-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-ink">What type of adoption are you pursuing?</p>
            <div className="mt-2 space-y-2">
              {([
                ["domestic_infant", "Domestic infant"],
                ["foster", "Foster-to-adopt"],
                ["international", "International"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.adoptionType === val} onClick={() => set("adoptionType", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Home study status</p>
            <div className="mt-2 space-y-2">
              {([
                ["approved", "Approved"],
                ["in_progress", "In progress"],
                ["not_started", "Not started yet"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.homeStudyStatus === val} onClick={() => set("homeStudyStatus", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Have you been matched with a child yet?</p>
            <div className="mt-2 space-y-2">
              {([
                ["matched", "Yes, I have a match or referral"],
                ["not_matched", "Not yet"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.matchStatus === val} onClick={() => set("matchStatus", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Are you pursuing a child with special needs?</p>
            <div className="mt-2 space-y-2">
              {([
                ["yes", "Yes"],
                ["not_sure", "Open to it"],
                ["no", "No"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.specialNeeds === val} onClick={() => set("specialNeeds", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 rounded-full border border-stone-400/60 px-6 py-3 text-sm text-warm-700 hover:border-ink hover:text-ink">
              Back
            </button>
            <button
              disabled={!intake.adoptionType || !intake.homeStudyStatus || !intake.matchStatus || !intake.specialNeeds}
              onClick={() => setStep(3)}
              className="flex-1 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-warm-700 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-ink">Approximate household income</p>
            <p className="mt-1 text-xs text-warm-500">Used to assess financial need for grant applications.</p>
            <div className="mt-2 space-y-2">
              {([
                ["under_50k", "Under $50,000"],
                ["50_75k", "$50,000 – $75,000"],
                ["75_100k", "$75,000 – $100,000"],
                ["100_150k", "$100,000 – $150,000"],
                ["150_250k", "$150,000 – $250,000"],
                ["over_250k", "Over $250,000"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.income === val} onClick={() => set("income", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">Children currently in your home</p>
            <div className="mt-2 space-y-2">
              {([
                ["none", "None"],
                ["one_or_more", "One or more"],
              ] as const).map(([val, label]) => (
                <OptionButton key={val} selected={intake.existingChildren === val} onClick={() => set("existingChildren", val)}>
                  {label}
                </OptionButton>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="flex-1 rounded-full border border-stone-400/60 px-6 py-3 text-sm text-warm-700 hover:border-ink hover:text-ink">
              Back
            </button>
            <button
              disabled={!intake.income || !intake.existingChildren}
              onClick={() => setStep(4)}
              className="flex-1 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-warm-700 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-ink">
              Why are you adopting?
            </label>
            <p className="mt-1 text-xs text-warm-500">
              2–4 sentences in your own words. This becomes the basis for your personal statements. Don&rsquo;t overthink it — just be honest.
            </p>
            <textarea
              value={intake.whyAdopting ?? ""}
              onChange={(e) => set("whyAdopting", e.target.value)}
              rows={5}
              placeholder="I've wanted to be a parent for as long as I can remember. I looked into every option and kept coming back to adoption..."
              className="mt-2 w-full rounded-lg border border-stone-400/60 px-4 py-3 text-sm text-ink placeholder:text-warm-400 focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">
              Your email
            </label>
            <p className="mt-1 text-xs text-warm-500">
              We&rsquo;ll send you your grant results so you can access them later. No spam.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg border border-stone-400/60 px-4 py-3 text-sm text-ink placeholder:text-warm-400 focus:border-ink focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button onClick={() => setStep(3)} className="flex-1 rounded-full border border-stone-400/60 px-6 py-3 text-sm text-warm-700 hover:border-ink hover:text-ink">
              Back
            </button>
            <button
              disabled={!intake.whyAdopting || intake.whyAdopting.length < 10 || !email.includes("@") || loading}
              onClick={submit}
              className="flex-1 rounded-full bg-terracotta-500 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600 disabled:opacity-40"
            >
              {loading ? "Generating..." : "Get my grants"}
            </button>
          </div>

          {loading && (
            <p className="text-center text-xs text-warm-500">
              Finding your qualifying grants and writing your templates. Usually takes about 20 seconds.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
