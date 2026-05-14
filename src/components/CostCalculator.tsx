"use client";

import { useState } from "react";
import Link from "next/link";
import {
  calculate, fmt,
  type PathId, type TaxBracket, type EmployerBenefit, type CalcInputs,
} from "@/lib/cost-calculator";

// ─── Step types ────────────────────────────────────────────────────────────────

type Step = "path" | "questions" | "financial" | "results";

const PATH_GROUPS = [
  {
    group: "Foster-to-adopt",
    options: [
      { id: "foster-state" as PathId, label: "Through the state agency", sub: "Direct with DCFS/DHS/DFPS or equivalent" },
      { id: "foster-private" as PathId, label: "Through a private agency", sub: "Agency contracted with the state" },
    ],
  },
  {
    group: "Domestic infant",
    options: [
      { id: "domestic-agency" as PathId, label: "Through a licensed agency", sub: "Agency manages matching and support" },
      { id: "domestic-attorney" as PathId, label: "Attorney-led / independent", sub: "You find the match; attorney handles legal work" },
    ],
  },
  {
    group: "International",
    options: [
      { id: "international-india" as PathId, label: "India", sub: "CARA process, single trip, 18–36 months" },
      { id: "international-colombia" as PathId, label: "Colombia", sub: "22–42 days in-country, LGBTQ+ eligible" },
      { id: "international-bulgaria" as PathId, label: "Bulgaria", sub: "Two trips required, strong special needs program" },
      { id: "international-south-africa" as PathId, label: "South Africa", sub: "LGBTQ+ and single parents eligible" },
    ],
  },
];

// ─── Small UI pieces ───────────────────────────────────────────────────────────

function Radio<T extends string>({
  value, selected, onSelect, label, sub,
}: { value: T; selected: T | undefined; onSelect: (v: T) => void; label: string; sub?: string }) {
  return (
    <button
      onClick={() => onSelect(value)}
      className={`w-full rounded-lg border px-4 py-3.5 text-left transition ${
        selected === value
          ? "border-ink bg-ink text-cream-50"
          : "border-stone-400/60 hover:border-ink"
      }`}
    >
      <p className={`text-sm font-medium ${selected === value ? "text-cream-50" : "text-ink"}`}>{label}</p>
      {sub && <p className={`mt-0.5 text-xs ${selected === value ? "text-cream-200" : "text-warm-500"}`}>{sub}</p>}
    </button>
  );
}

function NavButtons({ onBack, onNext, nextDisabled, nextLabel = "Next" }: {
  onBack?: () => void; onNext: () => void; nextDisabled?: boolean; nextLabel?: string;
}) {
  return (
    <div className="flex gap-3 pt-4">
      {onBack && (
        <button onClick={onBack} className="flex-1 rounded-full border border-stone-400/60 py-3 text-sm text-warm-700 hover:border-ink">
          Back
        </button>
      )}
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="flex-1 rounded-full bg-ink py-3 text-sm font-medium text-cream-50 transition hover:bg-warm-700 disabled:opacity-40"
      >
        {nextLabel}
      </button>
    </div>
  );
}

// ─── Main calculator ───────────────────────────────────────────────────────────

export function CostCalculator() {
  const [step, setStep] = useState<Step>("path");
  const [path, setPath] = useState<PathId>();
  const [ageRange, setAgeRange] = useState<CalcInputs["ageRange"]>();
  const [crossState, setCrossState] = useState<"yes" | "no">();
  const [isCoupleTravel, setIsCoupleTravel] = useState<"yes" | "no">();
  const [taxBracket, setTaxBracket] = useState<TaxBracket>();
  const [employerBenefit, setEmployerBenefit] = useState<EmployerBenefit>();
  const [showDetail, setShowDetail] = useState(false);

  const isFoster = path?.startsWith("foster");
  const isDomestic = path?.startsWith("domestic");
  const isIntl = path?.startsWith("international");

  function buildInputs(): CalcInputs {
    return {
      path: path!,
      taxBracket: taxBracket!,
      employerBenefit: employerBenefit!,
      ageRange,
      crossState: crossState === "yes",
      isCoupleTravel: isCoupleTravel === "yes",
    };
  }

  const result = step === "results" ? calculate(buildInputs()) : null;

  // ── Step: path ────────────────────────────────────────────────────────────────
  if (step === "path") {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl text-ink">Which path are you considering?</h2>
          <p className="mt-1 text-sm text-warm-500">Pick the one closest to your situation.</p>
        </div>
        <div className="space-y-5">
          {PATH_GROUPS.map((group) => (
            <div key={group.group}>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-warm-400">{group.group}</p>
              <div className="space-y-2">
                {group.options.map((opt) => (
                  <Radio key={opt.id} value={opt.id} selected={path} onSelect={setPath} label={opt.label} sub={opt.sub} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <NavButtons onNext={() => setStep("questions")} nextDisabled={!path} />
      </div>
    );
  }

  // ── Step: questions ────────────────────────────────────────────────────────────
  if (step === "questions") {
    const questionsReady =
      (isFoster && ageRange !== undefined) ||
      (isDomestic && crossState !== undefined) ||
      (isIntl && path !== "international-colombia") ||
      (path === "international-colombia" && isCoupleTravel !== undefined);

    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl text-ink">A few specifics.</h2>
          <p className="mt-1 text-sm text-warm-500">These affect the cost estimate significantly.</p>
        </div>

        {isFoster && (
          <div>
            <p className="text-sm font-medium text-ink">What age range are you open to?</p>
            <p className="mt-0.5 text-xs text-warm-500">Affects the adoption assistance subsidy estimate.</p>
            <div className="mt-2 space-y-2">
              {[
                { id: "infant" as const, label: "Infant (under 1)", sub: "$300–$600/month typical subsidy" },
                { id: "toddler" as const, label: "Toddler (1–4)", sub: "$350–$650/month typical subsidy" },
                { id: "school" as const, label: "School age (5–12)", sub: "$400–$700/month typical subsidy" },
                { id: "teen" as const, label: "Teen (13+)", sub: "$450–$750/month typical subsidy" },
              ].map((opt) => (
                <Radio key={opt.id} value={opt.id} selected={ageRange} onSelect={setAgeRange} label={opt.label} sub={opt.sub} />
              ))}
            </div>
          </div>
        )}

        {isDomestic && (
          <div>
            <p className="text-sm font-medium text-ink">Is it likely the birth mother will be in a different state?</p>
            <p className="mt-0.5 text-xs text-warm-500">Interstate placements require ICPC — you may need to stay in her state for up to 10 days.</p>
            <div className="mt-2 space-y-2">
              <Radio value="no" selected={crossState} onSelect={setCrossState} label="Same state or unknown" />
              <Radio value="yes" selected={crossState} onSelect={setCrossState} label="Different state (likely)" />
            </div>
          </div>
        )}

        {path === "international-colombia" && (
          <div>
            <p className="text-sm font-medium text-ink">Will two parents be traveling?</p>
            <p className="mt-0.5 text-xs text-warm-500">Colombia requires both parents to travel for most of the 22–42 day in-country stay.</p>
            <div className="mt-2 space-y-2">
              <Radio value="no" selected={isCoupleTravel} onSelect={setIsCoupleTravel} label="Single parent — one traveler" />
              <Radio value="yes" selected={isCoupleTravel} onSelect={setIsCoupleTravel} label="Couple — two travelers" />
            </div>
          </div>
        )}

        {(isIntl && path !== "international-colombia") && (
          <div className="rounded-lg border border-stone-400/40 bg-cream-50 p-4 text-sm text-warm-600">
            Travel costs are included in the estimate. These assume one adult traveling unless noted.
          </div>
        )}

        <NavButtons
          onBack={() => setStep("path")}
          onNext={() => setStep("financial")}
          nextDisabled={!questionsReady}
        />
      </div>
    );
  }

  // ── Step: financial ───────────────────────────────────────────────────────────
  if (step === "financial") {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl text-ink">Your financial situation.</h2>
          <p className="mt-1 text-sm text-warm-500">Used to calculate how much of the federal adoption tax credit you'll actually see.</p>
        </div>

        <div>
          <p className="text-sm font-medium text-ink">Roughly how much federal income tax did you pay last year?</p>
          <p className="mt-0.5 text-xs text-warm-500">This determines how much of the $17,280 credit reduces your taxes vs. comes back as a refund.</p>
          <div className="mt-2 space-y-2">
            {[
              { id: "under5k" as TaxBracket, label: "Under $5,000", sub: "Likely to receive the $5,000 refundable portion" },
              { id: "5to15k" as TaxBracket, label: "$5,000–$15,000", sub: "Will use most of the credit; small to no refund" },
              { id: "15to30k" as TaxBracket, label: "$15,000–$30,000", sub: "Will use a large portion of the credit in year one" },
              { id: "over30k" as TaxBracket, label: "Over $30,000", sub: "Will likely use the full credit in year one" },
            ].map((opt) => (
              <Radio key={opt.id} value={opt.id} selected={taxBracket} onSelect={setTaxBracket} label={opt.label} sub={opt.sub} />
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-ink">Does your employer offer adoption benefits?</p>
          <p className="mt-0.5 text-xs text-warm-500">About 20% of US employers offer $5,000–$25,000. Check with HR if unsure.</p>
          <div className="mt-2 space-y-2">
            {[
              { id: "none" as EmployerBenefit, label: "No employer benefit" },
              { id: "small" as EmployerBenefit, label: "Small benefit (under $5,000)", sub: "~$3,000 used in estimate" },
              { id: "medium" as EmployerBenefit, label: "Medium benefit ($5,000–$10,000)", sub: "~$7,500 used in estimate" },
              { id: "large" as EmployerBenefit, label: "Large benefit (over $10,000)", sub: "~$15,000 used in estimate" },
            ].map((opt) => (
              <Radio key={opt.id} value={opt.id} selected={employerBenefit} onSelect={setEmployerBenefit} label={opt.label} sub={opt.sub} />
            ))}
          </div>
        </div>

        <NavButtons
          onBack={() => setStep("questions")}
          onNext={() => setStep("results")}
          nextDisabled={!taxBracket || !employerBenefit}
          nextLabel="Calculate"
        />
      </div>
    );
  }

  // ── Step: results ─────────────────────────────────────────────────────────────
  if (step === "results" && result) {
    const pathLabel = PATH_GROUPS.flatMap(g => g.options).find(o => o.id === path)?.label ?? "";

    return (
      <div className="space-y-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-warm-400">{pathLabel}</p>
          <h2 className="mt-1 font-serif text-3xl text-ink sm:text-4xl">
            {fmt(result.netLow)} – {fmt(result.netHigh)}
          </h2>
          <p className="mt-1 text-warm-600">Estimated net cost after the federal tax credit and employer benefit.</p>
        </div>

        {/* Gross costs */}
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-ink">Estimated costs</h3>
            <button onClick={() => setShowDetail(!showDetail)} className="text-xs text-teal-600 hover:text-teal-700">
              {showDetail ? "Hide detail" : "Show line items"}
            </button>
          </div>

          {showDetail && (
            <div className="mt-3 overflow-hidden rounded-lg border border-stone-400/40">
              <table className="w-full text-sm">
                <thead className="bg-cream-100 text-left text-xs text-warm-500">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Item</th>
                    <th className="px-4 py-2.5 font-medium text-right">Low</th>
                    <th className="px-4 py-2.5 font-medium text-right">High</th>
                  </tr>
                </thead>
                <tbody>
                  {result.lines.map((line) => (
                    <tr key={line.label} className="border-t border-stone-400/40">
                      <td className="px-4 py-3">
                        <p className="text-ink">{line.label}</p>
                        {line.note && <p className="mt-0.5 text-xs text-warm-500">{line.note}</p>}
                      </td>
                      <td className="px-4 py-3 text-right text-warm-700">{line.low === 0 ? "—" : fmt(line.low)}</td>
                      <td className="px-4 py-3 text-right font-medium text-ink">{fmt(line.high)}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-ink">
                    <td className="px-4 py-3 font-medium text-ink">Total before offsets</td>
                    <td className="px-4 py-3 text-right text-warm-700">{fmt(result.totalLow)}</td>
                    <td className="px-4 py-3 text-right font-medium text-ink">{fmt(result.totalHigh)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {!showDetail && (
            <div className="mt-2 flex justify-between rounded-lg border border-stone-400/40 bg-cream-50 px-4 py-3 text-sm">
              <span className="text-warm-600">Before offsets</span>
              <span className="font-medium text-ink">{fmt(result.totalLow)} – {fmt(result.totalHigh)}</span>
            </div>
          )}
        </div>

        {/* Offsets */}
        <div>
          <h3 className="font-medium text-ink">What you get back</h3>
          <div className="mt-3 space-y-2">
            <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-teal-800">Federal adoption tax credit (year one)</p>
                  <p className="mt-0.5 text-xs text-teal-700">
                    {isFoster
                      ? "Claiming full $17,280 (special needs designation applies to most foster adoptions)"
                      : "Based on your estimated qualified expenses"}
                    {result.taxCreditCarryforward > 0 && ` · ${fmt(result.taxCreditCarryforward)} carries forward up to 5 years`}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-medium text-teal-800">{fmt(result.taxCreditYearOne)}</span>
              </div>
            </div>

            {result.employerBenefitAmount > 0 && (
              <div className="rounded-lg border border-stone-400/40 bg-cream-50 px-4 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-ink">Employer adoption benefit</p>
                  <span className="text-sm font-medium text-ink">{fmt(result.employerBenefitAmount)}</span>
                </div>
              </div>
            )}

            {result.monthlySubsidy && (
              <div className="rounded-lg border border-stone-400/40 bg-cream-50 px-4 py-3">
                <p className="text-sm font-medium text-ink">Monthly adoption assistance subsidy (ongoing)</p>
                <p className="mt-0.5 text-xs text-warm-600">
                  {fmt(result.monthlySubsidy.low)} – {fmt(result.monthlySubsidy.high)}/month, typically until age 18–21.
                  This is in addition to the one-time offsets above.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Net total */}
        <div className="rounded-xl border-2 border-ink p-5">
          <p className="text-sm text-warm-600">Estimated net cost (year one, after tax credit and employer benefit)</p>
          <p className="mt-1 font-serif text-3xl text-ink">{fmt(result.netLow)} – {fmt(result.netHigh)}</p>
          {result.taxCreditCarryforward > 0 && (
            <p className="mt-2 text-xs text-warm-500">
              Plus {fmt(result.taxCreditCarryforward)} in nonrefundable credit carries forward — this reduces your tax bill over the next 5 years.
            </p>
          )}
          {result.monthlySubsidy && (
            <p className="mt-2 text-xs text-warm-500">
              Does not include the ongoing monthly subsidy of {fmt(result.monthlySubsidy.low)}–{fmt(result.monthlySubsidy.high)}/month.
            </p>
          )}
        </div>

        {/* Disclaimer */}
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          These are estimates based on published ranges. Your actual costs will vary based on your specific agency, state, child's needs, and circumstances. Domestic infant costs in particular have a wide range — a failed match, extended birth mother support, or expensive ICPC can significantly increase costs. Build in a 20% cushion.
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <Link
            href="/grant-finder"
            className="flex items-center justify-between rounded-xl border border-stone-400/40 bg-white px-5 py-4 transition hover:border-ink hover:shadow-sm"
          >
            <div>
              <p className="font-medium text-ink">Find grants you qualify for</p>
              <p className="mt-0.5 text-sm text-warm-600">Identify every grant, generate a personal statement draft.</p>
            </div>
            <span className="text-teal-600">→</span>
          </Link>
          <Link
            href="/guides/adoption-tax-credit"
            className="flex items-center justify-between rounded-xl border border-stone-400/40 bg-white px-5 py-4 transition hover:border-ink hover:shadow-sm"
          >
            <div>
              <p className="font-medium text-ink">Understand the tax credit fully</p>
              <p className="mt-0.5 text-sm text-warm-600">Timing rules, what qualifies, how to claim it correctly.</p>
            </div>
            <span className="text-teal-600">→</span>
          </Link>
        </div>

        <button
          onClick={() => { setStep("path"); setPath(undefined); setAgeRange(undefined); setCrossState(undefined as "yes" | "no" | undefined); setIsCoupleTravel(undefined as "yes" | "no" | undefined); setTaxBracket(undefined); setEmployerBenefit(undefined); setShowDetail(false); }}
          className="text-sm text-warm-500 hover:text-ink"
        >
          ← Start over
        </button>
      </div>
    );
  }

  return null;
}
