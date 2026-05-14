import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "The adoption tax credit, explained",
  description:
    "How much you get back, what counts as a qualifying expense, how to claim it correctly, and what changed in 2025.",
};


const SLUG = "adoption-tax-credit";
const TITLE = "The adoption tax credit";
const SECTION = "Money";

export default function AdoptionTaxCreditPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "adoption-tax-credit", title: "The adoption tax credit", description: metadata?.description as string ?? "", section: "Money" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "The adoption tax credit", url: "https://adoptionroadmap.com/guides/adoption-tax-credit" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">Guides</Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">Guide</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            The adoption tax credit, explained
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            How much you get back, what counts as a qualifying expense, how to claim it correctly, and what changed in 2025.
          </p>
          <p className="mt-4 text-sm text-warm-500">15 min read · Last updated May 2026</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* Intro */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            The federal adoption tax credit is the single largest source of financial
            relief available to adoptive families. Most families don&rsquo;t fully
            understand it — when to claim expenses, what actually qualifies, what the
            &ldquo;special needs&rdquo; shortcut means, or how the 2025 law change
            affects them. This guide covers all of it.
          </p>
        </div>

        {/* 2025 change callout */}
        <div className="mt-10 rounded-lg border border-teal-200 bg-teal-50 px-5 py-4">
          <p className="font-medium text-teal-800">The credit changed significantly in 2025.</p>
          <p className="mt-1 text-sm text-teal-700">
            The One Big Beautiful Bill Act (signed July 4, 2025) made up to $5,000 of the
            credit refundable for the first time since 2011. If you owe less than $5,000
            in federal taxes, you can now receive the difference as a cash refund. This is
            a meaningful change — especially for foster adoptive families who previously
            got nothing from the credit.
          </p>
        </div>

        {/* Current numbers */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The numbers</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Year</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Max credit</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Refundable portion</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Phase-out begins</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Phase-out complete</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["2025", "$17,280", "$5,000", "$259,190 MAGI", "$299,190 MAGI"],
                ["2026", "$17,670", "$5,120", "$265,080 MAGI", "$305,080 MAGI"],
              ].map(([year, max, refund, begin, end]) => (
                <tr key={year} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 font-medium text-ink">{year}</td>
                  <td className="px-5 py-4 text-ink">{max}</td>
                  <td className="px-5 py-4 text-ink">{refund}</td>
                  <td className="px-5 py-4 text-warm-700">{begin}</td>
                  <td className="px-5 py-4 text-warm-700">{end}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-warm-500">
          The credit is per eligible child, not per household. Adopting two children in the same year
          means up to $34,560 in 2025.
        </p>

        {/* How refundability works */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">How the refundable portion works</h3>
        <p className="mt-4 text-warm-700">
          Before 2025, if the credit exceeded your tax liability, the excess simply disappeared —
          subject to a five-year carryforward of the nonrefundable portion. If you owed nothing in
          taxes, you got nothing.
        </p>
        <p className="mt-4 text-warm-700">
          Starting in 2025, up to $5,000 is refundable. Here is how it plays out:
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 p-5">
          <p className="text-sm font-medium text-ink">Example: foster adoption, $4,500 tax liability</p>
          <div className="mt-3 space-y-2 text-sm text-warm-700">
            <div className="flex justify-between"><span>Credit available (special needs)</span><span className="font-medium text-ink">$17,280</span></div>
            <div className="flex justify-between"><span>Minus: offsets tax liability</span><span className="font-medium text-ink">− $4,500</span></div>
            <div className="flex justify-between border-t border-stone-300 pt-2"><span>Remaining credit</span><span className="font-medium text-ink">$12,780</span></div>
            <div className="flex justify-between"><span>Refunded in cash (capped at $5,000)</span><span className="font-medium text-teal-700">+ $5,000 refund</span></div>
            <div className="flex justify-between"><span>Carried forward (nonrefundable, up to 5 years)</span><span className="font-medium text-ink">$7,780</span></div>
            <div className="flex justify-between border-t border-stone-300 pt-2 text-base font-medium text-ink"><span>Year-one cash benefit</span><span>$9,500</span></div>
          </div>
        </div>
        <p className="mt-4 text-warm-700">
          The refundable portion cannot be carried forward — it applies only in the year you claim it.
          The nonrefundable remainder carries forward for up to five years.
        </p>

        {/* Carryforward / prior year note */}
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">If you have a carryforward from a prior adoption (2020–2024):</p>
          <p className="mt-1 text-sm text-amber-700">
            After an initial IRS dispute, the agency confirmed in mid-2025 that prior-year
            carryforward amounts are eligible for the $5,000 refundable portion in 2025. If
            you already filed your 2025 return without claiming the refundable portion on a
            carryforward, watch for IRS guidance on how to claim what you&rsquo;re owed — an
            amended return or automatic adjustment may be available.
          </p>
        </div>

        {/* Phase-out */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">The income phase-out</h3>
        <p className="mt-4 text-warm-700">
          The phase-out range is $40,000 wide. The credit reduces proportionally across
          that range. At MAGI of $279,190 in 2025 — exactly halfway through the range — you
          lose 50% of the credit, leaving $8,640. The same thresholds apply to all filing
          statuses (single, married filing jointly, head of household) — unlike most
          credits, the adoption credit doesn&rsquo;t penalize single filers with lower
          thresholds.
        </p>
        <p className="mt-3 text-warm-700">
          The same income limits apply to the employer adoption assistance exclusion. Above
          $299,190 MAGI in 2025, neither the credit nor the employer exclusion provides
          any benefit.
        </p>

        {/* Special needs shortcut */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The special needs shortcut</h2>
        <p className="mt-5 text-warm-700">
          If a child is officially determined to have &ldquo;special needs&rdquo; under the
          tax code definition, you can claim the full maximum credit — $17,280 in 2025 —
          regardless of your actual adoption expenses. Even if you paid $0.
        </p>
        <p className="mt-4 text-warm-700">
          This sounds straightforward but has important nuances. The tax code definition of
          &ldquo;special needs&rdquo; has nothing to do with medical or developmental
          diagnoses. A child has special needs under IRC Section 23(d)(3) when all three
          apply:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "The child is a U.S. citizen or resident at the time of the adoption proceedings.",
            "A state or Indian tribal government has determined the child cannot or should not return to the birth parents.",
            "The same government has determined the child would not be adopted without assistance to the adoptive family — i.e., they are hard to place.",
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          Most children in the U.S. foster care system who are legally available for adoption
          have this determination made as part of their adoption subsidy eligibility. If you
          are finalizing a foster adoption, ask your caseworker directly: &ldquo;Has a formal
          special needs determination been made for this child?&rdquo; Then get it in writing —
          on state or tribal government letterhead, signed and dated.
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">What the special needs designation does NOT cover</p>
          <ul className="mt-2 space-y-1 text-sm text-warm-700">
            <li className="flex gap-2"><span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />International adoptions — the child must be a U.S. citizen or resident at the time of proceedings</li>
            <li className="flex gap-2"><span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />The income phase-out — the special needs designation bypasses the expense requirement but not the MAGI limits</li>
            <li className="flex gap-2"><span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />Stepchild adoptions — never eligible regardless of the child&rsquo;s circumstances</li>
          </ul>
        </div>

        {/* Qualifying expenses */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">What counts as a qualifying expense</h2>
        <p className="mt-5 text-warm-700">
          The IRS defines qualified adoption expenses as &ldquo;reasonable and necessary adoption fees,
          court costs, attorney fees, and other expenses which are directly related to, and the
          principal purpose of which is for, the legal adoption of an eligible child.&rdquo;
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-stone-400/40 p-4">
            <p className="text-sm font-medium text-ink">Qualifies</p>
            <ul className="mt-3 space-y-1.5">
              {[
                "Attorney fees for adoption proceedings",
                "Court filing fees and GAL fees",
                "Licensed agency application and placement fees",
                "Home study fees",
                "Post-placement supervision fees",
                "Travel, lodging, and meals during adoption-related trips",
                "Document translation and apostille fees",
                "USCIS filing fees (I-800A, I-800)",
                "Fingerprinting and background check fees",
                "Re-adoption legal costs after international adoption",
                "ICPC fees for interstate adoptions",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-stone-400/40 p-4">
            <p className="text-sm font-medium text-ink">Does not qualify</p>
            <ul className="mt-3 space-y-1.5">
              {[
                "Stepchild adoptions — absolute exclusion",
                "Expenses reimbursed by your employer",
                "Surrogacy costs (not adoption)",
                "Foster care daily expenses before adoption",
                "Expenses claimed under another tax provision",
                "Business-class airfare or luxury lodging (reasonableness standard applies)",
                "Birth mother living expenses — see note below",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">Birth mother expenses: a genuine gray area</p>
          <p className="mt-1 text-sm text-amber-700">
            Payments for the birth mother&rsquo;s living expenses, medical costs, and counseling
            during pregnancy are commonly paid in domestic infant adoption but are not clearly
            defined as qualifying by the IRS. The strict reading is that they don&rsquo;t qualify
            because they aren&rsquo;t expenses &ldquo;directly related to the legal adoption&rdquo; of
            your family specifically. Some practitioners include them when legally required by state
            law or the agency agreement. Others exclude them entirely. This is a genuine audit risk
            area — get professional advice before including them.
          </p>
        </div>

        {/* Path-by-path */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">How it works by adoption type</h2>

        {/* Foster */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">Foster-to-adopt</h3>
        <p className="mt-4 text-warm-700">
          Most children adopted from foster care qualify for the special needs designation.
          You claim the full $17,280 credit regardless of actual expenses. Your out-of-pocket
          costs might be $0 — the credit still applies.
        </p>
        <p className="mt-3 text-warm-700">
          The credit is claimed in the year the adoption is finalized. The income limits
          still apply. In 2025, up to $5,000 is refundable — meaning a foster adoptive
          family with little or no tax liability can receive $5,000 in cash.
        </p>

        {/* Domestic infant */}
        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Domestic infant adoption</h3>
        <p className="mt-4 text-warm-700">
          The timing rules are the single most misunderstood part of domestic infant adoption
          and the credit.
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">When you paid</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">When to claim it</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Before the year of finalization", "The tax year after you paid (one year forward)"],
                ["In the year of finalization", "That same tax year"],
                ["After finalization", "The tax year you paid"],
              ].map(([when, claim]) => (
                <tr key={when} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm text-ink">{when}</td>
                  <td className="px-4 py-3 text-sm text-warm-700">{claim}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-warm-700">
          Example: You paid a $2,500 home study fee and $8,000 agency fee in 2023, but the
          adoption finalized in June 2025. The 2023 expenses are claimed on your <em>2024</em> return —
          not 2023 or 2025. Expenses paid in 2024 go on your 2025 return. Expenses paid
          in 2025 go on your 2025 return.
        </p>
        <p className="mt-3 text-warm-700">
          The lifetime cap of $17,280 per child applies across all years combined.
          If you claimed $8,700 in 2024 from pre-finalization expenses, only $8,580
          remains eligible for 2025 and beyond.
        </p>

        {/* Failed matches */}
        <p className="mt-5 text-warm-700">
          <strong className="text-ink">Failed domestic matches:</strong> Expenses from a
          failed domestic adoption attempt do qualify. You claim them in the year after
          payment, same as pre-finalization expenses. If you later complete a different
          adoption, the expenses already claimed reduce the amount available for the new
          adoption&rsquo;s credit.
        </p>

        {/* International */}
        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">International adoption</h3>
        <p className="mt-4 text-warm-700">
          International adoption has a different timing rule: all qualifying expenses —
          including those paid years before finalization — are claimed in the year the
          adoption is finalized (or later). There is no &ldquo;year after payment&rdquo; rule
          for international.
        </p>
        <p className="mt-3 text-warm-700">
          For Hague Convention countries, finalization is the date of the foreign court&rsquo;s
          final adoption decree. For non-Hague countries, you can elect either the date
          of the foreign decree or the date of U.S. re-adoption (under Revenue Procedure
          2005-31) — this election has significant tax timing implications and should be
          made deliberately.
        </p>
        <p className="mt-3 text-warm-700">
          <strong className="text-ink">Failed international adoptions:</strong> No credit.
          Because the timing rule requires finalization, expenses from an international
          adoption that never finalizes are not claimable.
        </p>
        <p className="mt-3 text-warm-700">
          <strong className="text-ink">International special needs:</strong> The special
          needs shortcut does not apply to international adoptions because the child must
          be a U.S. citizen or resident at the time of proceedings. You are limited to
          your actual qualified expenses, capped at $17,280.
        </p>

        {/* Employer benefits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Employer adoption benefits</h2>
        <p className="mt-5 text-warm-700">
          About 20% of US employers offer adoption assistance. When paid through a written
          qualified adoption assistance program, the reimbursement is excluded from your
          taxable income — up to $17,280 in 2025. Note: employer adoption assistance is
          still subject to FICA taxes (Social Security and Medicare) even when excluded
          from income tax.
        </p>
        <p className="mt-4 text-warm-700">
          The critical rule: you cannot use the same expense dollar for both the income
          exclusion and the tax credit. Employer reimbursements are subtracted from your
          eligible expenses before calculating the credit. On Form 8839, Part III
          (employer benefits) is completed before Part II (credit calculation).
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 p-4 text-sm text-warm-700">
          <p><strong className="text-ink">Example:</strong> $25,000 in total qualified expenses. Employer reimburses $8,000. You exclude $8,000 from income. Your credit-eligible expenses are $17,000 ($25,000 minus $8,000). Credit: $17,000 against your tax liability.</p>
        </div>
        <p className="mt-4 text-warm-500 text-sm">
          The same MAGI phase-out applies to the employer exclusion as to the credit. Above
          $299,190 MAGI in 2025, employer adoption assistance is fully taxable income —
          so the $10,000 your employer paid becomes $10,000 in gross income.
        </p>

        {/* Claiming it */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">How to claim it: Form 8839</h2>
        <p className="mt-5 text-warm-700">
          The adoption credit is claimed on IRS Form 8839 (Qualified Adoption Expenses),
          attached to Form 1040. If you had employer adoption benefits, complete Part III
          first — it directly informs the credit calculation in Part II.
        </p>
        <p className="mt-4 text-warm-700">
          If your adoption is not yet finalized and the child doesn&rsquo;t have a Social Security
          Number, you need an Adoption Taxpayer Identification Number (ATIN). File Form
          W-7A to obtain one. An ATIN is temporary and expires after two years.
        </p>
        <h3 className="mt-8 font-serif text-xl tracking-tight text-ink">Documents to keep</h3>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "All invoices, receipts, and billing statements from attorneys, agencies, and courts",
            "Bank records showing payments (cancelled checks, credit card statements)",
            "The signed and dated final adoption decree",
            "Home study paperwork, signed and dated by an authorized official",
            "Placement agreement, signed and dated",
            "For special needs: the state or tribal government determination letter on official letterhead",
            "For international: the foreign adoption decree with certified translation; immigration documents",
            "For employer benefits: the employer's written qualified adoption assistance plan and W-2 Box 12 Code T documentation",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Audit risk</p>
          <p className="mt-1 text-sm text-warm-700">
            The adoption credit has historically had elevated audit rates — a 2012 GAO report
            found 68% of returns claiming the 2010 credit (when it was fully refundable) were
            selected for audit. With partial refundability returning in 2025, scrutiny may increase
            again. Most audits are correspondence audits resolved by mail. Thorough, organized
            documentation resolves the vast majority of them. For international adoptions, include
            certified translations of all foreign-language documents.
          </p>
        </div>

        {/* Common errors */}
        <h3 className="mt-8 font-serif text-xl tracking-tight text-ink">Common errors that cause problems</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            ["Claiming the credit before eligibility", "Claiming for an international adoption before finalization, or claiming for a domestic adoption in the wrong year per the timing rules."],
            ["Not subtracting employer reimbursements", "Every dollar your employer reimbursed must be subtracted from qualifying expenses before calculating the credit."],
            ["Including birth mother expenses without documentation", "If you include these, document thoroughly that they were legally required by state law or the agency agreement."],
            ["Using the wrong identification number", "No valid SSN or ATIN means the return will be rejected. File for an extension if necessary rather than using the wrong number."],
            ["Claiming the credit for a stepchild adoption", "The prohibition is absolute. The IRS knows from the finalization documents whether the child is your stepchild."],
            ["Missing signatures on documentation", "The IRS has historically rejected home studies, subsidy agreements, and government determination letters that are unsigned or undated."],
          ].map(([title, detail]) => (
            <li key={title}>
              <strong className="text-ink">{title}.</strong>{" "}{detail}
            </li>
          ))}
        </ul>

        {/* State credits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption tax credits</h2>
        <p className="mt-5 text-warm-700">
          Several states have their own adoption tax credits or deductions on top of the
          federal credit. State programs change frequently — verify current amounts and
          availability with your state&rsquo;s department of revenue or a local tax professional.
        </p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-stone-400/40">
          <table className="w-full min-w-[500px]">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">State</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Benefit</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Notes</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Alabama", "$2,000 credit per child (private intrastate)", "Nonrefundable. $1,000 for out-of-state children."],
                ["Arizona", "Deduction up to $40,000 of qualified expenses", "From Arizona taxable income in finalization year. Confirm renewal for 2026."],
                ["California", "50% of costs, up to $2,500 credit per child", "Available to California residents."],
                ["Iowa", "Credit equal to 100% of the federal adoption credit", "Confirm current Iowa thresholds — this provision may be adjusted."],
                ["Missouri", "Up to $10,318 refundable credit per child (RAC)", "One of the most generous state programs. Also a nonrefundable $10,000 credit (ATC) for special needs."],
                ["Georgia", "$2,000/year deduction per child from state taxable income", "For foster care adoptions. Deductible until child turns 18."],
                ["Texas", "None", "No state income tax."],
                ["Florida", "None", "No dedicated state credit."],
                ["New York", "None", "No dedicated state credit."],
              ].map(([state, benefit, note]) => (
                <tr key={state} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm font-medium text-ink">{state}</td>
                  <td className="px-4 py-3 text-sm text-ink">{benefit}</td>
                  <td className="px-4 py-3 text-sm text-warm-500">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Real scenarios */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Real scenarios</h2>

        {[
          {
            title: "Foster adoption, $0 expenses, special needs child",
            detail: "Married couple, MAGI $72,000. Special needs determination confirmed. Adoption finalized October 2025. Out-of-pocket cost: $350 in parking and gas.",
            steps: [
              "Special needs designation → full $17,280 credit regardless of actual expenses",
              "MAGI $72,000 → no phase-out",
              "Owe $4,500 in federal taxes for 2025",
              "Credit zeros out $4,500 in taxes",
              "Remaining $12,780 → $5,000 refunded in cash; $7,780 carried forward through 2030",
              "Year-one cash benefit: $9,500",
            ],
          },
          {
            title: "Domestic infant, two failed matches, finalization in 2025",
            detail: "Married couple, MAGI $155,000. Expenses: $8,700 paid in 2023 (two failed matches), $14,700 in 2024, $14,000 in 2025 (finalization year). Excludes birth mother expenses.",
            steps: [
              "2023 expenses ($8,700) claimed on 2024 return — reduces remaining cap to $8,580",
              "2025 return claims $8,580 (remaining cap) from 2024 and 2025 expenses",
              "Total lifetime credit for this child: $17,280 across 2024 and 2025",
              "No phase-out at $155,000 MAGI",
              "2025 refundable portion available on the 2025 claim",
            ],
          },
          {
            title: "International adoption (Colombia), $38,000 in expenses",
            detail: "Married couple, MAGI $190,000. Hague Convention country. Finalized with Colombian court decree April 2025. Expenses paid across 2022–2025.",
            steps: [
              "All expenses claimed in 2025 (year of finalization) regardless of when paid",
              "$38,000 in expenses, capped at $17,280 maximum",
              "No phase-out at $190,000 MAGI",
              "No special needs designation (international child)",
              "2025 tax liability $9,000 → zeroed by credit; $5,000 refundable; $3,280 carried forward",
            ],
          },
          {
            title: "MAGI above $299,190 — high earner",
            detail: "Married couple, MAGI $340,000. Domestic infant adoption. $10,000 employer reimbursement.",
            steps: [
              "MAGI $340,000 → fully above phase-out → $0 adoption tax credit",
              "Employer exclusion also phased out → $10,000 employer benefit is fully taxable income",
              "At 35% federal marginal rate: approximately $3,500 in additional taxes on the employer benefit",
              "Mitigation strategy: maximize retirement contributions in adoption year to reduce MAGI below $259,190, restoring the full credit",
            ],
          },
        ].map(({ title, detail, steps }) => (
          <div key={title} className="mt-8 rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-medium text-ink">{title}</h3>
            <p className="mt-1 text-sm text-warm-600">{detail}</p>
            <ul className="mt-4 space-y-1.5">
              {steps.map((step) => (
                <li key={step} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                  {step}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Sources */}
        <div className="mt-14 border-t border-warm-300/40 pt-8">
          <p className="text-xs text-warm-500">
            Sources: IRS Form 8839 Instructions (2025), IRC Section 23, One Big Beautiful Bill Act
            (P.L. 119-21, July 4, 2025), Revenue Procedure 2025-32, GAO-25-107429, GAO-12-98,
            Families Rising (wearefamiliesrising.org), Missouri DOR, IRS Publication 968.
            State credit information reflects available data as of May 2026 — verify current rules
            with each state&rsquo;s department of revenue.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/guides/how-much-does-adoption-cost" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            ← Back to cost guide
          </Link>
          <Link href="/guides/adoption-grants" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            Adoption grants guide →
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="guide-tax-credit-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
