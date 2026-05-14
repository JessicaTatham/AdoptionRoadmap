import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in California · Adoption Roadmap",
  description:
    "California's foster care adoption process, subsidy rates, independent adoption rules, LGBTQ+ protections, and top agencies — what you need to know before starting.",
};

export default function CaliforniaPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">California</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in California
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            California administers adoption through 58 counties rather than a single state office, which means procedures, timelines, and subsidy rates vary more than in most states. It is also one of the few states that permits independent adoption, allowing birth parents and adoptive families to connect without an agency.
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
                ["State agency", "California Department of Social Services (CDSS)"],
                ["Phone", "(916) 651-8089"],
                ["Website", "cdss.ca.gov/inforesources/adoptions"],
                ["Subsidy range", "Negotiated by county; no fixed statewide rate"],
                ["State tax benefit", "50% of qualified expenses, up to $2,500 per child (nonrefundable)"],
                ["Religious exemption", "None — explicitly prohibited by the Foster Care Non-Discrimination Act"],
                ["LGBTQ+ status", "Excellent — among the strongest protections in the country"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in California</h2>
        <p className="mt-5 text-warm-700">
          The California Department of Social Services sets overall policy, but your actual experience is shaped almost entirely by your county. Los Angeles County alone has a larger foster care population than most states. Each county operates its own Resource Family Approval (RFA) process, which replaced the older foster parent licensing and adoptive home study with a single unified assessment covering both roles.
        </p>
        <p className="mt-4 text-warm-700">
          To start, contact your county RFA office directly or work through a licensed Foster Family Agency (FFA). Both paths lead through the same approval process. You can also use CDSS&rsquo;s Adoption Exchange to view waiting children.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">The approval process</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Attend an orientation (required before application)",
            "Complete 18 hours of pre-approval training",
            "Submit the RFA application (RFA 01) and psychosocial assessment (RFA 03)",
            "Pass criminal background checks (Live Scan fingerprinting) for all household members over 18",
            "Provide clearances for prior child welfare involvement",
            "Complete CPR and first aid certification",
            "Pass a home environment assessment",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          RFA approval typically takes 3 to 6 months, though counties with heavier caseloads run longer. Once approved, you can be matched with a waiting child directly through your county or through the state&rsquo;s photolisting.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Subsidy details</h3>
        <p className="mt-4 text-warm-700">
          California does not set a fixed statewide subsidy rate. Each county negotiates with individual families, using the foster care board rate as a floor. For children with higher needs, a Special Care Increment (SCI) can be added above the base rate. Rates increase annually on July 1 through the California Necessities Index (CNI), an inflation-linked adjustment.
        </p>
        <p className="mt-4 text-warm-700">
          One number that stands out: the non-recurring adoption reimbursement is $400 per child. That figure covers one-time costs like court filing fees and travel. It is among the lowest in the country and rarely covers actual expenses, so plan accordingly.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "Negotiated by county; no fixed statewide rate; SCI available for higher needs"],
                ["Annual adjustment", "July 1 COLA via California Necessities Index (CNI)"],
                ["Age 21 extension", "Yes, with conditions: secondary education, post-secondary enrollment, 80+ hours/month employment, or disability"],
                ["Non-recurring reimbursement", "$400 per child"],
                ["Medi-Cal", "Children receiving adoption assistance retain Medi-Cal eligibility"],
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
          The age 21 extension is meaningful in practice. A youth who is in school or working 80 or more hours per month can continue receiving subsidy payments well past the federal baseline of 18, though the family must proactively request this and document the qualifying condition annually.
        </p>

        {/* Financial benefits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Financial benefits</h2>
        <p className="mt-5 text-warm-700">
          California offers a state adoption tax credit under Revenue and Taxation Code section 17052.25. The credit is 50% of qualified adoption expenses, capped at $2,500 per child per year. It is nonrefundable, meaning it reduces your California tax liability but does not generate a cash refund if it exceeds what you owe. The federal adoption tax credit (up to $17,670 in 2026, partially refundable since 2025) stacks on top of this.
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Federal credit reminder</p>
          <p className="mt-1 text-sm text-warm-700">
            Most California foster adoptions qualify for the federal special needs designation, giving you the full $17,670 credit (2026) regardless of actual expenses. Up to $5,120 of that is refundable in 2026. See the{" "}
            <Link href="/guides/adoption-tax-credit" className="text-teal-600 hover:text-teal-700">adoption tax credit guide</Link>{" "}
            for details.
          </p>
        </div>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          California is one of a small number of states where independent (non-agency) adoption is legal. A birth parent and adoptive family can locate each other and complete an adoption with an attorney, without going through a licensed agency at any point. This gives both parties more control over the process but removes the agency&rsquo;s screening, counseling, and matching infrastructure.
        </p>
        <p className="mt-4 text-warm-700">
          On consent: there is no mandatory waiting period before a birth parent may sign a relinquishment after the birth. Most states require 48 to 72 hours; California imposes no such floor. The default revocation window after signing is 30 days. However, a birth parent may sign a waiver of the revocation right, making the consent immediately irrevocable at signing. When that waiver is signed, there is no period during which the birth parent can change their mind.
        </p>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">What this means for adoptive families</p>
          <p className="mt-1 text-sm text-amber-700">
            The immediate irrevocability option can provide certainty earlier than in most states. But the absence of a mandatory post-birth waiting period means a birth parent can sign while still in the hospital and under significant pressure. Reputable agencies and adoption attorneys in California counsel birth parents to wait. Confirm your agency&rsquo;s or attorney&rsquo;s approach to this before signing any agreement.
          </p>
        </div>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          California has the most explicit statutory protections for LGBTQ+ adoptive families of any state. The Foster Care Non-Discrimination Act (Welfare and Institutions Code section 16013) prohibits any placement agency receiving state funds from discriminating on the basis of sexual orientation or gender identity. No agency may refuse an LGBTQ+ family on religious or other grounds. There are no exemptions.
        </p>
        <p className="mt-4 text-warm-700">
          Since 2014, California birth certificates have offered gender-neutral &ldquo;parent&rdquo; designations in addition to &ldquo;mother&rdquo; and &ldquo;father.&rdquo; Second-parent adoptions for unmarried couples are well-established under California law and are handled routinely by family law attorneys across the state. The overall climate for LGBTQ+ adoptive families is as favorable here as anywhere in the country.
        </p>

        {/* Agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Agencies</h2>
        <p className="mt-5 text-warm-700">
          California has hundreds of licensed adoption agencies and Foster Family Agencies. The following are among the larger or more frequently referenced programs:
        </p>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "American Adoptions of California",
              url: "americanadoptionsofcalifornia.com",
              note: "Domestic infant adoption; national network with California-specific operations.",
            },
            {
              name: "AdoptHelp",
              url: "adopthelp.com",
              note: "Domestic infant adoption; independent adoption facilitation and agency services.",
            },
            {
              name: "Aspiranet",
              url: "aspiranet.org",
              note: "Foster care and foster-to-adopt services across multiple California counties.",
            },
            {
              name: "Family Connections Christian Adoptions",
              url: "fcadoptions.org",
              note: "Faith-based domestic infant and foster care adoption; review their placement policies before applying.",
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
          <Link href="/guides/how-foster-to-adopt-works" className="font-medium text-teal-600 hover:text-teal-700">How foster-to-adopt works →</Link>
          <Link href="/guides/home-study" className="font-medium text-teal-600 hover:text-teal-700">The home study →</Link>
          <Link href="/guides/adoption-tax-credit" className="font-medium text-teal-600 hover:text-teal-700">Adoption tax credit →</Link>
          <Link href="/guides/how-much-does-adoption-cost" className="font-medium text-teal-600 hover:text-teal-700">How much adoption costs →</Link>
          <Link href="/guides/adoption-timelines" className="font-medium text-teal-600 hover:text-teal-700">Adoption timelines →</Link>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm text-warm-700">
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in California before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-california-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
