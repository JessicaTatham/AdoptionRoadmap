import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in Ohio · Adoption Roadmap",
  description:
    "Ohio's adoption grant program ($10,000–$20,000), PASSS services, HB 5 modernization, subsidy rates, LGBTQ+ status, and top agencies — what you need to know before starting.",
};

export default function OhioPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Ohio</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in Ohio
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Ohio replaced its state adoption tax credit in 2022 with a direct cash grant program that pays $10,000 to $20,000 per adoption, depending on circumstances. That grant is the most distinctive feature of Ohio&rsquo;s adoption landscape and deserves careful attention. The March 2025 HB 5 Adoption Modernization Act also made the most significant changes to Ohio adoption procedure in years.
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
                ["State agency", "Ohio Department of Children and Youth (DCY)"],
                ["Phone / portal", "fosterandadopt.dcy.ohio.gov | OhioKAN: (844) OhioKAN"],
                ["County agencies", "88 Public Children Services Agencies (PCSAs)"],
                ["Subsidy range", "Avg. approx. $414/month; negotiated by county, capped at pre-adoptive foster care rate"],
                ["Adoption grant", "$10,000–$20,000 one-time cash grant (PASSS); apply within 1 year of finalization"],
                ["State tax credit", "Repealed effective December 31, 2022 — the grant is the replacement"],
                ["Religious exemption", "No formal statute; functionally permissive environment"],
                ["LGBTQ+ status", "Mixed — married couples can adopt jointly; no second-parent adoption for unmarried couples"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in Ohio</h2>
        <p className="mt-5 text-warm-700">
          Ohio administers foster care adoption through 88 county Public Children Services Agencies, which means the quality of caseworker support, subsidy negotiation, and matching varies county to county. Ohio Department of Children and Youth sets statewide policy and maintains the online portal, but your county PCSA is the operative decision-maker.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Visit fosterandadopt.dcy.ohio.gov and submit an inquiry.",
            "Contact your county PCSA or a licensed private agency directly.",
            "Attend orientation.",
            "Complete pre-service training.",
            "Complete a home study.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">HB 5 Adoption Modernization Act (March 20, 2025)</h3>
        <p className="mt-4 text-warm-700">
          Effective March 20, 2025, Ohio&rsquo;s HB 5 made the most significant statutory changes to Ohio adoption law in years. Key changes:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Expanded categories of eligible adopters.",
            "Time a child spent in a kinship home now counts toward the 6-month pre-adoption placement requirement.",
            "Increased the allowed disbursement of birth mother expenses from $3,000 to $6,000, through day 60 post-birth.",
            "Modified consent requirements.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "County-negotiated; capped at pre-adoptive foster care rate. Ohio average approx. $414/month, significantly below the Ohio foster care average of ~$870/month."],
                ["Non-recurring reimbursement", "$2,000 per child"],
                ["Age 21 extension", "Narrow — only for youth with a mental or physical disability pre-dating adoption, or from the pre-adoptive background. Does NOT extend for educational participation alone."],
                ["PASSS services", "Up to $10,000–$15,000 per year in services (therapy, counseling, respite, medical equipment, etc.) for ALL Ohio adoptive families. No special needs diagnosis required. Apply through OhioKAN."],
              ].map(([label, value]) => (
                <tr key={label} className="border-t border-stone-400/40 first:border-t-0">
                  <td className="px-5 py-3.5 text-sm font-medium text-ink w-1/3">{label}</td>
                  <td className="px-5 py-3.5 text-sm text-warm-700">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">Subsidy negotiation matters here</p>
          <p className="mt-1 text-sm text-amber-700">
            Ohio&rsquo;s average subsidy ($414/month) is structurally depressed because counties have an incentive to negotiate low agreements. Document your child&rsquo;s needs specifically and negotiate assertively before signing the adoption assistance agreement. You can request a reassessment post-finalization if circumstances change.
          </p>
        </div>

        {/* Financial benefits — Grant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Financial benefits</h2>

        <h3 className="mt-6 font-serif text-2xl tracking-tight text-ink">Ohio Adoption Grant (PASSS Program)</h3>
        <p className="mt-4 text-warm-700">
          This is nationally distinctive. Ohio offers a one-time cash grant for adoptions finalized on or after January 1, 2023:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "$10,000 for any eligible adoptive parent (stepparent adoptions excluded).",
            "$15,000 if the applicant was a certified foster caregiver for the child before adoption.",
            "$20,000 if the child has a documented special needs diagnosis.",
            "Additional $2,500 if the adopted child attends a qualifying Ohio college or university.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          The grant is funded at $34 million per state fiscal year (doubled by the Ohio Senate). It has twice exhausted ahead of schedule. Apply at fosterandadopt.dcy.ohio.gov/adoption/grant within one year of finalization. Do not wait.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">State tax credit</h3>
        <p className="mt-4 text-warm-700">
          Ohio&rsquo;s state adoption tax credit was repealed effective December 31, 2022 (Am. Sub. H.B. 45). There is no state income tax credit for adoptions finalized after that date. The grant program above is the replacement benefit.
        </p>

        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Federal credit reminder</p>
          <p className="mt-1 text-sm text-warm-700">
            Most Ohio foster adoptions qualify for the federal special needs designation, giving you the full federal adoption tax credit regardless of actual expenses. This stacks on top of the Ohio grant. See the{" "}
            <Link href="/guides/adoption-tax-credit" className="text-teal-600 hover:text-teal-700">adoption tax credit guide</Link>{" "}
            for current figures.
          </p>
        </div>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          Consent cannot be signed until 72 hours after birth. After signing, there is a 72-hour revocation window measured from the time of signing, not from birth. Once that window closes, consent is irrevocable. A challenge on best-interest grounds must be filed before an interlocutory order or before the final decree is entered.
        </p>
        <p className="mt-4 text-warm-700">
          HB 5 (effective March 2025) increased the allowed birth mother expense disbursement to $6,000 through day 60 post-birth, up from the previous $3,000 limit. This aligns Ohio more closely with other states and gives agencies more flexibility in supporting birth mothers during the decision period.
        </p>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          Married same-sex couples can adopt jointly in Ohio. Single LGBTQ+ individuals can adopt. Ohio does not permit second-parent adoption for unmarried couples, which is a structural limitation not shared by states like Illinois or California. If you are an unmarried same-sex couple, you would need to marry before pursuing a joint adoption, or one partner would adopt as a single parent.
        </p>
        <p className="mt-4 text-warm-700">
          Ohio law does not have an explicit religious exemption statute, but there is no comprehensive state-level non-discrimination protection for LGBTQ+ families in adoption services either. The functional environment is permissive, meaning agencies may decline to serve LGBTQ+ families without clear legal consequence. Consult an Ohio LGBTQ+ family law attorney before beginning if this is a concern for your family. The HB 5 Adoption Modernization Act expanded eligible adopter categories but did not address second-parent adoption for unmarried couples.
        </p>

        {/* Key agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Key agencies</h2>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "Building Blocks Adoption Service",
              url: "bbas.org",
              note: "Columbus-based; domestic infant and foster care adoption; one of Ohio&apos;s well-established licensed private agencies.",
            },
            {
              name: "Adoption by Gentle Care",
              url: "gentlecareohio.com",
              note: "Domestic infant adoption focused; serves Ohio birth and adoptive families.",
            },
            {
              name: "Caring for Kids",
              url: "cfkadopt.org",
              note: "Foster care and domestic adoption services throughout Ohio.",
            },
            {
              name: "American Adoptions of Ohio",
              url: "americanadoptionsofohio.com",
              note: "National network with Ohio-specific domestic infant adoption operations.",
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
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in Ohio before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-ohio-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
