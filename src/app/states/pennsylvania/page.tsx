import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in Pennsylvania · Adoption Roadmap",
  description:
    "Pennsylvania foster care adoption through SWAN, subsidy rates, 30-day revocation window, tuition waiver for foster adoptees, LGBTQ+ status, and top agencies.",
};

export default function PennsylvaniaPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Pennsylvania</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in Pennsylvania
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Pennsylvania runs adoption through 67 county Children and Youth agencies rather than a single state office, which produces significant variation in subsidy amounts, timelines, and caseworker responsiveness depending on where you live. The statewide SWAN network connects families to participating agencies and provides free post-adoption services to all adoptive families, regardless of how they adopted.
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
                ["State agency", "PA Dept. of Human Services, Office of Children, Youth and Families (OCYF)"],
                ["SWAN Helpline", "(800) 585-7926"],
                ["Website", "pa.gov/agencies/dhs/resources/adopt-pa-kids"],
                ["Subsidy range", "Approx. $400–$900/month; negotiated by county, capped at county foster care rate"],
                ["State tax benefit", "None currently enacted (HB 2195 proposed in 2025–26 session, not law as of 2026)"],
                ["Religious exemption", "No formal statute; low-to-moderate risk environment"],
                ["LGBTQ+ status", "Moderate — joint adoption for married couples; county variation is significant"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in Pennsylvania</h2>
        <p className="mt-5 text-warm-700">
          Approximately 3,000 children in Pennsylvania are waiting for adoptive families. The county-based structure means your county&rsquo;s Children and Youth Services (CYA) office is your primary contact for the process, funding, and placement decisions. The SWAN network (Statewide Adoption and Permanency Network) was created specifically to help families find participating agencies statewide and to smooth out some of the county-to-county inconsistency.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Call the SWAN Helpline at (800) 585-SWAN to be connected with a participating agency, or contact your county CYA directly.",
            "Attend an orientation session.",
            "Complete a Family Profile and full home study.",
            "Pass all three required clearances: PA State Police criminal background check, PA Child Abuse History Clearance (ChildLine), and FBI fingerprint check. These are required annually.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">SWAN post-adoption services</h3>
        <p className="mt-4 text-warm-700">
          SWAN provides free post-adoption services to all Pennsylvania adoptive families, including those who adopted through private agencies or internationally. Services include case advocacy, respite, and support groups (structured as 6-month programs). Call (800) 585-7926 to enroll. This is one of the stronger state-funded post-adoption systems in the country.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "Negotiated with county CYA; capped at county foster care maintenance rate. Typical range $400–$900/month depending on county and child's needs."],
                ["Non-recurring reimbursement", "$2,000 per adoption episode"],
                ["Age 21 extension", "Yes — with conditions (55 Pa. Code Chapter 3140): secondary education, post-secondary enrollment, employment program, 80+ hrs/month employment, or documented disability."],
                ["Medical coverage", "Children receiving adoption assistance retain Medical Assistance (Medicaid) eligibility."],
                ["Fostering Independence Tuition Waiver", "Act 16 of 2019: tuition and fee waiver at PA colleges and universities for foster care alumni, including adoptees from foster care. Apply through PHEAA by May 1."],
              ].map(([label, value]) => (
                <tr key={label} className="border-t border-stone-400/40 first:border-t-0">
                  <td className="px-5 py-3.5 text-sm font-medium text-ink w-1/3">{label}</td>
                  <td className="px-5 py-3.5 text-sm text-warm-700">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-warm-700">
          The county-negotiated structure is a real source of variation. Families adopting through counties with higher foster care rates start from a higher ceiling. If you are in a low-rate county and believe your child has needs that justify a higher payment, you can request a reassessment and document medical or behavioral needs specifically.
        </p>

        {/* Financial benefits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Financial benefits</h2>
        <p className="mt-5 text-warm-700">
          Pennsylvania has no state-level adoption tax credit. HB 2195, introduced in the 2025&ndash;2026 legislative session, proposes one, but it has not passed as of 2026.
        </p>
        <p className="mt-4 text-warm-700">
          The state employee parental leave benefit is worth noting: 8 weeks of paid parental leave for adoption or foster placement (which counts toward the federal FMLA 12-week entitlement). Eligible after 12 continuous months of employment and 1,250 hours. Leave must begin within 180 days of placement.
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Federal credit reminder</p>
          <p className="mt-1 text-sm text-warm-700">
            Most Pennsylvania foster adoptions qualify for the federal special needs designation, giving you the full federal adoption tax credit regardless of actual expenses. See the{" "}
            <Link href="/guides/adoption-tax-credit" className="text-teal-600 hover:text-teal-700">adoption tax credit guide</Link>{" "}
            for current figures.
          </p>
        </div>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          Under 23 Pa.C.S. &sect;2711, birth mothers cannot sign consent until at least 72 hours after birth.
        </p>
        <p className="mt-4 text-warm-700">
          After signing, there is a 30-day revocation window measured from the later of (a) the child&rsquo;s birth or (b) the execution of consent. This is one of the longer revocation windows in the country. Birth fathers have the same 30-day window from birth or signing, whichever is later. After the window closes, consent is irrevocable; challenges on grounds of fraud or duress must be filed within 60 days of birth or consent execution.
        </p>
        <p className="mt-4 text-warm-700">
          The practical consequence: adoptive families in Pennsylvania domestic infant placements carry more uncertainty for longer than in states with shorter or no revocation windows. This is not a reason to avoid the state, but it is worth understanding before a match.
        </p>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          Married same-sex couples can adopt jointly in Pennsylvania. Single LGBTQ+ individuals can adopt. Pennsylvania has no comprehensive statewide non-discrimination law specifically covering adoption services, which creates space for individual agency or county variation. In 2025, the Pennsylvania Supreme Court affirmed equal parental rights for same-sex couples in certain parentage contexts, which is a positive development for legal parent establishment.
        </p>
        <p className="mt-4 text-warm-700">
          The 2021 U.S. Supreme Court ruling in Fulton v. City of Philadelphia addressed Catholic Social Services on narrow contract grounds, but Pennsylvania state law contains no religious exemption statute for adoption agencies. The risk level is lower than in states with explicit RFRA-based exemptions, but individual agencies may still differ in how actively they serve LGBTQ+ families. Confirm directly with any agency you are considering.
        </p>

        {/* Key agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Key agencies</h2>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "Diakon Adoption and Foster Care",
              url: "diakonafc.org",
              note: "Also administers the SWAN helpline statewide. One of the most active foster care and domestic adoption agencies in Pennsylvania.",
            },
            {
              name: "Bethany Christian Services",
              url: "bethany.org",
              note: "Domestic infant and foster care adoption across multiple Pennsylvania offices. Faith-based; confirm current placement policies if you are an LGBTQ+ family.",
            },
            {
              name: "Adoptions From the Heart",
              url: "adoptionsfromtheheart.org",
              note: "Domestic infant adoption; headquartered in Pennsylvania with offices in several Mid-Atlantic states.",
            },
            {
              name: "Madison Adoption Associates",
              url: "madisonadoption.org",
              note: "Domestic infant and international adoption; Pennsylvania-based with a focus on relationship-centered placements.",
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
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in Pennsylvania before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-pennsylvania-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
