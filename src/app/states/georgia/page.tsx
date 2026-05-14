import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in Georgia · Adoption Roadmap",
  description:
    "Georgia foster care adoption, DFCS IMPACT training, state tax deduction, 2025 RFRA impact on LGBTQ+ families, original birth certificate access, and top agencies.",
};

export default function GeorgiaPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Georgia</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in Georgia
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Georgia has a high proportion of waiting children with special needs designations (78%), which means most families will qualify for the maximum federal adoption tax credit. 2025 brought two significant changes: the state passed a broad Religious Freedom Restoration Act that creates new risk for LGBTQ+ families using religiously affiliated agencies, and adult adoptees gained direct access to their original birth certificates for the first time in 64 years.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* Key facts */}
        <h2 className="font-serif text-3xl tracking-tight text-ink">Key facts at a glance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["State agency", "Georgia DFCS (dfcs.georgia.gov) | FosterGeorgia (fostergeorgia.com)"],
                ["Phone", "(877) 210-KIDS"],
                ["Post-adoption support", "Georgia Center for Resources and Support (gacrs.org), (866) 272-7368"],
                ["Subsidy range", "Cannot exceed DFCS per diem before adoptive placement; specialized rates available"],
                ["State tax benefit", "$2,000/year deduction per child adopted from Georgia foster care, until child turns 18"],
                ["Non-recurring reimbursement", "$1,500 per child"],
                ["Religious exemption", "2025 RFRA (SB 36) — high-risk environment for LGBTQ+ families at religiously affiliated agencies"],
                ["LGBTQ+ status", "Caution required — second-parent adoption available, but 2025 RFRA adds new uncertainty"],
                ["Single parent minimum age", "25 (must also be at least 10 years older than the child)"],
              ].map(([label, value]) => (
                <tr key={label} className="border-t border-stone-400/40 first:border-t-0">
                  <td className="px-5 py-3.5 text-sm font-medium text-ink w-1/3">{label}</td>
                  <td className="px-5 py-3.5 text-sm text-warm-700">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Foster care adoption */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in Georgia</h2>
        <p className="mt-5 text-warm-700">
          Georgia DFCS handles foster care and foster-to-adopt placements statewide. Of the children waiting for adoptive families in Georgia, 78% carry a special needs designation under federal guidelines, which is one of the highest rates in the country. For adoptive families, this means most placements qualify for the maximum federal adoption tax credit regardless of actual expenses paid.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Call (877) 210-KIDS or visit fostergeorgia.com to submit an inquiry.",
            "Attend an information meeting.",
            "Complete IMPACT pre-service training (24 hours).",
            "Undergo a home study, which requires a minimum of 3 caseworker visits on separate days.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Single parent age requirement</h3>
        <p className="mt-4 text-warm-700">
          Georgia requires single prospective adoptive parents to be at least 25 years old and at least 10 years older than the child. Most states set the minimum at 21. If you are a single person under 25, this is a binding statutory barrier, not a caseworker preference. Verify current statute with a Georgia adoption attorney.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Georgia Center for Resources and Support (GACRS)</h3>
        <p className="mt-4 text-warm-700">
          GACRS provides free post-adoption support funded by DFCS. Services include regional Resource Advisors, support groups, and referrals. GACRS served 12,925 people in FY2024. Contact at gacrs.org or (866) 272-7368.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "Cannot exceed the DFCS per diem the child received before adoptive placement. Basic rates vary by age and level of care; specialized rates available for documented significant needs."],
                ["Non-recurring reimbursement", "$1,500 per child — the lowest of the major states surveyed. Rarely covers actual finalization expenses."],
                ["Age 21 extension", "Yes, extends to age 21 (not past the month of the 21st birthday). After age 18: child must still be enrolled in high school. For agreements entered after the child&apos;s 13th birthday: also extends for college or technical college enrollment."],
                ["Medical coverage", "Children receiving adoption assistance retain Medicaid eligibility (PeachCare for Kids or Georgia Medicaid)."],
              ].map(([label, value]) => (
                <tr key={label} className="border-t border-stone-400/40 first:border-t-0">
                  <td className="px-5 py-3.5 text-sm font-medium text-ink w-1/3">{label}</td>
                  <td className="px-5 py-3.5 text-sm text-warm-700">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial benefits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Financial benefits</h2>

        <h3 className="mt-6 font-serif text-2xl tracking-tight text-ink">Georgia state tax deduction</h3>
        <p className="mt-4 text-warm-700">
          Georgia offers a $2,000 per year state income tax deduction for each child adopted from the Georgia foster care system. The deduction continues annually until the child turns 18. This is a deduction from taxable income, not a credit against tax owed, so its actual value depends on your Georgia marginal tax rate (6% in 2026 for most filers). It is narrow in scope: it applies specifically to foster care adoptions in Georgia, not to private domestic or international adoptions.
        </p>

        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Federal credit reminder</p>
          <p className="mt-1 text-sm text-warm-700">
            Because 78% of Georgia waiting children have a special needs designation, most foster adoptions qualify for the full federal adoption tax credit regardless of what you actually spent on the adoption. This is the most significant financial benefit for most Georgia foster adoptive families. See the{" "}
            <Link href="/guides/adoption-tax-credit" className="text-teal-600 hover:text-teal-700">adoption tax credit guide</Link>{" "}
            for current figures.
          </p>
        </div>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          For agency adoptions, a birth mother may sign a surrender no sooner than 24 hours after birth, which is a shorter mandatory waiting period than the 72-hour floor used by Illinois, Pennsylvania, and Ohio.
        </p>
        <p className="mt-4 text-warm-700">
          After signing, there is a revocation period of approximately 4 days. Verify the exact current period under O.C.G.A. &sect;19-8-9 with a Georgia adoption attorney, as some sources cite different timeframes and the statute should be read with current case law. After the revocation period closes, consent is irrevocable except on grounds of fraud or duress.
        </p>
        <p className="mt-4 text-warm-700">
          HB 5 significantly changed Ohio&rsquo;s allowed birth parent expense disbursement in 2025; Georgia&rsquo;s equivalent provision did not change in 2025. Georgia had no major 2025 adoption process reform comparable to Ohio&rsquo;s or Illinois&rsquo;s KIND Act.
        </p>

        {/* 2025 OBC reform */}
        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">2025 original birth certificate access</h3>
        <p className="mt-4 text-warm-700">
          In 2025, Georgia reformed access to original birth certificates for adult adoptees after 64 years of restriction. Adult adoptees can now request their original birth certificate directly from the Georgia Department of Public Health for approximately $25. No court order is required. This is a major change for adoptees seeking biological family information or medical history.
        </p>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          Married same-sex couples can adopt jointly in Georgia. Single LGBTQ+ individuals can legally adopt. Unlike Ohio, Georgia courts do permit second-parent adoption for unmarried same-sex couples, which is a meaningful legal protection.
        </p>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">2025 RFRA (SB 36) — real risk at religiously affiliated agencies</p>
          <p className="mt-1 text-sm text-amber-700">
            Georgia passed a broad Religious Freedom Restoration Act in April 2025. It is not adoption-specific, but critics argue it provides legal grounds for religiously affiliated agencies to refuse LGBTQ+ families. The effect on adoption agencies is still being litigated. If you are an LGBTQ+ family, privately affiliated religious agencies in Georgia carry meaningful uncertainty that did not exist before 2025. State-run DFCS placements and secular agencies are not affected by this law. Georgia Equality (georgiaequality.org) tracks developments in parental rights for LGBTQ+ families in Georgia.
          </p>
        </div>

        {/* Key agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Key agencies</h2>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "An Open Door Adoption Agency",
              url: "opendooradoption.org",
              note: "Thomasville; Georgia&apos;s largest private domestic adoption agency; long-standing statewide presence.",
            },
            {
              name: "Bethany Christian Services Georgia",
              url: "bethany.org",
              note: "Domestic infant and foster care adoption. Faith-based; LGBTQ+ families should confirm current placement policies before proceeding, particularly given the 2025 RFRA.",
            },
            {
              name: "GCAC of Georgia",
              url: "gcacofgeorgia.com",
              note: "Georgia Center for Adoption Counseling; domestic infant adoption services.",
            },
            {
              name: "American Adoptions of Georgia",
              url: "americanadoptionsofgeorgia.com",
              note: "National network with Georgia-specific domestic infant adoption operations.",
            },
          ].map(({ name, url, note }) => (
            <div key={name} className="rounded-lg border border-stone-400/40 px-5 py-4">
              <p className="font-medium text-ink">{name}</p>
              <p className="mt-0.5 text-sm text-teal-600">{url}</p>
              <p className="mt-1.5 text-sm text-warm-700">{note}</p>
            </div>
          ))}
        </div>

        {/* Related guides */}
        <h2 className="mt-14 font-serif text-2xl tracking-tight text-ink">Related guides</h2>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <Link href="/guides/how-foster-to-adopt-works" className="font-medium text-teal-600 hover:text-teal-700">How foster-to-adopt works &rarr;</Link>
          <Link href="/guides/home-study" className="font-medium text-teal-600 hover:text-teal-700">The home study &rarr;</Link>
          <Link href="/guides/adoption-tax-credit" className="font-medium text-teal-600 hover:text-teal-700">Adoption tax credit &rarr;</Link>
          <Link href="/guides/how-much-does-adoption-cost" className="font-medium text-teal-600 hover:text-teal-700">How much adoption costs &rarr;</Link>
          <Link href="/guides/adoption-timelines" className="font-medium text-teal-600 hover:text-teal-700">Adoption timelines &rarr;</Link>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm text-warm-700">
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in Georgia before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-georgia-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
