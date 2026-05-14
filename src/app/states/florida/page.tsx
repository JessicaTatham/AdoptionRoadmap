import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in Florida · Adoption Roadmap",
  description:
    "Florida foster care adoption, subsidy rates, the $25,000 state employee benefit, near-irrevocable infant consent, and top agencies — what to know before starting.",
};

export default function FloridaPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Florida</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in Florida
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Florida stands out for two things most adoptive families don&rsquo;t expect: one of the most generous state employee adoption benefit programs in the country (up to $25,000), and one of the strictest domestic infant consent frameworks (near-irrevocable at signing for children under six months). Both matter significantly depending on your path.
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
                ["State agency", "Florida DCF — myflfamilies.com"],
                ["Unified hub", "adoptflorida.org (launched February 2025)"],
                ["Adoption Information Center", "(800) 962-3678"],
                ["Subsidy range", "~$417/month to ~$570–685/month; 2025 COLA added ~$70/month for ages 13–21"],
                ["Non-recurring reimbursement", "$1,000 per child"],
                ["State tax benefit", "None (no state income tax)"],
                ["State employee benefit", "Up to $25,000 for difficult-to-place children; $10,000 for others"],
                ["Religious exemption", "No explicit law; no explicit protection for LGBTQ+ families either"],
                ["LGBTQ+ status", "Improving; climate varies significantly by region"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in Florida</h2>
        <p className="mt-5 text-warm-700">
          Florida uses a Community-Based Care (CBC) model, meaning the state has contracted with regional lead agencies to manage foster care and adoption in each area rather than running the system centrally. In practice, this means your experience is shaped significantly by which CBC lead agency operates in your county. Some are excellent; others have longer timelines and heavier caseloads.
        </p>
        <p className="mt-4 text-warm-700">
          In February 2025, Florida launched adoptflorida.org as a unified entry point for prospective adoptive families. The site connects you to an Adoption Specialist within seven business days and replaced an older, more fragmented intake process. The site also offers post-adoption support through &ldquo;Hope Navigators,&rdquo; a new role designed to help families after finalization.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Call (800) 96-ADOPT or visit adoptflorida.org to connect with an Adoption Specialist",
            "Attend an orientation session",
            "Complete MAPP or PRIDE pre-service training (30 or more hours)",
            "Submit a home study application",
            "Pass criminal background and child abuse registry checks for all household members",
            "Complete CPR and first aid certification",
            "Allow 90 days minimum of post-placement supervision before finalization",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Subsidy details</h3>
        <p className="mt-4 text-warm-700">
          Florida&rsquo;s base subsidy starts at approximately $417 per month and is negotiable up to 100% of the applicable foster care board rate, which runs from roughly $570 to $685 per month for a standard placement. In 2025, the state added a COLA adjustment of approximately $70 per month for children and youth aged 13 to 21. The non-recurring reimbursement is $1,000 per child.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "~$417/month to ~$570–685/month; negotiable to 100% of board rate"],
                ["Non-recurring reimbursement", "$1,000 per child"],
                ["Age 21 extension", "Yes, under Florida Statute §409.166, for youth aged 14–17 at adoption completing secondary education or equivalent"],
                ["Medicaid", "Florida Medicaid continues for children receiving adoption assistance"],
                ["Florida Tuition Waiver", "Full tuition and fee exemption at Florida public colleges/universities for adults adopted from DCF after May 5, 1997, until age 28"],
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
          The Florida Tuition Waiver is underused and undersold. Any adult who was adopted from DCF after May 5, 1997, and was not yet 18 at adoption, can attend any Florida public college or university tuition- and fee-free until age 28. This applies even if the adoptive parents no longer have legal responsibility for the adult. For families adopting older youth, this is one of the most valuable benefits Florida offers.
        </p>

        {/* Financial benefits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Financial benefits</h2>
        <p className="mt-5 text-warm-700">
          Florida has no state income tax, so there is no state adoption tax credit. What Florida does have is a statutory employee adoption benefit that is among the most generous in the country.
        </p>
        <div className="mt-5 rounded-lg border border-teal-200 bg-teal-50 px-5 py-4">
          <p className="font-medium text-teal-800">The Florida state employee adoption benefit</p>
          <p className="mt-2 text-sm text-teal-700">
            State employees, school district employees, veterans, law enforcement officers, and health care practitioners who adopt a child through DCF can receive up to $25,000 for a child designated as &ldquo;difficult to place,&rdquo; and $10,000 for other adoptions. Annual open enrollment runs from the first business day of January through the last business day of March. Request Form CF-FSP 5327 from your agency or HR office. This benefit is statutory, not discretionary.
          </p>
        </div>
        <p className="mt-4 text-warm-700">
          The federal adoption tax credit (up to $17,670 in 2026, partially refundable) also applies to Florida adoptive families. For foster adoptions, the special needs designation typically allows the full credit regardless of actual expenses.
        </p>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          Florida&rsquo;s domestic infant consent rules are governed by Florida Statute section 63.082. The birth mother may not sign consent until 48 hours after birth or the day of hospital discharge, whichever occurs first. This is a firmer floor than many states, but the rule that follows it is the most distinctive part of Florida law.
        </p>
        <p className="mt-4 text-warm-700">
          For infants under six months of age: once the birth mother signs consent, it is not revocable absent proof of fraud or duress. There is no change-of-mind period. This is one of the strictest frameworks in the country, and it is a meaningful difference from states with 10-, 30-, or 45-day revocation windows. The rationale is finality for the child, but it places significant weight on the moment of signing.
        </p>
        <p className="mt-4 text-warm-700">
          For children six months of age or older: the birth parent has three business days to revoke consent after signing.
        </p>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">What near-irrevocable consent means in practice</p>
          <p className="mt-1 text-sm text-amber-700">
            Because consent becomes final at signing (absent fraud or duress), counseling before and during the consent process carries enormous weight. Florida law and reputable agency practice require independent legal counsel for the birth mother before she signs. If you are matching independently, confirm that the birth mother has access to separate legal counsel before the hospital discharge. Coercion or undue pressure that could later be argued as fraud or duress creates legal vulnerability for the adoption.
          </p>
        </div>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          Florida banned gay adoption by statute in 1977. That ban was struck down by courts in 2010 and repealed by the legislature in 2015. DCF does not ask about sexual orientation during the approval process, and there is no statewide law permitting agencies to refuse LGBTQ+ families on religious grounds.
        </p>
        <p className="mt-4 text-warm-700">
          There is also no statewide non-discrimination protection for LGBTQ+ adoptive families. Private agencies can set their own placement criteria. The practical experience varies significantly by region: South Florida (Miami-Dade, Broward, Palm Beach counties) is broadly welcoming, with several agencies explicitly affirming LGBTQ+ families. Rural North Florida presents a more uneven environment. For families in central or northern Florida, ask explicitly about agency policy before paying application fees.
        </p>

        {/* Agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Agencies</h2>
        <p className="mt-5 text-warm-700">
          Florida has dozens of licensed adoption agencies. These four are among the most established:
        </p>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "Adoption by Shepherd Care",
              url: "adoptabsc.org",
              note: "Florida&rsquo;s oldest Florida-based agency, founded 1980; domestic infant and foster care adoption.",
            },
            {
              name: "Heart of Adoptions",
              url: "heartofadoptions.com",
              note: "Domestic infant adoption; based in the Tampa Bay area; known for open adoption work.",
            },
            {
              name: "ACF Adoptions",
              url: "adoptionflorida.org",
              note: "International and domestic adoption; Florida-based; also works with foster care.",
            },
            {
              name: "A Bond of Love Adoption Agency",
              url: "abondoflove.org",
              note: "Domestic infant adoption; smaller agency; Christian-based but serves all families.",
            },
          ].map(({ name, url, note }) => (
            <div key={name} className="rounded-lg border border-stone-400/40 px-5 py-4">
              <p className="font-medium text-ink">{name}</p>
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
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in Florida before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-florida-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
