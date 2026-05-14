import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in Texas · Adoption Roadmap",
  description:
    "Texas foster care adoption, subsidy rates, HB 4730 domestic infant changes, HB 3859 religious exemption law, and top agencies — what to know before starting.",
};

export default function TexasPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Texas</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in Texas
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Texas has more children in foster care than almost any other state, and more children waiting for adoption than most families realize. Two laws define the Texas adoption landscape above all others: HB 3859, which gives licensed agencies broad latitude to refuse families on religious grounds, and HB 4730, which made major changes to domestic infant consent rules starting in 2026.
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
                ["State agency", "Texas DFPS — dfps.texas.gov"],
                ["Adoption hotline", "(800) 233-3405"],
                ["Child listing", "TARE — adoptchildren.org"],
                ["Subsidy range", "~$400/month (basic) to $1,000+/month (complex needs)"],
                ["Non-recurring reimbursement", "$1,200 per child"],
                ["State tax benefit", "None (no state income tax)"],
                ["Religious exemption", "Yes — HB 3859 (2017) is among the broadest in the US"],
                ["LGBTQ+ status", "Mixed; legal but agencies may refuse under HB 3859"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in Texas</h2>
        <p className="mt-5 text-warm-700">
          Texas had more than 27,000 children in foster care and approximately 6,000 children legally available for adoption as of recent counts. DFPS administers the system but contracts heavily with Child Placing Agencies (CPAs) for home studies, training, and placement support. You can work directly with DFPS or choose a licensed CPA, and the path through each has different timelines and support structures.
        </p>
        <p className="mt-4 text-warm-700">
          The TARE website (adoptchildren.org) is a functional child matching database. Many families who complete DFPS or CPA approval use TARE actively to find waiting children rather than waiting for a caseworker to propose a match.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Register for a Foster/Adopt Information Meeting at dfps.texas.gov",
            "Decide whether to work with DFPS directly or choose a licensed CPA",
            "Complete the National Training Development Curriculum (NTDC) — 19 hours, required",
            "Complete Parenting for a Lifetime training",
            "Submit application and supporting documents",
            "Complete a home study (60 to 90 days for most applicants)",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Subsidy details</h3>
        <p className="mt-4 text-warm-700">
          Texas subsidies are negotiated at placement, with the child&rsquo;s documented needs driving the rate. Basic-level children receive approximately $400 per month; moderate-to-high needs run around $545 per month; children with complex medical or behavioral needs can exceed $1,000 per month. The non-recurring reimbursement of $1,200 per child is available once to cover one-time adoption costs like legal fees and court filings.
        </p>
        <p className="mt-4 text-warm-700">
          The age 21 subsidy extension applies only to youth who were 16 or older at the time of adoption, and who meet the Fostering Connections eligibility conditions (secondary education, post-secondary enrollment, employment, or disability). Families who adopt younger children cannot extend past 18 regardless of circumstances.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "Negotiated; ~$400/month basic, ~$545/month moderate-high, $1,000+/month complex"],
                ["Non-recurring reimbursement", "$1,200 per child (one-time)"],
                ["Age 21 extension", "Only for children adopted at 16 or older; Fostering Connections conditions apply"],
                ["Medicaid", "Texas Medicaid continues for children receiving adoption assistance"],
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
          Texas has no state income tax, so there is no state adoption tax credit or deduction to claim. The federal adoption tax credit (up to $17,670 in 2026, with up to $5,120 refundable) is the primary tax benefit available to Texas families. Most Texas foster adoptions qualify for the federal special needs designation, which allows you to claim the full credit regardless of your actual out-of-pocket expenses.
        </p>
        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm text-warm-700">
            See the{" "}
            <Link href="/guides/adoption-tax-credit" className="text-teal-600 hover:text-teal-700">federal adoption tax credit guide</Link>{" "}
            for how the special needs designation works, how the refundable portion applies, and what to document.
          </p>
        </div>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          HB 4730 (effective September 1, 2025, applying to relinquishments signed on or after March 1, 2026) is the most significant change to Texas domestic infant adoption law in years. The law extends the post-birth waiting period and removes the option to make a relinquishment irrevocable at signing. All relinquishments now carry a revocation window.
        </p>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">HB 4730 is new — agencies and attorneys are still adjusting</p>
          <p className="mt-1 text-sm text-amber-700">
            The previous default was a 10-day revocation period, with the option for birth parents to make consent irrevocable immediately. That option is gone under HB 4730. The law is recent enough that individual agency policies and attorney practices may not yet reflect it consistently. Confirm current procedures directly with a licensed Texas adoption attorney before placing matching advertisements or signing any agreement.
          </p>
        </div>

        {/* HB 3859 religious exemption */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">HB 3859 and the religious exemption</h2>
        <p className="mt-5 text-warm-700">
          Texas HB 3859 (2017), codified at Texas Human Resources Code section 45.004, gives any child welfare service provider with a religious objection the right to refuse to place a child with any prospective family that conflicts with their sincerely held religious beliefs. The law applies even to providers that receive state funding. If a CPA refuses you, they are required to refer you elsewhere but are not required to help you find a willing provider.
        </p>
        <p className="mt-4 text-warm-700">
          In practice, this law is used most often to refuse LGBTQ+ families, interfaith couples, and divorced individuals. It is the broadest religious refusal law in child welfare in the country. If a CPA refuses you under this law, you can work directly with DFPS (which does not apply the exemption) or find a CPA that does not hold the conflicting belief. Gladney, DePelchin, and Buckner (listed below) have different organizational histories and approaches to this question — ask directly before beginning the process.
        </p>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          Same-sex couples can legally adopt in Texas, and second-parent adoption is available. The practical challenge is HB 3859: many of the largest CPAs in Texas operate from a faith framework that precludes LGBTQ+ placements. LGBTQ+ families who want to work with a CPA rather than DFPS directly should identify a CPA that explicitly welcomes them before beginning training or paying application fees.
        </p>
        <p className="mt-4 text-warm-700">
          Geography matters more in Texas than in most states. Austin, Dallas, and Houston have meaningfully more welcoming environments than rural areas, and the agencies operating in those cities tend to reflect that. If you are in a rural county, working directly with DFPS is often the most predictable path.
        </p>

        {/* Agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Agencies</h2>
        <p className="mt-5 text-warm-700">
          Texas has hundreds of licensed Child Placing Agencies. Below are four of the most prominent:
        </p>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "Gladney Center for Adoption",
              url: "adoptionsbygladney.com",
              note: "Fort Worth; founded 1887; one of the largest domestic infant programs in the country; also handles foster care and international adoption.",
            },
            {
              name: "DePelchin Children's Center",
              url: "depelchin.org",
              note: "Houston; foster care and domestic infant adoption; longstanding community organization.",
            },
            {
              name: "Buckner International",
              url: "buckner.org",
              note: "Faith-based; foster care and domestic adoption programs; statewide presence.",
            },
            {
              name: "Cradle of Life Adoption Agency",
              url: "cradleoflifeadoptionagency.com",
              note: "Domestic infant adoption; smaller agency with individualized approach.",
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
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in Texas before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-texas-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
