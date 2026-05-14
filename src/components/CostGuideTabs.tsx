"use client";

import { useState, useRef } from "react";
import Link from "next/link";

type Tab = "foster" | "domestic" | "international";

const tabs: { id: Tab; label: string }[] = [
  { id: "foster", label: "Foster-to-Adopt" },
  { id: "domestic", label: "Domestic Infant" },
  { id: "international", label: "International" },
];

export function CostGuideTabs() {
  const [active, setActive] = useState<Tab>("foster");

  return (
    <div>
      {/* Overview table */}
      <div className="overflow-x-auto rounded-lg border border-stone-400/40">
        <table className="w-full min-w-[480px]">
          <thead className="bg-cream-100 text-left text-xs text-warm-500">
            <tr>
              <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Path</th>
              <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Low end</th>
              <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Typical</th>
              <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">High end</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Foster-to-adopt (state)", "$0", "$500", "$2,500"],
              ["Foster-to-adopt (private agency)", "$2,000", "$5,000", "$10,000"],
              ["Domestic infant, attorney-led", "$20,000", "$30,000", "$40,000"],
              ["Domestic infant, agency", "$25,000", "$42,000", "$85,000"],
              ["International (India, Colombia)", "$21,000", "$35,000", "$60,000"],
              ["International (South Korea)", "$30,000", "$35,000", "$45,000"],
            ].map(([path, low, typical, high]) => (
              <tr key={path} className="border-t border-stone-400/40">
                <td className="px-5 py-3.5 text-sm text-ink">{path}</td>
                <td className="px-5 py-3.5 text-sm text-warm-700">{low}</td>
                <td className="px-5 py-3.5 text-sm font-medium text-ink">{typical}</td>
                <td className="px-5 py-3.5 text-sm text-warm-700">{high}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-warm-500">
          International totals exclude travel. Tax credit of up to $17,280
          (2025) applies to all paths.
        </p>
        <a
          href="#how-to-pay"
          className="shrink-0 text-xs font-medium text-teal-600 hover:text-teal-700"
        >
          Skip to: How to pay for it ↓
        </a>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex gap-1 rounded-lg border border-stone-400/40 bg-cream-100 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex-1 rounded-md px-4 py-2.5 text-sm font-medium transition ${
                active === tab.id
                  ? "bg-white text-ink shadow-sm"
                  : "text-warm-500 hover:text-warm-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {active === "foster" && <FosterTab />}
          {active === "domestic" && <DomesticTab />}
          {active === "international" && <InternationalTab />}
        </div>
      </div>

      {/* How to Pay */}
      <div
        id="how-to-pay"
        className="mt-24 scroll-mt-8 border-t-2 border-ink pt-12"
      >
        <h2 className="font-serif text-3xl tracking-tight text-ink">
          How to pay for it
        </h2>
        <p className="mt-4 text-lg text-warm-700">
          The federal tax credit, employer benefits, and grants can combine
          to offset $30,000 to $50,000 of adoption costs. Most families
          leave money on the table by not applying to everything available.
        </p>

        <div className="mt-10 space-y-10">
          {/* Tax credit */}
          <div>
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Federal adoption tax credit
            </h3>
            <p className="mt-4 text-warm-700">
              The largest single source of financial relief. For 2025, the
              maximum credit is $17,280 per child. For 2026, $17,670.
              Starting in 2025, up to $5,000 is refundable for the first
              time — meaning if you owe less than $5,000 in taxes, you
              receive the difference as a cash refund. Previously the entire
              credit was non-refundable.
            </p>
            <p className="mt-3 text-warm-700">
              Families who adopt from foster care can claim the full credit
              even with zero out-of-pocket expenses, as long as the child
              has a special needs designation. The phase-out begins at
              $259,190 MAGI in 2025 and is eliminated above $299,190. File
              IRS Form 8839.
            </p>
          </div>

          {/* Employer */}
          <div>
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Employer adoption benefits
            </h3>
            <p className="mt-4 text-warm-700">
              About 20% of US employers offer an adoption benefit, typically
              $5,000 to $10,000 per adoption. The IRS allows employees to
              exclude up to $17,280 (2025) in employer-paid adoption benefits
              from taxable income. Ask HR directly — many employers
              don&rsquo;t advertise this and some won&rsquo;t offer it until
              asked. Military families can receive up to $2,000 per child
              after finalization.
            </p>
          </div>

          {/* Grants */}
          <div>
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Grants
            </h3>
            <p className="mt-4 text-warm-700">
              Several foundations award grants to adoptive families. The
              strategy is to apply to every one you qualify for at the same
              time — review cycles don&rsquo;t conflict, and combined awards
              from Gift of Adoption, A Child Waits, and Help Us Adopt can
              reach $30,000 or more. The grants guide below has full
              eligibility requirements, deadlines, and direct application
              links for every major grant, including which are open to
              LGBTQ+ families and single parents.
            </p>
            <div className="mt-6 overflow-x-auto rounded-lg border border-stone-400/40">
              <table className="w-full min-w-[420px]">
                <thead className="bg-cream-100 text-left text-xs text-warm-500">
                  <tr>
                    <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Grant</th>
                    <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Award</th>
                    <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Faith req.</th>
                    <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">LGBTQ+</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Gift of Adoption", "Up to $15,000", "No", "Yes"],
                    ["A Child Waits Foundation", "Up to $8,000", "No", "Yes"],
                    ["Help Us Adopt", "Up to $30,000", "No", "Yes"],
                    ["National Adoption Foundation", "$500–$2,000", "No", "Yes"],
                    ["Show Hope", "$8,000–$12,000", "Yes", "No"],
                    ["Lifesong for Orphans", "Matching ~$2,500", "Yes", "No"],
                  ].map(([grant, award, faith, lgbtq]) => (
                    <tr key={grant} className="border-t border-stone-400/40">
                      <td className="px-4 py-3 text-sm font-medium text-ink">{grant}</td>
                      <td className="px-4 py-3 text-sm text-ink">{award}</td>
                      <td className="px-4 py-3 text-sm text-warm-600">{faith}</td>
                      <td className={`px-4 py-3 text-sm font-medium ${lgbtq === "Yes" ? "text-teal-700" : "text-red-600"}`}>
                        {lgbtq}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5">
              <Link
                href="/guides/adoption-grants"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
              >
                Full grants guide with eligibility and application links →
              </Link>
            </div>
          </div>

          {/* Red flags */}
          <div>
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Red flags
            </h3>
            <ul className="mt-5 space-y-4 text-warm-700">
              {[
                ["Asked to pay the full fee upfront.", "Reputable agencies bill in stages. Full upfront payment means no financial leverage if anything changes."],
                ["No written disruption policy.", "Before you match, ask in writing what happens to the money already spent on birth mother expenses if the match falls through."],
                ["Photolistings that charge families.", "Real photolistings — AdoptUSKids, state listings — are free. Anything charging you to view waiting children is reselling public information."],
                ["Unlicensed facilitators.", "Work only with licensed agencies and attorneys. Ask for license numbers."],
              ].map(([title, detail]) => (
                <li key={title}>
                  <strong className="text-ink">{title}</strong>{" "}{detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── FOSTER TAB ─── */
function FosterTab() {
  return (
    <div className="space-y-8 text-warm-700">
      <p className="text-lg leading-relaxed">
        Foster-to-adopt is cheap because the state is paying most of it. The
        children are already in care, and the government has a financial
        incentive to find them permanent homes rather than keep paying for
        foster placements. Most families who work directly with their state
        agency spend $0 to $2,500 total, from application through
        finalization in court.
      </p>

      <p className="leading-relaxed">
        The home study — the social worker visits, background checks,
        interviews, and written report — is usually free through the state
        system. Private agencies that contract with the state charge $900 to
        $3,000 for the same process, but provide more hands-on support. The
        rest of what you spend before finalization goes toward minor home
        safety requirements: smoke detectors, a fire extinguisher, locked
        medication storage, safety gates if you have stairs. Most families
        spend $100 to $500.
      </p>

      <div className="rounded-lg border border-stone-400/40">
        <table className="w-full">
          <thead className="bg-cream-100 text-left text-xs text-warm-500">
            <tr>
              <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Cost item</th>
              <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Range</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Home study (state agency)", "$0"],
              ["Home study (private agency)", "$900–$3,000"],
              ["Background checks (if separate)", "$50–$100 per adult"],
              ["Home safety modifications", "$100–$500"],
              ["Court filing fees", "$300–$500"],
              ["Attorney fees at finalization", "$0–$1,500"],
            ].map(([item, cost]) => (
              <tr key={item} className="border-t border-stone-400/40">
                <td className="px-4 py-3 text-sm text-ink">{item}</td>
                <td className="px-4 py-3 text-sm text-warm-600">{cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="leading-relaxed">
        Finalization is the last expense, and most of it is recoverable.
        The federal government reimburses up to $2,000 in non-recurring
        adoption expenses — court costs, attorney fees, home study fees —
        through the Title IV-E program. Many states add their own
        reimbursement on top. Ohio, for example, offers a one-time adoption
        grant of $10,000 to $20,000 for state residents.
      </p>

      <p className="leading-relaxed">
        After finalization, most children adopted from foster care qualify
        for a monthly adoption assistance payment that continues until they
        turn 18. The &ldquo;special needs&rdquo; designation that triggers
        this is broader than it sounds — age, race, sibling group status,
        history of abuse or neglect, and most medical or behavioral
        diagnoses all qualify. In Texas, that payment runs $400 to $545 per
        month. In New York, it can reach $2,000 to $3,800 per month. Medicaid
        coverage for the child typically comes with it.
      </p>

      <p className="leading-relaxed">
        The financial picture for foster-to-adopt is often net positive over
        time. The upfront costs are low, the federal tax credit applies, and
        the monthly subsidy continues for years. Families who are open to
        children over five, or to sibling groups, face the shortest waits
        and the most support.
      </p>
    </div>
  );
}

/* ─── DOMESTIC TAB ─── */
function DomesticTab() {
  return (
    <div className="space-y-8 text-warm-700">
      <p className="text-lg leading-relaxed">
        Domestic infant adoption is the most expensive and the most
        variable. The same process — matching with an expectant mother,
        supporting her through the pregnancy, finalizing in court — can cost
        $20,000 through an independent attorney or $85,000 through a large
        national agency. Both are real numbers. The difference comes down to
        which structure you choose, which agency you work with, and how many
        matches fall through before one completes.
      </p>

      <p className="leading-relaxed">
        There are two structures. Agency adoption means the agency manages
        everything: outreach to expectant mothers, matching, birth parent
        counseling, and legal coordination. You pay for that infrastructure
        whether or not a match succeeds. Attorney-led adoption means you find
        the match yourself — through personal networks, advertising, or a
        consultant — and hire an attorney only for the legal work. Lower cost,
        more work, and less support if something goes wrong.
      </p>

      <p className="leading-relaxed">
        Most agencies don&rsquo;t publish fee schedules. The ones that do are
        worth knowing about — the transparency tells you something about how
        they operate. Gladney charges a flat $57,500 that includes birth
        mother expenses, meaning no surprise bills. American Adoptions quotes
        $40,000 to $85,000 depending on the tier and how competitive your
        profile is. Bright Futures in Massachusetts uses a sliding scale based
        on family income, ranging from $22,000 to $30,000 for the placement
        fee alone.
      </p>

      <div className="rounded-lg border border-stone-400/40">
        <table className="w-full">
          <thead className="bg-cream-100 text-left text-xs text-warm-500">
            <tr>
              <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Agency</th>
              <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Published fee</th>
              <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Notes</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Gladney Center (TX)", "$57,500 flat", "All-inclusive, birth mother expenses folded in"],
              ["American Adoptions", "$40,000–$85,000", "Range reflects profile tiers and wait time"],
              ["Nightlight Christian", "$33,350–$48,403", "2022 data — confirm current fee directly"],
              ["Catholic Charities", "Sliding scale", "Typically 15.4% of gross income, min $5,600"],
              ["Bright Futures (MA)", "$22,000–$30,000", "Sliding scale by income; additional costs separate"],
            ].map(([agency, fee, notes]) => (
              <tr key={agency} className="border-t border-stone-400/40">
                <td className="px-4 py-3 align-top text-sm font-medium text-ink">{agency}</td>
                <td className="px-4 py-3 align-top text-sm text-ink">{fee}</td>
                <td className="px-4 py-3 align-top text-xs text-warm-500">{notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Birth mother expenses */}
      <div>
        <p className="leading-relaxed">
          On top of the agency fee, expect to pay separately for birth mother
          expenses. These cover the expectant mother&rsquo;s legitimate needs
          during pregnancy. All payments go through escrow or directly to
          vendors — never as cash.
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Category</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">What it covers</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Typical range</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Housing", "Direct to landlord, up to 60 days post-placement", "$0–$3,000"],
                ["Medical care", "Prenatal visits and delivery if uninsured or underinsured", "$0–$5,000"],
                ["Food and groceries", "$200–$600/month with receipts required", "$200–$1,500"],
                ["Counseling", "Required in most agency adoptions, $100–$200/session", "$500–$1,500"],
                ["Maternity clothing", "Most states cap around $750 total", "$200–$750"],
                ["Transportation", "Gas, rideshare, bus to medical appointments", "$100–$500"],
              ].map(([category, detail, range]) => (
                <tr key={category} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 align-top text-sm font-medium text-ink">{category}</td>
                  <td className="px-4 py-3 align-top text-sm text-warm-600">{detail}</td>
                  <td className="px-4 py-3 align-top text-sm text-ink">{range}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-stone-400/40 bg-cream-50">
                <td className="px-4 py-3 text-sm font-medium text-ink">Total</td>
                <td className="px-4 py-3 text-sm text-warm-500">Typical</td>
                <td className="px-4 py-3 text-sm font-medium text-ink">$3,000–$10,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm text-amber-800">
            <strong>Some states have no legal cap on birth mother expenses.</strong>{" "}
            If she needs housing for several months or has no delivery
            insurance, costs can push past $15,000. Agencies won&rsquo;t
            always flag this before you&rsquo;re in a match.
          </p>
        </div>
      </div>

      {/* ICPC + Profile book side by side */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-stone-400/40 p-5">
          <p className="font-medium text-ink">ICPC</p>
          <p className="mt-2 text-sm leading-relaxed text-warm-600">
            If the birth mother lives in a different state, both states must
            approve the placement before the baby can cross state lines. You
            stay in her state until clearance processes.
          </p>
          <div className="mt-4 space-y-2 border-t border-stone-400/40 pt-4">
            {[
              ["Wait time", "3–10 days"],
              ["Admin cost", "$500–$3,000"],
              ["Plus", "Hotel or Airbnb during the wait"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-warm-500">{label}</span>
                <span className="font-medium text-ink">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-stone-400/40 p-5">
          <p className="font-medium text-ink">Profile book</p>
          <p className="mt-2 text-sm leading-relaxed text-warm-600">
            A printed book expectant mothers review when choosing an adoptive
            family. Agencies want 10 to 15 copies. It needs to look good.
            It&rsquo;s not optional.
          </p>
          <div className="mt-4 space-y-2 border-t border-stone-400/40 pt-4">
            {[
              ["Design (professional)", "$300–$800"],
              ["Printing (10–15 copies)", "$150–$200"],
              ["Total", "$400–$900"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-warm-500">{label}</span>
                <span className="font-medium text-ink">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-stone-400/40 pt-4">
            <Link
              href="/profile-book"
              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-500 px-3 py-1.5 text-xs font-medium text-cream-50 transition hover:bg-terracotta-600"
            >
              Build your profile book →
            </Link>
          </div>
        </div>
      </div>

      {/* Failed match warning */}
      <div className="rounded-lg border border-terracotta-200 bg-terracotta-50 px-5 py-5">
        <p className="font-medium text-terracotta-900">
          The biggest risk isn&rsquo;t any single line item. It&rsquo;s a
          failed match.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-terracotta-800">
          Expectant mothers can change their minds at any point before legal
          consent, which is their right. When that happens, the birth mother
          expenses you already paid are gone and the clock resets. Before you
          sign with any agency, get their disruption policy in writing — what
          happens to the money already spent if the match falls through.
        </p>
      </div>
    </div>
  );
}

/* ─── INTERNATIONAL TAB ─── */
function AgeMatrixTooltip() {
  return (
    <span className="group relative inline-block">
      <span className="cursor-help border-b border-dashed border-warm-500 text-sm text-warm-600">
        age matrix
      </span>
      <span className="invisible absolute bottom-full left-0 z-50 mb-2 w-56 rounded-lg border border-stone-300 bg-white p-3 shadow-lg group-hover:visible">
        <span className="block text-xs font-medium text-ink mb-2">Max parent age by child&rsquo;s age</span>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-stone-200">
              <th className="pb-1 text-left font-medium text-warm-500">Child&rsquo;s age</th>
              <th className="pb-1 text-right font-medium text-warm-500">Max parent age</th>
            </tr>
          </thead>
          <tbody>
            {[["0–2 yrs","40"],["2–4 yrs","45"],["4–8 yrs","50"],["8–18 yrs","55"]].map(([child,parent]) => (
              <tr key={child}>
                <td className="py-0.5 text-warm-700">{child}</td>
                <td className="py-0.5 text-right font-medium text-ink">{parent}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <span className="mt-2 block text-xs text-warm-500">Min age: 25. Minimum 25-year age gap required.</span>
      </span>
    </span>
  );
}

function InternationalTab() {
  return (
    <div className="space-y-8 text-warm-700">

      {/* State of the market */}
      <p className="text-lg leading-relaxed">
        International adoption is not what it was ten years ago. The US
        received 1,172 total intercountry adoptions in FY2024, down from a
        peak of over 22,000 in 2004. Most families start researching based on
        programs that no longer exist. Before spending time on costs, confirm
        the country you&rsquo;re considering is actually open to new applicants.
      </p>

      <div className="space-y-3">
        <div className="rounded-lg border border-red-200 bg-red-50 px-5 py-4">
          <p className="font-medium text-red-800">China is closed.</p>
          <p className="mt-1 text-sm text-red-700">
            As of August 28, 2024, China formally ended intercountry adoption
            for foreign nationals. Only adoptions by close biological relatives
            are still permitted. Any information predating that date is irrelevant.
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">South Korea is phasing out international adoption entirely.</p>
          <p className="mt-1 text-sm text-amber-700">
            South Korea ratified the Hague Convention in July 2025 and is no
            longer accepting new applications from US families. The government
            has a stated plan to end all intercountry adoption by 2029. Holt
            International&rsquo;s Korea program is closed to new applicants.
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">India&rsquo;s CARA system was suspended in 2025.</p>
          <p className="mt-1 text-sm text-amber-700">
            India&rsquo;s CARINGS portal suspended child matching from mid-2025
            through September 30, 2025. Confirm current status directly with a
            CARA-approved agency before beginning the India process.
          </p>
        </div>
      </div>

      {/* Countries table */}
      <div>
        <p className="leading-relaxed">
          The countries with active programs and meaningful volume are India,
          Colombia, Bulgaria, and South Africa. Each has different requirements,
          costs, timelines, and rules on who can adopt.
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-stone-400/40">
          <table className="w-full min-w-[560px]">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Country</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Cost (excl. travel)</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Timeline</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Single women</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Same-sex couples</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-stone-400/40">
                <td className="px-4 py-3 text-sm font-medium text-ink">India</td>
                <td className="px-4 py-3 text-sm text-ink">$21,000–$46,000</td>
                <td className="px-4 py-3 text-sm text-warm-600">18–36 months</td>
                <td className="px-4 py-3 text-sm text-warm-700">Yes — <AgeMatrixTooltip /></td>
                <td className="px-4 py-3 text-sm font-medium text-red-600">No</td>
              </tr>
              {[
                ["Colombia", "$22,000–$60,000", "18–36 months", "Restricted (children 8+)", "Yes"],
                ["Bulgaria", "$25,000–$43,000", "2–4.5 years", "Varies by agency", "No"],
                ["South Africa", "$25,000–$40,000", "2–4 years", "Yes", "Yes"],
                ["Haiti", "$26,000–$32,000", "Unpredictable", "Yes (35+)", "Disrupted"],
              ].map(([country, cost, timeline, single, samesex]) => (
                <tr key={country} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm font-medium text-ink">{country}</td>
                  <td className="px-4 py-3 text-sm text-ink">{cost}</td>
                  <td className="px-4 py-3 text-sm text-warm-600">{timeline}</td>
                  <td className="px-4 py-3 text-sm text-warm-700">{single}</td>
                  <td className={`px-4 py-3 text-sm font-medium ${samesex === "Yes" ? "text-teal-700" : samesex === "No" ? "text-red-600" : "text-warm-600"}`}>{samesex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-warm-500">Travel excluded. Add $5,000–$15,000 per trip depending on country and number of trips required.</p>
      </div>

      {/* Cost structure */}
      <div>
        <p className="leading-relaxed">
          Every international adoption has two cost layers: what you pay the
          US agency and what you pay in-country. Together they typically run
          $15,000 to $45,000 before travel. Travel is where most estimates go
          wrong — Colombia requires 22 to 42 days in-country, Bulgaria requires
          two separate trips. Budget $3,000 to $10,000 per trip for one adult.
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Line item</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Range</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Home study", "$1,500–$2,500"],
                ["USCIS I-800A filing fee", "$775"],
                ["US agency program fee", "$10,000–$25,000"],
                ["Country and in-country fees", "$5,000–$20,000"],
                ["Dossier translation and authentication", "$2,000–$5,000"],
                ["Post-adoption reporting (per report)", "$200–$500"],
                ["Re-adoption", "$500–$2,500"],
                ["US attorney (immigration + re-adoption)", "$1,500–$3,000"],
                ["Travel — one trip, one adult", "$3,000–$10,000"],
              ].map(([label, amount]) => (
                <tr key={label} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm text-ink">{label}</td>
                  <td className="px-4 py-3 text-sm text-warm-600">{amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Special needs cost summary */}
      <div className="rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-5">
        <p className="font-medium text-ink">Children with disabilities and special needs</p>
        <p className="mt-2 text-sm leading-relaxed text-warm-700">
          Most children available for international adoption today have some
          identified special need. Families open to special needs face shorter
          waits, lower agency fees (Bulgaria documented $7,000 vs $13,000 for
          children without special needs in 2025), and often additional grant
          funding through photolistings like Reece&rsquo;s Rainbow, where
          waiting children accumulate donor funds of $2,000 to $15,000+.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/guides/international-adoption-special-needs"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            Special needs and disability guide →
          </Link>
        </div>
      </div>

      {/* Links to process guides */}
      <div className="rounded-lg border border-stone-400/40 p-5">
        <p className="font-medium text-ink">Process, timelines, and what to expect</p>
        <p className="mt-2 text-sm text-warm-600">
          The cost guide covers what things cost. The guides below cover how
          international adoption actually works — country timelines, the dossier
          process, USCIS filings, re-adoption, post-adoption reporting, medical
          preparation, and LGBTQ+ eligibility.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Link href="/guides/how-international-adoption-works" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            How international adoption works →
          </Link>
          <Link href="/guides/international-adoption-special-needs" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            Adopting a child with special needs internationally →
          </Link>
        </div>
      </div>
    </div>
  );
}

