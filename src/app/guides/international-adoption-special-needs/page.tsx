import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Adopting a child with special needs internationally",
  description:
    "What 'special needs' actually means, which conditions are common in which countries, how to find waiting children, and the preadoption medical review.",
};


const SLUG = "international-adoption-special-needs";
const TITLE = "Special needs adoption internationally";
const SECTION = "Deeper";

export default function InternationalSpecialNeedsPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "international-adoption-special-needs", title: "Special needs adoption internationally", description: metadata?.description as string ?? "", section: "Deeper" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Special needs adoption internationally", url: "https://adoptionroadmap.com/guides/international-adoption-special-needs" }])} />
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
            Adopting a child with special needs internationally
          </h1>
          <p className="mt-6 text-sm text-warm-500">
            8 min read &middot; Last updated May 2026
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            &ldquo;Special needs&rdquo; is one of the most misunderstood terms in
            international adoption. Most families hear it and think of serious
            medical conditions. In practice, the designation is much broader and
            includes many conditions that are minor, correctable, or carry no
            significant impact on daily life. Understanding the classification
            matters because it directly affects referral wait times and, in many
            cases, reduces costs.
          </p>
        </div>

        {/* WHAT SPECIAL NEEDS MEANS */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          What &ldquo;special needs&rdquo; actually means
        </h2>
        <p className="mt-4 text-warm-700">
          A child is classified as special needs under international adoption law if
          any of the following are true: the child is older (typically 5 or above,
          though the threshold varies by country), the child is part of a sibling
          group that must be placed together, or the child has a documented medical
          or developmental condition. That third category spans an enormous range.
        </p>
        <p className="mt-4 text-warm-700">
          The classification matters operationally: children with major special
          needs are referred faster because fewer families are approved for those
          designations. Bulgaria&rsquo;s Down syndrome program produces referrals in
          typically 3&ndash;6 months. Minor correctable needs from India and Colombia
          can come faster than the healthy-child wait in the same country.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-serif text-xl text-ink">
              Minor or correctable conditions
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-warm-700">
              {[
                "Cleft lip or palate",
                "Club foot",
                "Small ventricular septal defect (VSD)",
                "Missing or extra digits",
                "Hepatitis B carrier status",
                "Mild hearing loss in one ear",
                "Strabismus",
                "Minor skin conditions",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-teal-600">&#x2713;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-serif text-xl text-ink">Major conditions</h3>
            <ul className="mt-4 space-y-2 text-sm text-warm-700">
              {[
                "Down syndrome (Trisomy 21)",
                "Congenital heart defects requiring surgery",
                "Cerebral palsy",
                "Spina bifida",
                "Bilateral hearing loss or deafness",
                "Limb differences or amputation",
                "HIV-positive status",
                "Autism spectrum disorder",
                "Fetal alcohol spectrum disorder (FASD)",
                "Hydrocephalus",
                "Intellectual disability",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-warm-500">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* COMMON CONDITIONS BY COUNTRY */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Common conditions by country
        </h2>
        <p className="mt-4 text-warm-700">
          The conditions you will see in referral files vary by country, reflecting
          the local prevalence of certain conditions as well as what each
          country&rsquo;s child welfare system formally documents.
        </p>

        <div className="mt-8 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Country
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Commonly documented conditions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 font-medium text-ink align-top">
                  Bulgaria
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Down syndrome, developmental delay, cerebral palsy, epilepsy,
                  ADHD, autism, fetal alcohol syndrome, hydrocephalus
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink align-top">
                  India
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Cleft lip or palate, club foot, HIV-positive status,
                  developmental delay, hearing or vision impairment, missing
                  limbs, cerebral palsy
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink align-top">
                  Colombia
                </td>
                <td className="px-4 py-3 text-warm-700">
                  Cerebral palsy, Down syndrome, developmental delays, older
                  children (age 8+), sibling groups, FASD in older children
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* HOW TO FIND WAITING CHILDREN */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          How to find waiting children
        </h2>
        <p className="mt-4 text-warm-700">
          Three resources list waiting children with special needs. Using all three
          gives you the broadest view of who is available, though the process of
          pursuing a specific child always runs through a licensed Hague-accredited
          agency.
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-lg border border-stone-400/40 p-5">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif text-xl text-ink">
                Reece&rsquo;s Rainbow
              </h3>
              <span className="shrink-0 text-xs text-warm-500">
                reecesrainbow.org
              </span>
            </div>
            <p className="mt-3 text-sm text-warm-700">
              The most well-known photolisting for Down syndrome and other special
              needs. Reece&rsquo;s Rainbow is not an agency &mdash; it connects
              families to licensed agencies working with specific children.
              Registration is free. Many children listed on Reece&rsquo;s Rainbow
              have accumulated donor funds (called &ldquo;angel funds&rdquo;) that
              transfer to the adoptive family upon matching. Angel funds typically
              range from $2,000 to $15,000 or more for children who have been
              listed for longer periods.
            </p>
            <a
              href="https://reecesrainbow.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-teal-600 hover:text-teal-700"
            >
              Browse Reece&rsquo;s Rainbow &rarr;
            </a>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-5">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif text-xl text-ink">RainbowKids</h3>
              <span className="shrink-0 text-xs text-warm-500">
                rainbowkids.com
              </span>
            </div>
            <p className="mt-3 text-sm text-warm-700">
              The largest and oldest international adoption photolisting, founded in
              1996 with 3,400+ waiting children listed. RainbowKids does not vet
              the agencies that list children there, so verify any agency
              independently against the USCIS Hague-accredited agency list before
              proceeding. Registration is free.
            </p>
            <a
              href="https://rainbowkids.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-teal-600 hover:text-teal-700"
            >
              Browse RainbowKids &rarr;
            </a>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-serif text-xl text-ink">
              Agency waiting child lists
            </h3>
            <p className="mt-3 text-sm text-warm-700">
              Several agencies maintain their own regularly updated lists of waiting
              children. These are typically more current than third-party
              photolistings because the children are already in that agency&rsquo;s
              care. Agencies with active waiting child programs include Holt
              International, CCAI, Gladney, Spence-Chapin, Children&rsquo;s House
              International, and Hopscotch Adoptions. Check each agency&rsquo;s
              website directly.
            </p>
          </div>
        </div>

        {/* THE PREADOPTION MEDICAL REVIEW */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          The preadoption medical review
        </h2>
        <p className="mt-4 text-warm-700">
          When you receive a referral file, get an independent medical review before
          accepting. A physician who specializes in international adoption medicine
          reviews the child&rsquo;s photographs, video (if available), lab results,
          growth measurements, and documented diagnoses, then gives you an objective
          assessment: what the file shows, what appears to be missing, what
          questions to send back, and what the likely prognosis is.
        </p>
        <p className="mt-4 text-warm-700">
          Referral files are almost always incomplete. Conditions are routinely
          underreported, misclassified, or mistranslated. Most families have
          30&ndash;96 hours to decide on a referral, which is why expedited review
          options exist. Do not skip this step to save time or money.
        </p>

        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Clinic
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Standard review
                </th>
                <th className="px-4 py-3 text-left font-medium text-ink">
                  Expedited (1 business day)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  University of Minnesota Adoption Medicine Clinic
                  <br />
                  <a
                    href="https://med.umn.edu/adoption"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-700"
                  >
                    med.umn.edu/adoption
                  </a>
                </td>
                <td className="px-4 py-3 text-warm-700">$550&ndash;$650</td>
                <td className="px-4 py-3 text-warm-700">$800</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Center for Adoption Medicine, UW
                  <br />
                  <a
                    href="https://adoptmed.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-700"
                  >
                    adoptmed.org
                  </a>
                </td>
                <td className="px-4 py-3 text-warm-700">Contact for current fees</td>
                <td className="px-4 py-3 text-warm-700">Available</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  Connecting Kids With Care
                  <br />
                  <a
                    href="https://connectingkidswithcare.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-700"
                  >
                    connectingkidswithcare.org
                  </a>
                </td>
                <td className="px-4 py-3 text-warm-700">Contact for current fees</td>
                <td className="px-4 py-3 text-warm-700">Available</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">
                  UCSF Benioff Pre-Adoption Health Evaluation Service
                </td>
                <td className="px-4 py-3 text-warm-700">Contact for current fees</td>
                <td className="px-4 py-3 text-warm-700">Available</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* HIV-POSITIVE CHILDREN */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          HIV-positive children
        </h2>
        <p className="mt-4 text-warm-700">
          HIV-positive children are adoptable by US families and have been since the
          US removed HIV from the immigration bar in 2010. The medical reality of
          pediatric HIV today is different from what most people expect.
        </p>
        <p className="mt-4 text-warm-700">
          Children who receive antiretroviral therapy (ART) maintain undetectable
          viral loads. The principle of Undetectable = Untransmittable (U=U) is
          established medical consensus: a person with an undetectable viral load
          cannot transmit HIV through normal family contact, including sharing
          meals, bathrooms, or physical affection. Treatment consists of 1&ndash;2
          pills daily with monitoring every 3&ndash;6 months. Life expectancy with
          sustained treatment is now approximately equivalent to the general
          population.
        </p>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Medication costs in practice:</strong>{" "}
          Without insurance, ART runs $2,000&ndash;$4,000 per month. In practice,
          virtually no family pays this. Medicaid covers income-eligible families.
          The Ryan White HIV/AIDS Program fills care gaps. The AIDS Drug Assistance
          Program (ADAP) covers medications in all 50 states. Note: the Trump
          administration&rsquo;s May 2025 budget proposed eliminating Part F of the
          Ryan White program. Confirm current program status before finalizing plans.
        </div>

        <div className="mt-6 rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
          <h3 className="font-serif text-xl text-ink">
            Agencies with active HIV programs
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-warm-700">
            <li>
              <strong className="text-ink">Children of All Nations</strong> &mdash;
              Gift of Hope program, working in Ghana and DRC
            </li>
            <li>
              <strong className="text-ink">Bethany Christian Services</strong>{" "}
              &mdash; South Africa and Hong Kong programs
            </li>
            <li>
              <strong className="text-ink">La Vida International</strong> &mdash;
              South Africa program
            </li>
          </ul>
        </div>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Federal adoption assistance:</strong> Title
          IV-E monthly subsidies do not extend to internationally adopted children,
          regardless of special needs designation. What is available: Medicaid and
          CHIP based on household income, SSI if the child meets disability
          criteria, Ryan White coverage, and special education services under IDEA
          once the child is enrolled in a US public school.
        </div>

        <div className="mt-12">
          <Link
            href="/guides/how-international-adoption-works"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            &larr; Back to how international adoption works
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
          <NewsletterForm formId="guide-special-needs-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
