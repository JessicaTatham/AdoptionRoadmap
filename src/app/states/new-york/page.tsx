import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in New York · Adoption Roadmap",
  description:
    "New York foster care adoption, 100% subsidy rate policy, the 45-day consent revocation window, second-parent adoption complexity, OBC access, and top agencies.",
};

export default function NewYorkPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">New York</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in New York
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            New York made two significant changes in recent years that prospective adoptive families need to understand: since September 2023, adoption subsidies are set at 100% of the applicable foster care board rate (a major shift from the prior negotiated-lower-rate approach), and since January 2020, adult adoptees can obtain their original pre-adoption birth certificates without restriction. Both changes put New York in a different position than it occupied even five years ago.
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
                ["State agency", "OCFS — ocfs.ny.gov/programs/adoption/"],
                ["State hotline", "1-800-345-KIDS"],
                ["NYC agency", "ACS — (212) 676-WISH"],
                ["Subsidy rate", "100% of foster care board rate since September 2023; metro NYC approximately $900–$1,200+/month"],
                ["Non-recurring reimbursement", "$2,000 per child"],
                ["State tax credit", "None enacted as of 2026 (S4481 proposed 50% up to $10,000 — verify current status)"],
                ["Religious exemption", "None — authorized agencies may not discriminate based on sexual orientation"],
                ["LGBTQ+ status", "Generally good; second-parent adoption for unmarried couples is legal but procedurally burdensome"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in New York</h2>
        <p className="mt-5 text-warm-700">
          New York&rsquo;s foster care and adoption system operates through authorized voluntary agencies as well as the state and city systems directly. In New York City, the Administration for Children&rsquo;s Services (ACS) operates separately from OCFS and at a scale that makes it effectively its own system. Outside the city, county departments of social services handle placements, often in partnership with nonprofit authorized agencies.
        </p>
        <p className="mt-4 text-warm-700">
          One important procedural note: all adoptions in New York must be finalized through an authorized agency. Independent adoption without agency involvement is not permitted in New York, unlike in states such as California.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Call 1-800-345-KIDS (OCFS) or (212) 676-WISH (NYC ACS) to be connected to an authorized agency",
            "Attend an orientation session at the agency",
            "Complete 30 hours of National Training and Development Curriculum (NTDC)",
            "Submit a home study application and undergo background checks",
            "Complete the home study process (2 to 6 months for adoption)",
            "Wait for a match; matching timelines vary considerably by county and agency",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Subsidy details</h3>
        <p className="mt-4 text-warm-700">
          The September 2023 change to 100% of the applicable foster care board rate is significant. Prior to that change, New York subsidies were negotiated and could be set below the foster care rate. Now, the floor is the full foster care rate, meaning families can expect consistent support rather than having to negotiate from a weak position. In the metro New York area, the board rates are among the highest in the country, ranging from approximately $900 to $1,200 or more per month depending on the child&rsquo;s age and level of care.
        </p>
        <p className="mt-4 text-warm-700">
          The age 21 extension in New York is broader than the federal baseline. New York continues subsidies until age 21 regardless of employment or school status, which removes the documentation burden families face in states that require proof of qualifying activities.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "100% of foster care board rate; metro NYC ~$900–$1,200+/month"],
                ["Non-recurring reimbursement", "$2,000 per child (highest of the four states covered here)"],
                ["Age 21 extension", "Yes, broadly — continues to 21 regardless of employment or school status"],
                ["Medicaid", "Medicaid continues for children receiving adoption assistance"],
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
        <p className="mt-5 text-warm-700">
          New York has no enacted state adoption tax credit as of 2026. Senate Bill S4481, introduced in 2025, proposes a state credit of 50% of qualified expenses up to $10,000 per child, but it has not been signed into law. Check current bill status at nysenate.gov before relying on this.
        </p>
        <p className="mt-4 text-warm-700">
          The federal adoption tax credit (up to $17,670 in 2026, with up to $5,120 refundable) applies. Most New York foster adoptions qualify for the special needs designation, allowing the full credit regardless of actual expenses. The $2,000 non-recurring reimbursement is the highest of any state covered here, reducing the bite of one-time legal and court costs.
        </p>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          New York offers two mechanisms for birth parent consent, and they work very differently. Extra-judicial consent (signed before a notary, outside of court) carries a 45-day revocation window. That is one of the longest revocation periods in the country, and it means adoptive families carry meaningful uncertainty for a month and a half after placement. If the birth parent files to revoke within that window, the case does not automatically result in the child returning to the birth parent; a court holds a best-interests hearing. The outcome of that hearing is not predetermined, but the hearing itself takes time and resources.
        </p>
        <p className="mt-4 text-warm-700">
          Judicial consent, signed before a judge, is irrevocable immediately upon signing. This option requires a court appearance during the birth parent&rsquo;s often turbulent post-birth period, and many birth parents are unable or unwilling to arrange it. Agencies that facilitate judicial consent as a standard practice tend to specialize in this and can guide both parties through the logistics.
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Extra-judicial vs. judicial consent at a glance</p>
          <div className="mt-3 overflow-hidden rounded border border-stone-300">
            <table className="w-full">
              <thead className="bg-cream-100 text-left text-xs text-warm-500">
                <tr>
                  <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Type</th>
                  <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Where signed</th>
                  <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Revocable?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-stone-300">
                  <td className="px-4 py-3 text-sm text-ink">Extra-judicial</td>
                  <td className="px-4 py-3 text-sm text-warm-700">Before a notary</td>
                  <td className="px-4 py-3 text-sm text-warm-700">Yes, for 45 days</td>
                </tr>
                <tr className="border-t border-stone-300">
                  <td className="px-4 py-3 text-sm text-ink">Judicial</td>
                  <td className="px-4 py-3 text-sm text-warm-700">Before a judge</td>
                  <td className="px-4 py-3 text-sm text-warm-700">No, irrevocable at signing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          New York prohibits authorized agencies from discriminating based on sexual orientation. The state has strong non-discrimination protections overall, and LGBTQ+ families are generally well-served by the larger agencies, particularly in New York City.
        </p>
        <p className="mt-4 text-warm-700">
          The meaningful challenge in New York for LGBTQ+ families is second-parent adoption for unmarried couples. This legal mechanism is available and courts grant it regularly, but it is procedurally more demanding than in many other states. The process typically costs $5,000 to $7,500 or more in legal fees and takes close to a year to complete. The RAISE Children Act, proposed in 2025, would streamline this significantly, but as of 2026 it has not been enacted. Unmarried couples, both same-sex and different-sex, should factor this cost and timeline into their planning.
        </p>

        {/* OBC access */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Original birth certificate access</h2>
        <p className="mt-5 text-warm-700">
          Since January 15, 2020, any adult adoptee who was born and adopted in New York may obtain their original pre-adoption birth certificate without restriction. No consent from birth parents is required, no intermediary is needed, and no court petition must be filed. This was a landmark shift after decades of restricted access under New York law.
        </p>
        <p className="mt-4 text-warm-700">
          Adult adoptees can request their OBC through the New York State Department of Health. For families adopting newborns today, this means the child will have the right to access their original birth record as an adult, regardless of how the adoption was structured or whether the birth parents consent.
        </p>

        {/* Agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Agencies</h2>
        <p className="mt-5 text-warm-700">
          New York has many authorized adoption agencies. These four are among the most prominent:
        </p>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "Spence-Chapin",
              url: "spence-chapin.org",
              note: "Over 100 years in operation; explicitly LGBTQ+-affirming; domestic infant, foster care, and international adoption.",
            },
            {
              name: "New York Foundling",
              url: "nyfoundling.org",
              note: "Founded 1869; one of New York&rsquo;s oldest children&rsquo;s organizations; foster care and adoption programs across the city.",
            },
            {
              name: "Family Focus Adoptions",
              url: "familyfocusadoption.org",
              note: "Domestic infant and foster care adoption; based in Voorheesville; serves families statewide.",
            },
            {
              name: "New Beginnings Family and Children&rsquo;s Services",
              url: "nbfcs.org",
              note: "Foster care and adoption services in Nassau and Suffolk counties on Long Island.",
            },
          ].map(({ name, url, note }) => (
            <div key={name} className="rounded-lg border border-stone-400/40 px-5 py-4">
              <p className="font-medium text-ink" dangerouslySetInnerHTML={{ __html: name }} />
              <p className="mt-0.5 text-sm text-teal-600">{url}</p>
              <p className="mt-1.5 text-sm text-warm-700" dangerouslySetInnerHTML={{ __html: note }} />
            </div>
          ))}
        </div>

        {/* Related guides */}
        <h2 className="mt-14 font-serif text-2xl tracking-tight text-ink">Related guides</h2>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <Link href="/guides/how-foster-to-adopt-works" className="font-medium text-teal-600 hover:text-teal-700">How foster-to-adopt works →</Link>
          <Link href="/guides/home-study" className="font-medium text-teal-600 hover:text-teal-700">The home study →</Link>
          <Link href="/guides/adoption-tax-credit" className="font-medium text-teal-600 hover:text-teal-700">Adoption tax credit →</Link>
          <Link href="/guides/how-much-does-adoption-cost" className="font-medium text-teal-600 hover:text-teal-700">How much adoption costs →</Link>
          <Link href="/guides/adoption-timelines" className="font-medium text-teal-600 hover:text-teal-700">Adoption timelines →</Link>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm text-warm-700">
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in New York before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-new-york-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
