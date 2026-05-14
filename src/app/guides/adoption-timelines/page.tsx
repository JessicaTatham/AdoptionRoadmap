import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Adoption timelines: how long each path actually takes",
  description:
    "Stage-by-stage timeline data for foster-to-adopt, domestic infant, and international adoption. Real numbers from AFCARS, Creating a Family surveys, and State Department reports — not agency marketing.",
};


const SLUG = "adoption-timelines";
const TITLE = "Adoption timelines";
const SECTION = "Process";

export default function AdoptionTimelinesPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "adoption-timelines", title: "Adoption timelines", description: metadata?.description as string ?? "", section: "Process" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Adoption timelines", url: "https://adoptionroadmap.com/guides/adoption-timelines" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">
              Guides
            </Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">
            Guide
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            Adoption timelines: how long each path actually takes
          </h1>
          <p className="mt-6 text-sm text-warm-500">
            18 min read &middot; Last updated May 2026
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            Most timeline guides are written by agencies. They quote best-case
            ranges, define &ldquo;the wait&rdquo; narrowly (often starting the
            clock only after home study approval), and omit the stages that
            actually eat time. This guide does the opposite. It pulls stage-by-stage
            data from AFCARS federal reports, the Creating a Family annual survey,
            State Department intercountry adoption reports, and agency-published
            statistics where available.
          </p>
          <p>
            Where numbers are uncertain or highly variable, this guide says so.
            Where agency-reported averages diverge significantly from federal
            data or independent surveys, that gap is flagged. The goal is the
            most realistic timeline resource available, not the most
            encouraging one.
          </p>
        </div>

        {/* TABLE OF CONTENTS */}
        <nav className="mt-12 rounded-lg border border-warm-300/40 bg-cream-100 px-6 py-6">
          <p className="text-xs uppercase tracking-[0.18em] text-warm-500">
            In this guide
          </p>
          <ul className="mt-4 space-y-2 text-sm text-teal-600">
            <li>
              <a href="#foster-to-adopt" className="hover:text-teal-700">
                Foster-to-adopt timelines
              </a>
            </li>
            <li>
              <a href="#domestic-infant" className="hover:text-teal-700">
                Domestic infant adoption timelines
              </a>
            </li>
            <li>
              <a href="#international" className="hover:text-teal-700">
                International adoption timelines by country
              </a>
            </li>
            <li>
              <a href="#what-affects" className="hover:text-teal-700">
                What affects timelines most
              </a>
            </li>
            <li>
              <a href="#when-clock-starts" className="hover:text-teal-700">
                When the timeline clock starts
              </a>
            </li>
            <li>
              <a href="#comparison" className="hover:text-teal-700">
                Side-by-side comparison
              </a>
            </li>
          </ul>
        </nav>

        {/* ============================================================ */}
        {/* FOSTER-TO-ADOPT */}
        {/* ============================================================ */}
        <h2
          id="foster-to-adopt"
          className="mt-16 font-serif text-3xl tracking-tight text-ink"
        >
          Foster-to-adopt timelines
        </h2>
        <p className="mt-4 text-warm-700">
          Foster-to-adopt is not a single path; it is a sequence of decisions
          that may or may not end in adoption. The system&rsquo;s primary goal is
          family reunification. In FY2024, 45% of the 176,730 children who
          exited foster care were reunified with their biological families.
          Only 27% were adopted. Families who enter the foster care system with
          adoption as their primary goal need to understand this ratio before
          they start.
        </p>

        {/* STAGE 1: APPLICATION TO HOME STUDY */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 1 &mdash; Application to home study approval
        </h3>
        <p className="mt-4 text-warm-700">
          The foster care approval process starts with an orientation session,
          then an application, then pre-service training (usually 20&ndash;40
          hours, called PRIDE, MAPP, or TIPS depending on the state), and then
          the home study itself.
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Step
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Typical time
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  What delays it
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Orientation and application
                </td>
                <td className="px-4 py-3 text-warm-700">2&ndash;4 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Class scheduling, agency backlogs
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Pre-service training (20&ndash;40 hours)
                </td>
                <td className="px-4 py-3 text-warm-700">4&ndash;10 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Evening/weekend scheduling, waitlists for classes
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Background checks and fingerprinting
                </td>
                <td className="px-4 py-3 text-warm-700">2&ndash;6 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  FBI processing backlogs, state variation (some
                  states take 8&ndash;12 weeks)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Home study paperwork and interviews
                </td>
                <td className="px-4 py-3 text-warm-700">4&ndash;8 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Social worker caseloads, scheduling delays, missing
                  documents
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Home study approval and licensing
                </td>
                <td className="px-4 py-3 text-warm-700">2&ndash;4 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Agency review queue, state licensing office backlogs
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-warm-700">
          <strong className="text-ink">Realistic total for Stage 1:</strong>{" "}
          3&ndash;6 months. Families who are highly organized and have an
          efficient agency can complete this in 3 months. Families who hit
          background check delays, full training cohorts, or overburdened social
          workers routinely take 5&ndash;6 months. Some states have published
          a 60-day target from completed application to home study completion,
          but this is rarely achieved in practice.
        </p>
        <p className="mt-3 text-warm-700">
          Home studies for foster care are typically valid for 1&ndash;2 years
          depending on the state. If your licensing process or wait for
          placement extends beyond that window, an update is required.
        </p>

        {/* STAGE 2: CERTIFICATION AND PLACEMENT */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 2 &mdash; Certification to first placement
        </h3>
        <p className="mt-4 text-warm-700">
          Once licensed, a family is eligible to receive a child. How long that
          takes depends almost entirely on the family&rsquo;s openness
          parameters.
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Family openness profile
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Typical wait for placement call
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Infant only (0&ndash;12 months), healthy
                </td>
                <td className="px-4 py-3 text-warm-700">
                  6&ndash;24+ months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Only ~7% of foster children are under 1; most infants
                  go to relatives first. Wait can exceed 2 years or
                  never result in a placement.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Under 5, healthy, willing to foster
                </td>
                <td className="px-4 py-3 text-warm-700">
                  2&ndash;12 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  High competition from other families. Many of these
                  placements reunify.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Any age, open to sibling groups
                </td>
                <td className="px-4 py-3 text-warm-700">Days to weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Sibling groups are the most urgent placement need in
                  most states.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Any age, open to significant special needs
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Usually within days
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Children with medically complex needs often wait years
                  for placement.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Ages 6&ndash;12, open to foster and adopt
                </td>
                <td className="px-4 py-3 text-warm-700">
                  1&ndash;6 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Median age of children awaiting adoption in foster
                  care is 8 years old.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Teens (13+)
                </td>
                <td className="px-4 py-3 text-warm-700">Immediate</td>
                <td className="px-4 py-3 text-warm-700">
                  Severe shortage of families willing to adopt teens.
                  15,379 youth aged out of care in FY2024 without a
                  permanent family.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">The infant reality:</strong> Very few
          children in foster care are legally free infants. Of the 328,947
          children in care as of FY2024, approximately 34,817 were both legally
          free for adoption and had adoption as their primary plan. The median
          age of children awaiting adoption from foster care is 8 years old.
          Families who will exclusively accept an infant face a very long wait
          and may never receive a call.
        </div>

        {/* REUNIFICATION RATES */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Reunification rates: what to expect
        </h3>
        <p className="mt-4 text-warm-700">
          Understanding reunification rates is essential before starting the
          foster-to-adopt path. The national data from AFCARS FY2024:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">45%</strong> of children who exited
              foster care in FY2024 were reunified with their biological family.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">27%</strong> were adopted.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">11%</strong> exited to guardianship.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">8.7%</strong> (15,379 youth) aged
              out of care without a permanent placement.
            </span>
          </li>
        </ul>
        <p className="mt-4 text-warm-700">
          Among infants placed in foster care, reunification rates are higher
          than average because courts give greater weight to keeping young
          children with biological parents and move faster on reunification
          timelines. When an infant does not reunify, kin (relatives) have
          legal priority for placement and adoption before the foster family,
          even if the foster family has cared for the child since birth.
        </p>
        <p className="mt-4 text-warm-700">
          There is no single national breakdown of reunification rates by
          state in the AFCARS public-facing dashboard as of 2025. The KIDS
          COUNT Data Center and Casey Family Programs publish state-level
          estimates, and rates vary significantly. California, Texas, and
          Florida together account for roughly one-third of all foster care
          activity nationally.
        </p>

        {/* STAGE 3: PLACEMENT TO FINALIZATION */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 3 &mdash; Placement to finalization
        </h3>
        <p className="mt-4 text-warm-700">
          Once parental rights are terminated and the child is legally free for
          adoption, the clock on finalization begins. Two things must happen:
          a post-placement supervision period, and a finalization hearing in
          court.
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  State
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Minimum post-placement supervision
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">New York</td>
                <td className="px-4 py-3 text-warm-700">3 months</td>
                <td className="px-4 py-3 text-warm-700">
                  One of the shorter supervision periods in the country
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  California, Texas, Florida, Georgia, Colorado, Idaho
                </td>
                <td className="px-4 py-3 text-warm-700">6 months</td>
                <td className="px-4 py-3 text-warm-700">
                  The most common requirement nationally
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Most other states</td>
                <td className="px-4 py-3 text-warm-700">6 months</td>
                <td className="px-4 py-3 text-warm-700">
                  The 6-month period is the near-universal standard
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-warm-700">
          The supervision period runs from the date of the adoptive placement
          order (when the child is legally placed with you for adoption), not
          from the date the child entered your home as a foster child. After
          the supervision period, the agency files a report, and the court
          schedules a finalization hearing. Court scheduling adds another 1
          &ndash;3 months depending on docket availability.
        </p>

        <h4 className="mt-8 font-serif text-xl text-ink">
          Termination of parental rights: the longest variable
        </h4>
        <p className="mt-3 text-warm-700">
          The legal trigger for finalization is TPR &mdash; termination of
          parental rights. Federal law (ASFA) requires states to file for TPR
          when a child has been in foster care for 15 of the most recent 22
          months. Nationally, approximately 54% of TPRs occur within 17 months
          of entry. But:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              More than 51% of children with a primary permanency plan of
              adoption had NOT completed the TPR process as of FY2024 (AFCARS).
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              After TPR, children waited an average of 21 months in foster
              care before adoption finalization (preliminary estimates from
              federal longitudinal data).
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              States can skip filing for TPR if the child is with a relative
              or if there is a documented compelling reason. This exemption is
              widely used and delays finalization further.
            </span>
          </li>
        </ul>

        <h4 className="mt-8 font-serif text-xl text-ink">
          What can go wrong between placement and finalization
        </h4>
        <ul className="mt-3 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">Relative resources emerge.</strong>{" "}
              A grandparent, aunt, or cousin who was not previously identified
              may come forward at any point before finalization, and courts
              generally favor kin placement.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">Birth parent appeals TPR.</strong>{" "}
              Appeals extend the timeline by months to years.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">Case plan changes.</strong> If a
              birth parent makes meaningful progress in services, a court may
              pause the TPR process.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">Placement disruption.</strong> The
              child may be moved to a relative or a different placement before
              TPR is complete.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">Court backlogs.</strong> In large
              urban courts (Los Angeles, Cook County, NYC), finalization
              hearings are often delayed months past the scheduled date.
            </span>
          </li>
        </ul>

        {/* TOTAL FOSTER TIMELINE */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Total realistic timeline: foster-to-adopt
        </h3>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Family profile
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Realistic total timeline (application to finalization)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Infant only, will not accept reunification risk
                </td>
                <td className="px-4 py-3 text-warm-700">
                  3&ndash;5+ years (if it happens at all via this path)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Under 5, open to fostering and possible reunification
                </td>
                <td className="px-4 py-3 text-warm-700">
                  2&ndash;4 years to finalization for placements that do not
                  reunify
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Ages 6&ndash;12, open to any race, willing to foster
                </td>
                <td className="px-4 py-3 text-warm-700">
                  18 months&ndash;3 years
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Teen or sibling group, any background
                </td>
                <td className="px-4 py-3 text-warm-700">
                  12&ndash;24 months (children who are already legally free
                  are matched faster; supervision still required)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Child already in your home as foster child (baby placed
                  at birth)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  1&ndash;3 years from initial placement to finalization,
                  depending on reunification timeline and court schedule
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-warm-700">
          Federal data shows that 30% of all children who exited foster care
          in FY2024 had spent more than two years in care. Approximately
          35,000 children spent three or more years. These are exits across
          all outcomes &mdash; the timeline for adoption-specific exits is
          longer on average than for reunification exits.
        </p>
        <p className="mt-3 text-warm-700">
          Total foster care adoptions have declined six consecutive years,
          reaching 46,935 in FY2024 &mdash; a 26% drop since 2019 and the
          lowest number since 1999. The cause is multifactorial: declining
          foster care caseloads overall, court backlogs, and increased
          prioritization of kin placement.
        </p>

        {/* ============================================================ */}
        {/* DOMESTIC INFANT */}
        {/* ============================================================ */}
        <h2
          id="domestic-infant"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          Domestic infant adoption timelines
        </h2>
        <p className="mt-4 text-warm-700">
          Domestic infant adoption is a private process: birth parents choose
          adoptive families (not the state), and the transaction is facilitated
          by a licensed adoption agency or adoption attorney. The supply-demand
          dynamic is inverted from foster care: many more families are waiting
          than children being placed. Roughly 25,000&ndash;26,000 infants are
          placed annually through private domestic adoption, while the number
          of waiting families is estimated at several hundred thousand. This
          imbalance drives the wait.
        </p>

        {/* STAGE 1: APPLICATION TO ACTIVE MATCHING */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 1 &mdash; Application to active matching status
        </h3>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Step
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Typical time
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  What delays it
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Agency application and review
                </td>
                <td className="px-4 py-3 text-warm-700">2&ndash;6 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Agency waitlists; some agencies are not accepting new
                  clients
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Home study (document gathering, interviews, home visit)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  2&ndash;4 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Social worker availability, background check processing,
                  missing documents
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Profile creation (written + video)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  2&ndash;6 weeks
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Family availability, agency review and approval queue
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Agency review and activation of matching status
                </td>
                <td className="px-4 py-3 text-warm-700">1&ndash;4 weeks</td>
                <td className="px-4 py-3 text-warm-700">
                  Agency-specific intake processes
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-warm-700">
          <strong className="text-ink">Realistic total for Stage 1:</strong>{" "}
          3&ndash;6 months. Attorney-based adoptions can sometimes move faster
          if the attorney is actively matching. Home study validity for domestic
          infant adoption varies by state: most states require an update every
          1&ndash;2 years. USCIS-required home studies for international
          adoption expire at 6 months, but domestic home studies are governed
          by state law.
        </p>

        {/* STAGE 2: WAIT FOR A MATCH */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 2 &mdash; Active matching wait
        </h3>
        <p className="mt-4 text-warm-700">
          This is where the timelines diverge the most. The matching wait
          begins when your profile is active with an agency. The agency shows
          your profile to expectant mothers who are considering adoption. If an
          expectant mother chooses your family, you are &ldquo;matched.&rdquo;
        </p>

        <h4 className="mt-8 font-serif text-xl text-ink">
          What the data actually shows
        </h4>
        <p className="mt-3 text-warm-700">
          The most comprehensive independent data comes from Creating a Family
          annual surveys of adoptive families (the most recent comprehensive
          survey data available publicly covers placements through 2023&ndash;2024):
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">62%</strong> of families using
              adoption agencies were matched within 12 months of active
              matching status.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">82%</strong> of families using
              adoption agencies were matched within 24 months.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">68%</strong> of families using
              adoption attorneys were matched within 12 months.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              <strong className="text-ink">84%</strong> of families using
              adoption attorneys were matched within 24 months.
            </span>
          </li>
        </ul>

        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">What these numbers don&rsquo;t
          tell you:</strong> These percentages represent families who were
          eventually matched, measured from when they became active. They
          exclude families who gave up and withdrew, families who exhausted
          their budget, and families who switched agencies mid-wait (resetting
          some clocks). They also exclude failed matches (see below), which
          may add another 3&ndash;12 months to a family&rsquo;s total wait.
          The median is a more useful number than the average; agencies that
          publish only averages may be skewing their statistics by including
          fast matches that inflate the speed.
        </div>

        <h4 className="mt-8 font-serif text-xl text-ink">
          Wait time by openness profile
        </h4>
        <p className="mt-3 text-warm-700">
          The single largest variable in domestic infant wait time is the
          family&rsquo;s adoption plan &mdash; specifically, which children
          they are open to. Agencies consistently report these patterns
          (specific percentage data by profile is not published in
          standardized form; the qualitative direction is consistent across
          multiple agency reports):
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Openness factor
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Effect on wait
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  White infant only
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Longest waits; high competition. Typical matching wait:
                  1&ndash;3+ years at most agencies.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Open to biracial (Black/White)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Significantly shorter wait; fewer families are open to
                  transracial placement of Black heritage children.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Open to any race/ethnicity
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Substantially shorter. Most agencies report families
                  open to all races are matched considerably faster,
                  often within 6&ndash;12 months.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Open to confirmed prenatal alcohol or drug exposure
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Shorter wait; most families exclude these situations.
                  Confirmed marijuana exposure alone has become
                  sufficiently common that it has less matching impact
                  than in prior years.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Open to older birth parents (30s or 40s)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Minor impact; less stigmatized than substance exposure.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Open to more contact (semi-open or open adoption)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Shorter wait; approximately 95% of infant adoptions
                  now include some form of openness. Fully closed
                  adoption is largely unavailable.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Budget flexibility (willingness to cover higher birth
                  mother expenses)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Can accelerate matching in states with higher expense
                  allowances; agencies with larger networks see more
                  opportunities for families with flexible budgets.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="mt-8 font-serif text-xl text-ink">
          Agency type and size
        </h4>
        <p className="mt-3 text-warm-700">
          National agencies (those working with birth mothers across multiple
          states) consistently report shorter matching times than local or
          regional agencies, for a straightforward reason: larger birth
          mother networks mean more opportunities to be seen. The tradeoff is
          that national agencies are more expensive and may have less
          personalized service.
        </p>
        <p className="mt-3 text-warm-700">
          Attorney-based adoption is legal in all states but is heavily
          regulated in some (California prohibits direct attorney-client
          advertising to birth mothers, for example). Attorneys who actively
          facilitate matches &mdash; rather than just handle legal work for an
          agency match &mdash; often report faster matching times because they
          work with multiple agencies simultaneously and have established
          referral networks with OBGYNs and social workers.
        </p>

        <h4 className="mt-8 font-serif text-xl text-ink">
          Profile quality
        </h4>
        <p className="mt-3 text-warm-700">
          Birth mothers choose adoptive families primarily through profile books
          and, increasingly, online video profiles. Agencies that specialize in
          profile development and have strong digital presence (profiles
          accessible online, not just in binders in the agency lobby) report
          faster matching times. Specific controllable factors:
        </p>
        <ul className="mt-3 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Professional photography (vs. snapshots) correlates with more
              birth mother inquiries.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Video profiles are increasingly standard and preferred by younger
              birth mothers; agencies without video capability are at a disadvantage.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Written profiles that sound authentic and specific (rather than
              generic or overly polished) tend to perform better.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Profiles shown on birth-parent-facing websites get significantly
              more views than profiles in binders at a single agency location.
            </span>
          </li>
        </ul>

        {/* MATCH TO BIRTH */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 3 &mdash; Match to birth
        </h3>
        <p className="mt-4 text-warm-700">
          When a birth mother chooses your family, you are matched. The match
          may happen at any point in the pregnancy. In practice, most matches
          happen in the second or third trimester; very few happen before 12
          weeks because most expectant mothers are not yet emotionally or
          practically engaged with adoption planning.
        </p>
        <p className="mt-3 text-warm-700">
          If you are matched with an expectant mother who is 30 weeks along,
          you have roughly 10 weeks until birth. If you are matched with
          someone at 36 weeks, you may get a call within days. There is no
          standard. Some families are matched at 8 weeks and wait 7 months;
          others get a call on a Friday and have a baby by Monday.
        </p>
        <p className="mt-3 text-warm-700">
          During this phase, the agency (or attorney) maintains contact with
          the expectant mother, typically covering prenatal care expenses and
          other allowable costs per state law. The adoptive family is in a
          state of readiness but has no legal claim to the child until consent
          is signed after birth.
        </p>

        {/* FAILED MATCHES */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Failed matches: how common, what happens
        </h3>
        <p className="mt-4 text-warm-700">
          A failed match occurs when a birth mother decides to parent the child
          after an adoptive family has been chosen but before legal consent is
          irrevocable. This is the birth parent&rsquo;s right and is legally
          protected in all states. The rates are highly variable and
          inconsistently tracked:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Agency-reported disruption rates range from{" "}
              <strong className="text-ink">7% to 50%+</strong> depending on
              the agency, its client demographics, and how &ldquo;failed
              match&rdquo; is defined.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              The Creating a Family survey found that among families who
              experienced a failed match: 30 failures happened before birth,
              33 happened after birth, and 4 happened after placement in the
              home. Almost all of those families were eventually able to adopt
              successfully.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Financial losses when a match fails: no loss for roughly 30% of
              families; $1,000&ndash;$5,000 for another 30%; $5,000&ndash;
              $30,000 for approximately 27% (including multi-state travel and
              attorney fees).
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              After a failed match, the family typically returns to active
              matching status. The time lost varies: if they were matched
              early in the pregnancy, they may have spent months in that
              match; if late, weeks. The agency may place them at the front
              of their queue; others do not.
            </span>
          </li>
        </ul>

        {/* BIRTH TO FINALIZATION */}
        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Stage 4 &mdash; Birth to legal finalization
        </h3>
        <p className="mt-4 text-warm-700">
          After the child is born, three things happen in sequence: consent is
          signed, the revocation period runs, and post-placement supervision
          occurs. If the adoption crosses state lines, ICPC processing runs
          simultaneously with the revocation period.
        </p>

        <h4 className="mt-8 font-serif text-xl text-ink">
          Revocation periods by state (selected states)
        </h4>
        <p className="mt-3 text-warm-700">
          The revocation period is the window after consent is signed during
          which the birth parent can change their mind. Once this period
          expires (or in states where it doesn&rsquo;t exist, immediately upon
          signing), consent is irrevocable except in cases of fraud or duress.
          This is one of the most variable elements in the domestic infant
          process.
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  State
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  When consent can be signed
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Revocation period
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Arizona</td>
                <td className="px-4 py-3 text-warm-700">72 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">
                  Irrevocable upon signing (no revocation period)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Kansas</td>
                <td className="px-4 py-3 text-warm-700">12 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">
                  Irrevocable upon signing (no revocation period)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Florida</td>
                <td className="px-4 py-3 text-warm-700">48 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">3 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Virginia</td>
                <td className="px-4 py-3 text-warm-700">72 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">
                  7 days (waivable if birth mother signs after day 10)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">D.C.</td>
                <td className="px-4 py-3 text-warm-700">72 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">10 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Arkansas</td>
                <td className="px-4 py-3 text-warm-700">Any time after birth</td>
                <td className="px-4 py-3 text-warm-700">10 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Alabama</td>
                <td className="px-4 py-3 text-warm-700">Any time after birth</td>
                <td className="px-4 py-3 text-warm-700">5&ndash;14 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Kentucky</td>
                <td className="px-4 py-3 text-warm-700">72 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">20 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Indiana</td>
                <td className="px-4 py-3 text-warm-700">Any time after birth</td>
                <td className="px-4 py-3 text-warm-700">30 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Maryland</td>
                <td className="px-4 py-3 text-warm-700">Any time after birth</td>
                <td className="px-4 py-3 text-warm-700">30 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">California</td>
                <td className="px-4 py-3 text-warm-700">
                  After hospital discharge (direct placement)
                </td>
                <td className="px-4 py-3 text-warm-700">30 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Pennsylvania</td>
                <td className="px-4 py-3 text-warm-700">Any time after birth</td>
                <td className="px-4 py-3 text-warm-700">30 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Delaware</td>
                <td className="px-4 py-3 text-warm-700">After birth</td>
                <td className="px-4 py-3 text-warm-700">60 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Colorado</td>
                <td className="px-4 py-3 text-warm-700">Any time after birth</td>
                <td className="px-4 py-3 text-warm-700">90 days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">New Jersey</td>
                <td className="px-4 py-3 text-warm-700">72 hours after birth</td>
                <td className="px-4 py-3 text-warm-700">
                  Irrevocable upon signing (agency); revocable until
                  court hearing (independent)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Approximately 25 states
                </td>
                <td className="px-4 py-3 text-warm-700">Varies</td>
                <td className="px-4 py-3 text-warm-700">
                  No revocation period; consent irrevocable upon signing
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-warm-700 text-sm">
          Source: Adoption Network consent laws by state resource; Child Welfare
          Information Gateway. Laws are subject to change; confirm current law
          with your attorney before finalizing any plan.
        </p>

        <h4 className="mt-8 font-serif text-xl text-ink">
          ICPC (Interstate Compact on the Placement of Children)
        </h4>
        <p className="mt-3 text-warm-700">
          If the birth mother lives in a different state from the adoptive
          family, ICPC applies. Both the sending state and the receiving state
          must approve the placement before the adoptive family can leave the
          birth state with the child.
        </p>
        <ul className="mt-3 space-y-2 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Standard ICPC processing: <strong className="text-ink">10&ndash;14 business days</strong> after forms are submitted.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              Approximately 30% of ICPC home studies are completed within 30
              days; only 45% within 60 days (the federal requirement). About
              30% take longer than 90 days.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              During ICPC processing, the adoptive family must remain in the
              birth state with the child. Typical hotel stay: 2&ndash;3 weeks.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
            <span>
              ICPC can overlap with the revocation period; in states with
              short revocation periods, the family may travel home before ICPC
              approval is received in some arrangements.
            </span>
          </li>
        </ul>

        <h4 className="mt-8 font-serif text-xl text-ink">
          Post-placement supervision
        </h4>
        <p className="mt-3 text-warm-700">
          After the family is home, a licensed social worker conducts
          post-placement visits. The number and frequency of visits varies by
          state and agency, but a typical requirement is 3 visits over 6
          months. Most states require 6 months of post-placement supervision
          before finalization; New York requires only 3 months. After the
          supervision period, the agency files a final report and petitions
          the court for a finalization hearing. Court scheduling adds another
          1&ndash;3 months.
        </p>

        <h3 className="mt-12 font-serif text-2xl tracking-tight text-ink">
          Total realistic timeline: domestic infant adoption
        </h3>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Family profile
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Realistic total (application to finalization)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  White infant only, closed or semi-open only
                </td>
                <td className="px-4 py-3 text-warm-700">
                  3&ndash;5+ years. Some families never match with this profile.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Open to any race, open adoption, no substance exposure
                  restrictions
                </td>
                <td className="px-4 py-3 text-warm-700">
                  12&ndash;24 months (application to finalization)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Most flexible profile (any race, open to confirmed
                  substance exposure, open adoption, national agency)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  9&ndash;18 months (some families within 6 months)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  After one failed match (returning to active status)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Add 3&ndash;12 months to the above estimates
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-warm-700">
          American Adoptions, one of the largest national agencies, reports a
          current average matching wait of approximately 12 months. This figure
          represents their average across all profile types, which skews toward
          the more flexible families they accept. It does not represent the
          median for families with narrow openness profiles.
        </p>

        {/* ============================================================ */}
        {/* INTERNATIONAL */}
        {/* ============================================================ */}
        <h2
          id="international"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          International adoption timelines by country
        </h2>
        <p className="mt-4 text-warm-700">
          International adoption from the US is at its lowest point since
          before 2000. FY2024 saw 1,172 total intercountry adoptions, down
          from a peak of 22,989 in 2004 &mdash; a 95% decline. Four countries
          account for the vast majority of current placements: India (202),
          Colombia (200), Bulgaria (79), and Taiwan (74). South Africa (not
          listed in the top 5) is also active with a small number of US
          placements annually.
        </p>
        <p className="mt-3 text-warm-700">
          All US intercountry adoptions for Convention countries follow the
          Hague process. The USCIS I-800A (suitability) must be filed before
          dossier submission. The I-800 (child-specific) is filed after referral
          acceptance. Both tracks run in parallel with the sending country&rsquo;s
          own review. For a detailed description of the overall process, see
          the{" "}
          <Link
            href="/guides/how-international-adoption-works"
            className="text-teal-600 hover:text-teal-700"
          >
            How international adoption works guide
          </Link>
          .
        </p>

        {/* INDIA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">
            India
          </h3>
          <p className="mt-3 text-warm-700">
            India is the top sending country for US families in FY2024. All
            intercountry adoptions are managed through CARA (Central Adoption
            Resource Authority) and its CARINGS online portal. India is a
            Hague Convention country and all adoptions are managed through
            this system.
          </p>
          <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-400/40 bg-cream-100">
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Stage
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Typical duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-400/40">
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Agency selection, home study, and dossier preparation
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    4&ndash;7 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    USCIS I-800A approval (filed simultaneously with dossier)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2&ndash;4 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    CARA registration and Indian suitability determination
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2&ndash;4 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; healthy child under 5
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    18&ndash;48+ months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; special needs
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    3&ndash;12 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Pre-travel processing (NOC, I-800, visa)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    6&ndash;10 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    In-country stay (one trip required)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2&ndash;3 weeks
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Court order in India (stipulated 2 months; often longer)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2&ndash;4+ months
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-warm-700">
            <strong className="text-ink">Critical 2025&ndash;2026 alert:</strong>{" "}
            The CARINGS portal was suspended mid-2025 through September 30,
            2025, halting all child matching, acceptance, reserve, and referral
            functions. No new referrals were issued during this suspension.
            Families who were already registered remained in queue but saw
            zero movement on matching. The portal was expected to resume
            October 1, 2025. Confirm current status with your agency before
            starting. Additionally, on September 26, 2025, the Department of
            State determined that adoptions processed through the Hindu
            Adoption and Maintenance Act (HAMA) do not comply with the Hague
            Convention; DOS cannot issue Hague Adoption Certificates for HAMA
            adoptions. Adoptions under India&rsquo;s Juvenile Justice Act are
            not affected by this ruling.
          </div>

          <div className="mt-4 rounded-lg border border-stone-400/40 bg-cream-100 px-4 py-4 text-sm text-warm-700">
            <strong className="text-ink">Total realistic timeline:</strong>{" "}
            2&ndash;4 years for healthy child; 18&ndash;30 months for special
            needs. NRI and OCI families are currently waiting 48+ months for
            a healthy infant referral. Post-adoption reporting: quarterly in
            year one, twice yearly in year two. Cost: $30,000&ndash;$46,000+
            plus travel.
          </div>
        </div>

        {/* COLOMBIA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">
            Colombia
          </h3>
          <p className="mt-3 text-warm-700">
            Colombia&rsquo;s program is managed by ICBF (Instituto Colombiano de
            Bienestar Familiar). It prioritizes children with special needs,
            sibling groups, and older children. Colombia is one of two active
            international programs with confirmed US same-sex couple placements.
            One in-country trip is required; both parents must be present for
            the full duration.
          </p>
          <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-400/40 bg-cream-100">
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Stage
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Typical duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-400/40">
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Agency selection, home study, dossier (parallel with
                    I-800A)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    4&ndash;8 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    ICBF review and approval
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2&ndash;6 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; healthy child under 5
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    1&ndash;3+ years
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; child ages 8+ or special needs
                    or sibling group
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    6&ndash;12 months from registration
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Referral acceptance to travel (I-800, Article 5, visa)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2.5&ndash;4 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    In-country stay (one trip; cohabitation required)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    22&ndash;42 days minimum (3 days for infants; 8 days
                    for children 8+ or sibling groups; ICBF may extend)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-lg border border-stone-400/40 bg-cream-100 px-4 py-4 text-sm text-warm-700">
            <strong className="text-ink">Total realistic timeline:</strong>{" "}
            18&ndash;36 months (State Department reports adoptive parents
            have reported 18&ndash;30 months). Families open to older children
            or special needs can be closer to 18 months; families seeking
            healthy young children should plan for 30+ months. Post-adoption:
            4 reports at 3, 9, 15, and 21 months. Cost: $35,000&ndash;
            $60,000+ plus travel (State Department range: $12,000&ndash;
            $30,000, though reported costs from families run higher).
          </div>
        </div>

        {/* BULGARIA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">
            Bulgaria
          </h3>
          <p className="mt-3 text-warm-700">
            Bulgaria requires two separate in-country trips. The waiting list
            is managed by the Bulgarian Ministry of Justice. Bulgaria places
            almost exclusively children with special needs (including Down
            syndrome), older children (typically 5+), and sibling groups.
            Families seeking a healthy child under 5 with no special needs
            face extremely long waits.
          </p>
          <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-400/40 bg-cream-100">
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Stage
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Typical duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-400/40">
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Agency selection, home study, dossier preparation
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    5&ndash;9 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Bulgarian Ministry of Justice registration
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    ~2 months after dossier arrives in Bulgaria
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; Down syndrome
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    3&ndash;6 months from registration
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; other special needs, photo listing
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    Immediate to 12 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; healthy child under 7
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    3&ndash;6+ years
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    First trip (referral acceptance; 6&ndash;8 days)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    6&ndash;8 days in-country
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Inter-trip period (I-800, visa processing)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    3&ndash;6 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Second trip (child pickup; 9&ndash;12 days)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    9&ndash;12 days in-country
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-lg border border-stone-400/40 bg-cream-100 px-4 py-4 text-sm text-warm-700">
            <strong className="text-ink">Total realistic timeline:</strong>{" "}
            12&ndash;18 months for photo-listing special needs children;
            2&ndash;3 years for standard process (non-photo-listing) children
            with special needs; 5&ndash;8+ years for healthy children under 7.
            Post-adoption: 6 reports, every 6 months for 3 years. Cost:
            $25,000&ndash;$43,000+.
          </div>
        </div>

        {/* SOUTH AFRICA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">
            South Africa
          </h3>
          <p className="mt-3 text-warm-700">
            South Africa is a Hague Convention country. Its program is small
            by volume but is notable for accepting same-sex couples and
            individuals in life partnerships. South Africa briefly imposed a
            moratorium on intercountry adoptions, which was lifted in December
            2020. Significant administrative delays remain, particularly in
            the Department of Home Affairs (which issues birth certificates and
            passports), where processing can take 90 days or longer.
          </p>
          <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-400/40 bg-cream-100">
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Stage
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-ink">
                    Typical duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-400/40">
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Agency selection, home study, I-800A
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    4&ndash;7 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Dossier submission to SA Central Authority
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    1&ndash;2 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    6&ndash;12 months after dossier submission
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    I-800, Article 5 letter, visa processing
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    2&ndash;4 months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Children&rsquo;s Court finalization in South Africa
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    Variable
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Birth certificate (Department of Home Affairs)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    Up to 90 days or longer (significant delay risk)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    South African passport
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    Up to 14 days after birth certificate
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-lg border border-stone-400/40 bg-cream-100 px-4 py-4 text-sm text-warm-700">
            <strong className="text-ink">Total realistic timeline:</strong>{" "}
            Approximately 2 years (State Department estimate). The critical
            chokepoint is the Department of Home Affairs; delays of 3&ndash;6
            months in document processing are documented. Post-adoption:
            Reports within 2 weeks, 3 months, 6 months, 1 year, 2 years, and
            5 years after arrival. Adoptive parents must be between 25&ndash;49.
            Same-sex couples and single individuals are eligible. No minimum
            residency requirement.
          </div>
        </div>

        {/* ============================================================ */}
        {/* WHAT AFFECTS TIMELINES */}
        {/* ============================================================ */}
        <h2
          id="what-affects"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          What affects timelines most
        </h2>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">
          Foster-to-adopt
        </h3>
        <ol className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">1.</span>
            <span>
              <strong className="text-ink">Age and openness.</strong> The single
              biggest factor. Families open to ages 6+ and willing to foster
              are placed within months. Families seeking infants only may wait
              years or never receive a placement.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">2.</span>
            <span>
              <strong className="text-ink">Whether TPR has occurred.</strong>{" "}
              Working with children who are already legally free (parental rights
              already terminated) dramatically shortens the path. AdoptUSKids
              lists children who are legally free; many are older.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">3.</span>
            <span>
              <strong className="text-ink">State of licensure.</strong> States
              differ significantly in court capacity, TPR filing practices, and
              finalization timelines. Urban courts in large states (CA, TX, NY)
              tend to have longer backlogs than smaller state courts.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">4.</span>
            <span>
              <strong className="text-ink">Agency throughput.</strong>{" "}
              State-contracted agencies vary significantly in how quickly they
              process home studies and schedule post-placement visits. Private
              agencies accredited for foster care sometimes move faster than
              state offices.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">5.</span>
            <span>
              <strong className="text-ink">Kin competition.</strong> If a
              relative emerges, they take priority. Families cannot control this.
            </span>
          </li>
        </ol>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Domestic infant adoption
        </h3>
        <ol className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">1.</span>
            <span>
              <strong className="text-ink">Openness profile.</strong> Race,
              substance exposure, and contact level are the three variables birth
              mothers most often use to filter families. Narrowing any of these
              increases wait time substantially.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">2.</span>
            <span>
              <strong className="text-ink">Agency size and reach.</strong>{" "}
              National agencies with large birth-mother networks match faster than
              regional agencies, on average.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">3.</span>
            <span>
              <strong className="text-ink">Profile quality and visibility.</strong>{" "}
              Families control this. Professional photos, a compelling video, and
              a profile accessible to birth mothers online (not just in a binder)
              meaningfully affect how quickly a family is chosen.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">4.</span>
            <span>
              <strong className="text-ink">Budget flexibility.</strong> Higher
              allowable expense budgets expand the pool of situations an agency
              will present to a family.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">5.</span>
            <span>
              <strong className="text-ink">Declining birth rate.</strong> The US
              fertility rate reached a record low in 2023&ndash;2025. Fewer
              unintended pregnancies means fewer adoptable infants. This
              structural shift is worsening wait times across the board and is
              not something any individual family can affect.
            </span>
          </li>
        </ol>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          International adoption
        </h3>
        <ol className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">1.</span>
            <span>
              <strong className="text-ink">Country and child designation.</strong>{" "}
              The sending country&rsquo;s referral volume and the child&rsquo;s
              designation (healthy vs. special needs) are the dominant factors.
              Bulgaria special needs: months. Bulgaria healthy under 7: years.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">2.</span>
            <span>
              <strong className="text-ink">Geopolitical and administrative
              disruptions.</strong> India&rsquo;s CARA portal suspension,
              China&rsquo;s program closure, Haiti&rsquo;s instability, HAMA
              ruling changes &mdash; these are beyond family control and can
              freeze a process mid-stream.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">3.</span>
            <span>
              <strong className="text-ink">Dossier document management.</strong>{" "}
              Documents expire. Families who stay organized and renew documents
              proactively (rather than scrambling when notified by the agency)
              avoid weeks of avoidable delay.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">4.</span>
            <span>
              <strong className="text-ink">USCIS processing times.</strong>{" "}
              I-800A approval times vary by service center and year. USCIS
              processing times fluctuate and are posted on the USCIS website;
              they should be checked at application time, not at the start of
              research.
            </span>
          </li>
          <li className="flex gap-3 text-sm">
            <span className="shrink-0 font-medium text-ink">5.</span>
            <span>
              <strong className="text-ink">Agency country relationships.</strong>{" "}
              Agencies with deep, long-standing relationships in a country
              sometimes navigate local bureaucracy faster. However, the overall
              program structure is set by each country&rsquo;s central authority
              &mdash; no agency can fundamentally accelerate the process.
            </span>
          </li>
        </ol>

        {/* ============================================================ */}
        {/* WHEN THE CLOCK STARTS */}
        {/* ============================================================ */}
        <h2
          id="when-clock-starts"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          When the timeline clock starts
        </h2>
        <p className="mt-4 text-warm-700">
          This is where agency marketing and reality diverge most dramatically.
          There is no standardized definition of when &ldquo;the wait&rdquo;
          begins, and agencies exploit this ambiguity widely.
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
            <h3 className="font-serif text-xl text-ink">
              How agencies typically count
            </h3>
            <p className="mt-3 text-sm text-warm-700">
              Most agencies start the matching clock from the date a
              family&rsquo;s profile becomes active &mdash; i.e., after the
              home study is complete, the profile is built, and the agency has
              accepted the family into its matching pool. This excludes:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-warm-700">
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  The time to complete the home study (typically 2&ndash;4
                  months)
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  The time to build the profile (several additional weeks)
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  Post-placement supervision after placement (6 months in most
                  states)
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  Court scheduling for finalization (1&ndash;3 additional months)
                </span>
              </li>
            </ul>
            <p className="mt-3 text-sm text-warm-700">
              A family that an agency claims was matched in &ldquo;12
              months&rdquo; may have spent 4 months on home study, 12 months
              waiting, and another 8 months in post-placement before
              finalization &mdash; a total of 24 months from application to
              legal parent. The agency counts only the middle 12.
            </p>
          </div>

          <div className="rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
            <h3 className="font-serif text-xl text-ink">
              The survivorship bias problem
            </h3>
            <p className="mt-3 text-sm text-warm-700">
              Agency average wait times are often computed from only the
              families who completed an adoption through that agency. Families
              who waited 3 years and gave up, switched agencies, ran out of
              money, or matched with a different agency are excluded from the
              denominator. This survivorship bias makes all agency-reported
              averages optimistic relative to the full population of families
              who start the process.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Additionally, agencies that accept clients with more flexible
              openness profiles will naturally report faster average times.
              An agency that only accepts families open to any race will always
              report shorter waits than one that accepts families open to white
              infants only.
            </p>
          </div>

          <div className="rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
            <h3 className="font-serif text-xl text-ink">
              Questions to ask any agency
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-warm-700">
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  &ldquo;What does your reported average wait time include and
                  exclude? Does it start from profile activation, from
                  application, or from match?&rdquo;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  &ldquo;How many families are currently in your waiting pool,
                  and how many placements did you complete last year?&rdquo; (The
                  ratio reveals the actual supply-demand balance.)
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  &ldquo;What is the wait time specifically for a family with my
                  openness profile?&rdquo;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  &ldquo;What percentage of your matched families experience a
                  failed match, and what happens to their position in the queue?&rdquo;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-warm-400">&bull;</span>
                <span>
                  &ldquo;Are you currently accepting new clients in my profile
                  category, and how long is your intake list?&rdquo;
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* ============================================================ */}
        {/* SIDE-BY-SIDE COMPARISON */}
        {/* ============================================================ */}
        <h2
          id="comparison"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          Side-by-side comparison
        </h2>
        <p className="mt-4 text-warm-700">
          These timelines represent application to legal finalization for three
          representative family profiles.
        </p>

        <h3 className="mt-10 font-serif text-xl text-ink">
          Profile A: Married couple, open to infant, prefer white or
          white/Hispanic, closed or semi-open adoption, no special needs
        </h3>
        <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Path
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Realistic timeline
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Foster-to-adopt</td>
                <td className="px-4 py-3 text-warm-700">
                  3&ndash;5+ years; may not happen
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Very few legally free infants; kin priority. Not
                  recommended for this profile.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Domestic infant
                </td>
                <td className="px-4 py-3 text-warm-700">
                  2&ndash;4+ years
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Narrow profile means long matching wait. Some families
                  never match with this profile at a given agency.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (India, healthy)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  3&ndash;5 years (with current CARA situation)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  CARA suspension adds uncertainty. Indian domestic
                  applicants are prioritized.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (Colombia, young child)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  3&ndash;5 years
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Colombia prioritizes special needs and older children;
                  healthy young child waits are long.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-10 font-serif text-xl text-ink">
          Profile B: Married couple, open to any race, open to some prenatal
          substance exposure, willing to do open adoption
        </h3>
        <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Path
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Realistic timeline
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Foster-to-adopt</td>
                <td className="px-4 py-3 text-warm-700">
                  18 months&ndash;3 years to finalization
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Faster placement likely; reunification risk remains.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Domestic infant
                </td>
                <td className="px-4 py-3 text-warm-700">
                  12&ndash;24 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Flexible profile; national agency recommended. One
                  failed match adds ~6&ndash;9 months.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (Colombia, older child or special needs)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  18&ndash;30 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Well-suited to this profile; Colombia has active
                  placements for older children and special needs.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (Bulgaria, special needs)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  18&ndash;30 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Photo-listing children available; two trips required.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-10 font-serif text-xl text-ink">
          Profile C: Single parent or same-sex couple, flexible openness,
          open to child ages 3&ndash;10
        </h3>
        <div className="mt-4 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Path
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Realistic timeline
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Foster-to-adopt</td>
                <td className="px-4 py-3 text-warm-700">
                  18 months&ndash;3 years
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Single parents and same-sex couples are fully eligible.
                  Child age openness accelerates matching significantly.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Domestic infant (single parent)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  18&ndash;36 months (flexible profile)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Some birth mothers specifically seek single-parent
                  families. Profile type matters more than family structure.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (same-sex couple &mdash; Colombia)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  18&ndash;36 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Colombia has confirmed same-sex couple placements.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (same-sex couple &mdash; South Africa)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  18&ndash;30 months
                </td>
                <td className="px-4 py-3 text-warm-700">
                  SA explicitly recognizes same-sex couple adoption;
                  small program volume means less predictable timelines.
                  Home Affairs delays are the main bottleneck.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  International (single male &mdash; limited options)
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Variable; program options restricted
                </td>
                <td className="px-4 py-3 text-warm-700">
                  India prohibits single males from adopting girls. Many
                  international programs limit single parent eligibility.
                  Colombia and South Africa are most accepting.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* DATA SOURCES */}
        <div className="mt-16 rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
          <h3 className="font-serif text-xl text-ink">
            Data sources and confidence levels
          </h3>
          <div className="mt-4 space-y-3 text-sm text-warm-700">
            <p>
              <strong className="text-ink">High confidence (federal data):</strong>{" "}
              Foster care exit statistics, reunification rates, adoption
              volumes, and length-of-stay data come from AFCARS FY2024,
              published by the Administration for Children and Families (ACF).
              AFCARS is the most comprehensive and reliable source for foster
              care data. TPR timelines come from ACF-commissioned research and
              ASPE analyses.
            </p>
            <p>
              <strong className="text-ink">
                Moderate confidence (survey data):
              </strong>{" "}
              Matching rates within 12 and 24 months for domestic infant
              adoption come from Creating a Family annual surveys of adoptive
              parents. Sample sizes are reasonable but self-selected; families
              who abandoned the process are underrepresented. These are the
              best independent numbers available, but they should be understood
              as estimates for families who completed the process.
            </p>
            <p>
              <strong className="text-ink">
                Variable confidence (country timelines):
              </strong>{" "}
              International adoption timelines come from State Department
              country information pages, the FY2024 Annual Report on
              Intercountry Adoption, and agency-published estimates. These
              ranges reflect typical completed adoptions and may not reflect
              current processing delays. Country programs can change
              significantly without public notice.
            </p>
            <p>
              <strong className="text-ink">
                Lower confidence (wait by profile):
              </strong>{" "}
              Specific wait times broken down by openness profile (race,
              substance exposure, etc.) are not tracked or published in any
              standardized form by agencies or by federal or state authorities.
              The directional claims in this guide reflect consistent
              qualitative patterns across multiple agency reports and
              independent adoption community sources, but specific numbers are
              not available.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/guides/how-much-does-adoption-cost"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            &larr; See cost breakdowns by path
          </Link>
          <Link
            href="/guides/how-international-adoption-works"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            How international adoption works &rarr;
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No
            spam.
          </p>
          <NewsletterForm formId="guide-timelines-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
