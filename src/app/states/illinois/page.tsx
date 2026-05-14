import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Adopting in Illinois · Adoption Roadmap",
  description:
    "Illinois foster care adoption, subsidy rates, state tax credit, no religious exemptions, LGBTQ+ protections, and top agencies — what you need to know before starting.",
};

export default function IllinoisPage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Illinois</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adopting in Illinois
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Illinois runs one of the most explicitly pro-adoption legal environments in the country: no religious exemptions for agencies, joint adoption for unmarried same-sex couples, and consent that becomes immediately irrevocable once properly signed. The state also funds PATH Beyond Adoption, a free post-adoption support program open to all adoptive families regardless of how they adopted.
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
                ["State agency", "Illinois Department of Children and Family Services (DCFS)"],
                ["Phone", "(312) 814-6800 | Adoption line: (877) 746-0829"],
                ["Website", "dcfs.illinois.gov"],
                ["Post-adoption support", "PATH Beyond Adoption (pathbeyondadoption.illinois.gov) — free to all"],
                ["Subsidy range", "Approx. $400–$600/month base; negotiated, cannot exceed foster care rate"],
                ["State tax benefit", "Up to $2,000 per child; up to $5,000 for Illinois-resident child (Schedule 1299-C)"],
                ["Religious exemption", "None — Illinois declined to renew Catholic Charities contracts rather than allow discrimination"],
                ["LGBTQ+ status", "Strong — joint adoption available to unmarried same-sex couples"],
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
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Foster care adoption in Illinois</h2>
        <p className="mt-5 text-warm-700">
          Illinois DCFS oversees roughly 17,920 children in foster care, with a high proportion placed in sibling groups. The state has invested heavily in keeping siblings together, so families open to two or more children will find a wide pool of waiting children.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">How to start</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Submit an interest form at dcfs.illinois.gov; a recruiter will contact you.",
            "Attend orientation.",
            "Submit your application.",
            "Complete 27 hours of pre-service training (the PRIDE model).",
            "Undergo a home study — typically 3 to 6 months end to end.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">2025 KIND Act</h3>
        <p className="mt-4 text-warm-700">
          Effective July 1, 2025, Illinois&rsquo;s KIND Act establishes separate, less burdensome certification standards for relative caregivers, makes kinship caregivers eligible for subsidized guardianship, raises the placement-with-relatives standard to &ldquo;diligent,&rdquo; and expands the definition of &ldquo;relative.&rdquo; If you are a family member or close family friend of a child in care, this law directly improves your position.
        </p>

        {/* State adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">State adoption assistance</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Monthly subsidy", "Negotiated; cannot exceed the child's foster care rate. Base approx. $400–$600/month for younger children; higher for specialized needs."],
                ["Annual updates", "Via DCFS Procedures 359"],
                ["Non-recurring reimbursement", "$2,250 per child"],
                ["Age 21 extension", "Yes — with conditions: secondary education, post-secondary enrollment, employment 80+ hrs/month, or disability. Children with mental, emotional, intellectual, or physical disability may receive assistance to age 21 regardless of when they were adopted."],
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

        <h3 className="mt-6 font-serif text-2xl tracking-tight text-ink">Illinois state adoption tax credit</h3>
        <p className="mt-4 text-warm-700">
          Illinois offers a nonrefundable state adoption tax credit claimed on Schedule 1299-C. Two tiers:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Up to $2,000 per child for any adoption ($1,000 if married filing separately).",
            "Up to $5,000 per child for adoption of an Illinois-resident child who has been in the state at least one year ($2,500 if married filing separately).",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Illinois CMS Adoption Benefit Program</h3>
        <p className="mt-4 text-warm-700">
          Illinois state employees can receive a one-time reimbursement: $1,500 for adoption of a foster care &ldquo;waiting child&rdquo; or $1,000 for any other adoption. Apply within one year of finalization. Call (800) 442-1300.
        </p>

        <div className="mt-5 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">Federal credit reminder</p>
          <p className="mt-1 text-sm text-warm-700">
            Most Illinois foster adoptions qualify for the federal special needs designation, giving you the full federal adoption tax credit regardless of actual expenses. See the{" "}
            <Link href="/guides/adoption-tax-credit" className="text-teal-600 hover:text-teal-700">adoption tax credit guide</Link>{" "}
            for current figures.
          </p>
        </div>

        {/* Domestic infant */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Domestic infant adoption</h2>
        <p className="mt-5 text-warm-700">
          Two features of Illinois consent law are worth understanding precisely.
        </p>
        <p className="mt-4 text-warm-700">
          First, consent is not valid if signed fewer than 72 hours after birth. Birth parents must wait at least three days.
        </p>
        <p className="mt-4 text-warm-700">
          Second, once consent is properly witnessed before a judge or authorized agency representative, it is <strong>immediately irrevocable</strong>. Illinois has no post-signing revocation window. A birth parent who wishes to challenge a consent after the fact must do so within 12 months of signing, and only on grounds of fraud or duress. This is one of the more final consent regimes in the country.
        </p>
        <p className="mt-4 text-warm-700">
          Separately, SB 3232 (effective 2025) gives parents who surrendered a newborn to a hospital under the Safe Haven law a 30-day window to request contact information for the agency holding the child. This is a narrow provision that applies only to Safe Haven surrenders, not standard adoption consent.
        </p>
        <p className="mt-4 text-warm-700">
          The Cradle (Evanston) operates a nationally distinctive on-site infant nursery that cares for newborns while birth parents make their placement decision, removing time pressure and providing stable care during the decision period.
        </p>

        {/* LGBTQ+ */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">LGBTQ+ families</h2>
        <p className="mt-5 text-warm-700">
          Illinois permits joint adoption for unmarried same-sex couples, which most states do not. Married same-sex couples can adopt jointly as in any state that recognizes same-sex marriage. Single LGBTQ+ individuals can adopt.
        </p>
        <p className="mt-4 text-warm-700">
          There are no religious exemptions for adoption agencies. When Illinois legalized civil unions in 2011, a proposed religious exemption amendment was defeated. The state subsequently chose not to renew contracts with Catholic Charities rather than permit discrimination by publicly funded agencies. The Cradle explicitly serves LGBTQIA+ families.
        </p>

        {/* Key agencies */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Key agencies</h2>
        <div className="mt-5 space-y-4">
          {[
            {
              name: "The Cradle",
              url: "cradle.org",
              note: "Evanston; founded 1923; non-sectarian; operates a unique on-site infant nursery; explicitly serves LGBTQIA+ families. One of the oldest and most recognized private adoption agencies in the country.",
            },
            {
              name: "Lutheran Child and Family Services of Illinois",
              url: "lcfs.org",
              note: "Statewide foster care and domestic adoption services; long-standing Illinois presence.",
            },
            {
              name: "Adoption Center of Illinois",
              url: "adoptioncenterofillinois.org",
              note: "Domestic infant and foster care adoption; serves the greater Chicago area.",
            },
            {
              name: "Caritas Family Solutions",
              url: "caritasfamilysolutions.org",
              note: "Catholic social services organization offering foster care, adoption, and family support throughout Illinois.",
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
            State adoption laws and programs change frequently. Verify all information with a licensed adoption professional or attorney in Illinois before making decisions.
          </p>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="state-illinois-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
