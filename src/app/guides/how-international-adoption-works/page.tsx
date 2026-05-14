import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "How international adoption works",
  description:
    "Country timelines, the dossier, USCIS filings, re-adoption, post-adoption reporting, and what to prepare for medically.",
};


const SLUG = "how-international-adoption-works";
const TITLE = "How international adoption works";
const SECTION = "Paths";

export default function HowInternationalAdoptionWorksPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "how-international-adoption-works", title: "How international adoption works", description: metadata?.description as string ?? "", section: "Paths" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "How international adoption works", url: "https://adoptionroadmap.com/guides/how-international-adoption-works" }])} />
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
            How international adoption works
          </h1>
          <p className="mt-6 text-sm text-warm-500">
            12 min read &middot; Last updated May 2026
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            International adoption involves two parallel bureaucracies: the US
            federal government (USCIS) and the sending country. Both must approve
            you and the child before anyone travels. The steps below describe how
            those two tracks work together, followed by country-specific timelines,
            and then the practical realities you need to prepare for before you
            even submit an application.
          </p>
        </div>

        {/* HOW THE PROCESS WORKS */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          How the process works
        </h2>
        <p className="mt-4 text-warm-700">
          Every Hague Convention adoption follows the same sequence. The steps
          cannot be reordered because each one produces a document that the next
          step requires.
        </p>

        <ol className="mt-8 space-y-6">
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">1. Home study</h3>
            <p className="mt-2 text-warm-700">
              A licensed social worker visits your home, reviews your financial
              records, background checks, and references, and produces a formal
              report certifying your family as suitable to adopt. This document is
              required before USCIS will accept your I-800A and before any sending
              country will review your dossier. It takes 2&ndash;4 months and must
              be updated (usually annually) if the process runs long.
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">
              2. USCIS I-800A &mdash; suitability determination
            </h3>
            <p className="mt-2 text-warm-700">
              The I-800A is filed before any child is identified. It asks one
              question: is your family suitable to adopt? You submit your home
              study, background checks, and financial documentation. The filing fee
              is $775. USCIS approval is valid for 15 months and can be extended.
              File this simultaneously with your dossier preparation &mdash; the two
              tracks run in parallel, so there&rsquo;s no reason to wait for one
              before starting the other.
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">
              3. Dossier preparation
            </h3>
            <p className="mt-2 text-warm-700">
              The dossier is the package of documents you submit to the sending
              country. Each document must be notarized, state-apostilled, and often
              translated. This process is slow and expensive; see the dossier
              section below for details.
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">
              4. Wait for referral
            </h3>
            <p className="mt-2 text-warm-700">
              Once your dossier is registered with the sending country, you wait to
              be matched with a child. Wait times vary enormously by country and by
              the child&rsquo;s designation (healthy infant vs. special needs vs.
              older child). Country-specific timelines are in the tables below.
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">5. Referral acceptance</h3>
            <p className="mt-2 text-warm-700">
              When a match is proposed, you receive a referral file: photos, video
              if available, medical records, and a developmental history. You
              typically have 30&ndash;96 hours to accept or decline. Get an
              independent preadoption medical review during this window before
              accepting. Once you accept, the process moves to the I-800.
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">
              6. USCIS I-800 &mdash; individual child petition
            </h3>
            <p className="mt-2 text-warm-700">
              The I-800 is filed after referral acceptance. Unlike the I-800A,
              which is about your family, the I-800 asks a different question: is
              this specific child eligible to immigrate? USCIS reviews the
              child&rsquo;s legal status in the sending country, confirms the
              adoption is legitimate and the child is not the subject of
              trafficking, and issues an approval. A valid I-800A must be on file
              before USCIS will accept the I-800.
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">7. Travel</h3>
            <p className="mt-2 text-warm-700">
              Once the I-800 is approved and the sending country issues its final
              authorization, you travel. Some countries require two trips; others
              require one. The child receives a visa at the US Embassy or Consulate
              in the sending country before departure. Visa type determines
              citizenship status on arrival (see re-adoption section below).
            </p>
          </li>
          <li className="border-t border-warm-300/40 pt-6">
            <h3 className="font-serif text-xl text-ink">8. Finalization</h3>
            <p className="mt-2 text-warm-700">
              Finalization happens either in the sending country (producing a
              foreign adoption decree) or in a US state court after arrival.
              Children who arrive on an IH-3 or IR-3 visa automatically acquire US
              citizenship upon entry. Children who arrive on an IH-4 or IR-4 visa
              must be re-adopted in a US court to acquire citizenship.
            </p>
          </li>
        </ol>

        {/* COUNTRY TIMELINES */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Country timelines
        </h2>
        <p className="mt-4 text-warm-700">
          The tables below break each active country program into its stages.
          Total elapsed time depends heavily on the child&rsquo;s designation and
          on whether both programs (yours and the country&rsquo;s) are running
          without interruption. These figures represent typical ranges from
          families who completed adoptions in 2023&ndash;2025.
        </p>

        {/* INDIA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">India</h3>
          <p className="mt-3 text-warm-700">
            India operates through the Central Adoption Resource Authority (CARA).
            All adoptions are arranged through the CARA portal, which matches
            waiting families with registered children. India requires one in-country
            trip.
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
                    Agency selection and home study
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;3 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    USCIS I-800A approval (filed simultaneously)
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;3 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    CARA registration and Indian approval
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;4 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; healthy child
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    12&ndash;24+ months
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; special needs
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;12 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Pre-travel processing (NOC and visa)
                  </td>
                  <td className="px-4 py-3 text-warm-700">6&ndash;10 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    In-country stay (one trip)
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;3 weeks</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
            <strong className="text-ink">Note:</strong> The CARA portal was
            suspended mid-2025 through September 30, 2025. Confirm current
            operational status with your agency before starting. Post-adoption
            reporting: quarterly reports in year one, twice yearly in year two.
            Active Hague-accredited agencies include International Adoption Net,
            Hopscotch Adoptions, Gladney, Children&rsquo;s House International,
            America World, and Barker Adoption Foundation.
          </div>
        </div>

        {/* COLOMBIA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">
            Colombia
          </h3>
          <p className="mt-3 text-warm-700">
            Colombia&rsquo;s program is managed by the Instituto Colombiano de
            Bienestar Familiar (ICBF). Both parents must travel and remain
            in-country for the duration of the trip. Colombia is one of two
            countries with confirmed placements with same-sex couples.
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
                  <td className="px-4 py-3 text-warm-700">Home study</td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;3 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Dossier and I-800A (parallel)
                  </td>
                  <td className="px-4 py-3 text-warm-700">3&ndash;6 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    ICBF review and approval
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;6 months</td>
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
                    Wait for referral &mdash; special needs, sibling group, or
                    age 7+
                  </td>
                  <td className="px-4 py-3 text-warm-700">6&ndash;12 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    In-country stay (one trip, both parents required)
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    22&ndash;42 days minimum
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-lg border border-stone-400/40 bg-cream-100 px-4 py-4 text-sm text-warm-700">
            Post-adoption: 4 reports at 3, 9, 15, and 21 months. Active agencies
            include Gladney, Holt International, CCAI, IAN, Children&rsquo;s
            House International, Hopscotch, and Spence-Chapin.
          </div>
        </div>

        {/* BULGARIA */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl tracking-tight text-ink">
            Bulgaria
          </h3>
          <p className="mt-3 text-warm-700">
            Bulgaria requires two separate trips. The first trip is for acceptance
            of the referral; the second is for the child&rsquo;s pickup. Both
            parents must travel for both trips. The wait between trips is typically
            3&ndash;6 months.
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
                    Agency, home study, dossier
                  </td>
                  <td className="px-4 py-3 text-warm-700">5&ndash;8 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Bulgarian review and approval
                  </td>
                  <td className="px-4 py-3 text-warm-700">
                    45 days minimum after dossier arrives
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; Down syndrome
                  </td>
                  <td className="px-4 py-3 text-warm-700">3&ndash;6 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; other special needs
                  </td>
                  <td className="px-4 py-3 text-warm-700">2&ndash;12 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Wait for referral &mdash; healthy child under 7
                  </td>
                  <td className="px-4 py-3 text-warm-700">3&ndash;5+ years</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    First trip (acceptance, both parents required)
                  </td>
                  <td className="px-4 py-3 text-warm-700">6&ndash;8 days</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Inter-trip period
                  </td>
                  <td className="px-4 py-3 text-warm-700">3&ndash;6 months</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-warm-700">
                    Second trip (pickup)
                  </td>
                  <td className="px-4 py-3 text-warm-700">9&ndash;12 days</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-lg border border-stone-400/40 bg-cream-100 px-4 py-4 text-sm text-warm-700">
            Post-adoption: 6 reports, every 6 months for 3 years. Active agencies
            include Gladney, Holt/Agape, CCAI, IAN, Carolina Adoption Services,
            Hopscotch, Spence-Chapin, Hand in Hand, MLJ Adoptions, and Madison
            Adoption Associates.
          </div>
        </div>

        {/* THE DOSSIER */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          The dossier
        </h2>
        <p className="mt-4 text-warm-700">
          The dossier is the document package your agency submits to the sending
          country on your behalf. It functions as your formal application to that
          country&rsquo;s adoption authority. A typical dossier contains 15&ndash;25
          documents, and every single one must be notarized, state-apostilled, and
          translated into the country&rsquo;s official language. That three-step
          authentication process &mdash; notarization, apostille, translation &mdash;
          takes several weeks per document and costs $2,000&ndash;$5,000 in
          authentication fees alone, before translation costs.
        </p>
        <p className="mt-4 text-warm-700">
          Documents typically included in an international adoption dossier:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Completed home study (all pages)",
            "Birth certificates for each applicant",
            "Marriage certificate (if applicable)",
            "Divorce decree(s) (if applicable)",
            "Passport copies",
            "FBI background check and state police clearances",
            "Child abuse clearances",
            "Medical examination reports (one per adult household member)",
            "Employment verification letters",
            "Financial statements and/or tax returns",
            "Reference letters (typically 3)",
            "Photographs of home and family",
            "USCIS I-800A approval notice",
            "Power of attorney for the in-country representative",
            "Agency accreditation documents",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <span className="mt-1 shrink-0 text-teal-600">&#x2713;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Document expiration:</strong> Most dossier
          documents expire within 6&ndash;12 months of issuance. If your referral
          wait runs longer than expected, you will need to re-obtain and
          re-authenticate some documents. Budget time and money for at least one
          dossier update. Your agency will tell you which documents are approaching
          expiration.
        </div>

        {/* RE-ADOPTION */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Re-adoption
        </h2>
        <p className="mt-4 text-warm-700">
          Re-adoption is the process of finalizing the foreign adoption in a US
          state court. Whether it is required or optional depends on the visa your
          child enters on.
        </p>

        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-red-200 bg-red-50 px-5 py-5">
            <h3 className="font-serif text-xl text-ink">
              IR-4 or IH-4 visa &mdash; re-adoption required
            </h3>
            <p className="mt-3 text-sm text-warm-700">
              Children enter on an IR-4 or IH-4 when only one parent met the
              child abroad, or when the sending country issued a guardianship rather
              than a full adoption decree. These children do not automatically
              acquire US citizenship upon entry. Re-adoption in a US state court is
              legally required to complete the adoption and confer citizenship.
              Without it, the child remains a lawful permanent resident but is not a
              US citizen.
            </p>
          </div>

          <div className="rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
            <h3 className="font-serif text-xl text-ink">
              IR-3 or IH-3 visa &mdash; re-adoption optional but recommended
            </h3>
            <p className="mt-3 text-sm text-warm-700">
              Children who enter on an IR-3 or IH-3 visa automatically acquire US
              citizenship upon arrival. Re-adoption is not legally required, but
              most families do it anyway for two practical reasons. First, it
              produces a US birth certificate, which simplifies enrollment in
              school, applying for a passport, and any other document that requests
              a birth certificate. Second, a US court finalization creates a domestic
              record of the adoption that is easier to access and harder to
              challenge than a foreign decree.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Cost: $500&ndash;$2,500 plus court filing fees. Timeline: 2&ndash;6
              months depending on the state.
            </p>
          </div>
        </div>

        {/* POST-ADOPTION REPORTING */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Post-adoption reporting
        </h2>
        <p className="mt-4 text-warm-700">
          Most sending countries require periodic reports after the adoption is
          finalized, filed through your US agency to the country&rsquo;s adoption
          authority. Reports typically include a written narrative of the
          child&rsquo;s adjustment, photographs, and documentation of a visit from
          a licensed social worker. The cost is usually $200&ndash;$500 per report.
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Country
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Report schedule
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">India</td>
                <td className="px-4 py-3 text-warm-700">
                  Quarterly in year 1, twice yearly in year 2
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Colombia</td>
                <td className="px-4 py-3 text-warm-700">
                  4 reports at 3, 9, 15, and 21 months post-finalization
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Bulgaria</td>
                <td className="px-4 py-3 text-warm-700">
                  6 reports, every 6 months for 3 years
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Haiti</td>
                <td className="px-4 py-3 text-warm-700">
                  Up to 9 reports over 8 years
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Vietnam</td>
                <td className="px-4 py-3 text-warm-700">
                  Every 6 months for 3 years
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-warm-700">
          Missing reports has real consequences. Your agency is required to flag
          non-compliant families. Repeated failures by families working with a
          given agency can cause that agency to lose its authorization to work in
          the country entirely. Programs have been suspended over reporting
          non-compliance. Set calendar reminders at the start of the process, not
          after you get home.
        </p>

        {/* MEDICAL PREPARATION */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          What to prepare for medically
        </h2>
        <p className="mt-4 text-warm-700">
          Children adopted internationally from institutional care arrive with a
          distinct medical profile. The research on this is large and consistent.
          Knowing what to expect before you travel reduces the chance of a serious
          issue going undetected.
        </p>

        <div className="mt-8 space-y-8">
          <div>
            <h3 className="font-serif text-xl text-ink">Growth delays</h3>
            <p className="mt-3 text-warm-700">
              About 44% of internationally adopted children arrive with weight
              delays, and 68% arrive with height delays. Most catch up within 1&ndash;2
              years with adequate nutrition and a stable home environment. A small
              percentage do not fully catch up, particularly children who were
              institutionalized for longer periods or adopted at older ages.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-ink">
              Developmental delays
            </h3>
            <p className="mt-3 text-warm-700">
              Children adopted from institutions test on average 20 IQ points below
              family-raised children at the time of adoption. Substantial catch-up
              typically occurs within 2&ndash;5 years. Early intervention services
              through your local school district (under IDEA) can begin immediately
              after arrival and do not require citizenship or a Social Security
              number to access.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-ink">
              Attachment difficulties
            </h3>
            <p className="mt-3 text-warm-700">
              Children who have lived without a consistent primary caregiver often
              display indiscriminate sociability &mdash; appearing friendly with
              strangers, which is frequently misread as a sign of good adjustment.
              Reactive attachment disorder (RAD), difficulty with transitions, and
              sensory processing differences are common. These are not character
              flaws; they are predictable responses to early deprivation and
              typically respond well to structured, consistent parenting and
              attachment-focused therapy.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-ink">
              Fetal alcohol spectrum disorder (FASD)
            </h3>
            <p className="mt-3 text-warm-700">
              Full fetal alcohol syndrome prevalence in internationally adopted
              populations is approximately 6%. Full-spectrum FASD (which includes
              partial FAS and alcohol-related neurodevelopmental disorder) runs as
              high as 16.9% in institutionalized populations. Risk is particularly
              elevated in children from Eastern Europe. FASD cannot be reversed.
              When reviewing a referral from a country with elevated FASD risk,
              discuss this specifically with a physician who specializes in
              international adoption medicine before accepting.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-ink">
              Infectious disease screening
            </h3>
            <p className="mt-3 text-warm-700">
              The American Academy of Pediatrics recommends a comprehensive medical
              evaluation within two weeks of arrival. At minimum, screen for:
              Hepatitis B and C, tuberculosis (TB), intestinal parasites, syphilis,
              HIV, lead exposure, and vitamin D deficiency. Do not assume that
              records provided by the sending country are complete &mdash; they
              frequently are not.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
          <h3 className="font-serif text-xl text-ink">
            Adoption medicine clinics
          </h3>
          <p className="mt-3 text-sm text-warm-700">
            Three clinics have specialized programs for internationally adopted
            children:
          </p>
          <ul className="mt-4 space-y-3 text-sm text-warm-700">
            <li>
              <strong className="text-ink">
                University of Minnesota Adoption Medicine Clinic
              </strong>{" "}
              &mdash;{" "}
              <a
                href="https://med.umn.edu/adoption"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 hover:text-teal-700"
              >
                med.umn.edu/adoption
              </a>
            </li>
            <li>
              <strong className="text-ink">
                Center for Adoption Medicine, University of Washington
              </strong>{" "}
              &mdash;{" "}
              <a
                href="https://adoptmed.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 hover:text-teal-700"
              >
                adoptmed.org
              </a>
            </li>
            <li>
              <strong className="text-ink">Connecting Kids With Care</strong>{" "}
              &mdash; telehealth-based, serves families nationally
            </li>
          </ul>
        </div>

        {/* LGBTQ+ FAMILIES */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          LGBTQ+ families
        </h2>
        <p className="mt-4 text-warm-700">
          Two countries have confirmed US same-sex couple placement records:
          Colombia and South Africa.
        </p>
        <p className="mt-4 text-warm-700">
          Colombia&rsquo;s Constitutional Court ruled in 2015 that same-sex couples
          have identical adoption rights to opposite-sex couples. The ruling applies
          to intercountry adoptions. Spence-Chapin, among other Hague-accredited
          agencies, has documented LGBTQ+ placements through the Colombia program.
          South Africa&rsquo;s constitution explicitly permits same-sex couple
          adoption; Spence-Chapin also operates there with confirmed placements.
        </p>
        <p className="mt-4 text-warm-700">
          Taiwan amended its law in 2023 to allow same-sex couple adoption, but
          intercountry application by US families has not been legally tested as of
          mid-2025. All other currently active international programs either
          explicitly exclude same-sex couples or have no confirmed placements.
        </p>
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">A note on home studies:</strong> Home studies
          must accurately describe your household. A same-sex partner will appear in
          the home study report. No Hague-accredited agency will structure an
          application to conceal a household member &mdash; doing so would jeopardize
          the agency&rsquo;s accreditation. If a country program excludes same-sex
          couples, the application will not proceed regardless of how the home study
          is framed.
        </div>

        <div className="mt-12">
          <Link
            href="/guides/how-much-does-adoption-cost"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            &larr; See the cost breakdown for international adoption
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No spam.
          </p>
          <NewsletterForm formId="guide-intl-process-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
