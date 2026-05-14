import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "International adoption agencies: who to work with and how to apply",
  description:
    "Every active Hague-accredited agency by country, with first steps, fees where published, LGBTQ+ status, and red flags to know.",
};

type Agency = {
  name: string;
  url: string;
  phone?: string;
  email?: string;
  hague: boolean;
  lgbtq: "yes" | "no" | "unknown";
  faith: boolean;
  firstStep: string;
  fees?: string;
  notes?: string;
  flag?: string;
};

const byCountry: {
  country: string;
  notes: string;
  agencies: Agency[];
}[] = [
  {
    country: "India",
    notes:
      "India's CARA (Central Adoption Resource Authority) requires all US families to work with a CARA-approved Accredited Foreign Adoption Agency (AFAA). Confirm any agency you contact is on CARA's current approved list. The CARINGS portal was suspended mid-2025 through September 30, 2025 — new referrals were paused during this window. Confirm current status before starting.",
    agencies: [
      {
        name: "International Adoption Net (IAN)",
        url: "internationaladoptionnet.org",
        phone: "1-800-982-3778",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Call 1-800-982-3778 or submit the contact form on their site to speak with an adoption specialist.",
        notes: "AFAA-licensed for India. Denver, CO based. Founded 1999.",
      },
      {
        name: "Hopscotch Adoptions",
        url: "hopscotchadoptions.org",
        phone: "(336) 899-0068",
        email: "info@hopscotchadoptions.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Email or call the office directly to start.",
        notes: "Hague-accredited since 2008. Home study services for NC and NY residents.",
      },
      {
        name: "Gladney Center for Adoption",
        url: "adoptionsbygladney.com",
        phone: "(817) 922-6000",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Complete the Prospective Adoptive Parent form online or register for a free information session at adoptionsbygladney.com.",
        fees: "Detailed fee schedules available per program.",
        notes: "One of the largest US agencies, founded 1887. Wide country selection.",
      },
      {
        name: "Children's House International (CHI)",
        url: "childrenshouseinternational.com",
        phone: "360-383-0623",
        email: "info@chiadopt.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Contact a Case Manager by phone or email to ask questions and request an electronic application.",
        notes: "Founded 1975. Sample contract and fees available on their website.",
      },
      {
        name: "America World Adoption (AWAA)",
        url: "awaa.org",
        phone: "703-660-4621",
        email: "info@awaa.org",
        hague: true,
        lgbtq: "no",
        faith: true,
        firstStep: "Email info@awaa.org or call 703-660-4621. A pre-application is available but not required before an initial conversation.",
        notes: "Explicitly Christian. Requires signing a Statement of Faith. Minimum age 25.",
      },
      {
        name: "Holt International",
        url: "holtinternational.org",
        phone: "1-888-355-4658",
        email: "adopt@holtinternational.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Complete an inquiry form at holtinternational.org or email adopt@holtinternational.org.",
        notes: "India program limited to: NRI families, families open to children 4+, or families open to significant special needs.",
      },
      {
        name: "Barker Adoption Foundation",
        url: "barkeradoptionfoundation.org",
        phone: "301-664-9664",
        email: "info@barkerfoundation.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Schedule an application interview (both clinical and administrative) by phone or email.",
        fees: "International fee packet (2024) available as PDF on their site.",
        notes: "Primarily serves MD, VA, DC families. Accreditation renewed January 2025, valid through June 2029.",
      },
    ],
  },
  {
    country: "Colombia",
    notes:
      "Colombia is the most open country for international adoption, including to LGBTQ+ families and single parents. ICBF (Instituto Colombiano de Bienestar Familiar) oversees all intercountry adoptions. Single women may adopt children of any age; single men and same-sex couples may adopt children 8 and older or children with special needs. The process requires one trip of 22 to 42 days minimum.",
    agencies: [
      {
        name: "Spence-Chapin",
        url: "spence-chapin.org",
        phone: "(212) 369-0300",
        email: "info@spence-chapin.org",
        hague: true,
        lgbtq: "yes",
        faith: false,
        firstStep: "Apply online via the Apply Now button on their Colombia program page. Program webinars available to attend first.",
        fees: "Fee PDFs published on their site. Professional services fee paid in installments.",
        notes: "Explicitly welcomes single persons, married couples, unmarried couples, and LGBTQ+ applicants. Colombia heritage pathway available for Colombian-descent applicants.",
      },
      {
        name: "Gladney Center for Adoption",
        url: "adoptionsbygladney.com",
        phone: "(817) 922-6000",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Complete the Prospective Adoptive Parent form online or register for a free information session.",
        fees: "Colombia Fee Sheet (March 2025) available as PDF on adoptionsbygladney.com. Sibling group fee noted at $8,600 per installment.",
        notes: "One of the longest-running Colombia programs. Grants available for waiting children.",
      },
      {
        name: "CCAI",
        url: "ccaifamily.org",
        phone: "303-850-9998",
        email: "colombia@ccaifamily.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Attend a free Adoption Information Zoom Meeting (second Wednesday of each month, 12pm MST), or request emailed program info. Then submit a program application.",
        fees: "Colombia application fee: $300 (non-refundable); $200 for returning families.",
        notes: "30+ years, 13,350+ adoptions. Strong Colombia program.",
      },
      {
        name: "Holt International",
        url: "holtinternational.org",
        phone: "1-888-355-4658",
        email: "adopt@holtinternational.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Complete an inquiry form at holtinternational.org or email adopt@holtinternational.org.",
        fees: "$20,000–$35,000 total range.",
        notes: "One of the oldest and largest international agencies.",
      },
      {
        name: "Children's House International (CHI)",
        url: "childrenshouseinternational.com",
        phone: "360-383-0623",
        email: "info@chiadopt.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Contact a Case Manager by phone or email to request an application.",
        notes: "Sample contract and fees available on their website.",
      },
      {
        name: "Lifeline Children's Services",
        url: "lifelinechild.org",
        hague: true,
        lgbtq: "unknown",
        faith: true,
        firstStep: "Complete the online pre-application at lifelinechild.org, or attend a monthly 'Road Map to International Adoption' webinar.",
        fees: "Four milestone-based payment installments. Specific amounts on their site.",
        notes: "Christian faith-based. Active Colombia program since 2011, one of their largest.",
      },
      {
        name: "International Adoption Net (IAN)",
        url: "internationaladoptionnet.org",
        phone: "1-800-982-3778",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Call 1-800-982-3778 or complete the contact form.",
        notes: "Confirm Colombia program is currently placing — program status listed as uncertain.",
      },
      {
        name: "Barker Adoption Foundation",
        url: "barkeradoptionfoundation.org",
        phone: "301-664-9664",
        email: "info@barkerfoundation.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Schedule an application interview by phone or email.",
        notes: "Primarily serves MD, VA, DC region.",
      },
    ],
  },
  {
    country: "Bulgaria",
    notes:
      "Bulgaria has the most active Eastern European international adoption program. Most children available have documented special needs. Down syndrome referrals typically come within 3 to 6 months of dossier registration. Two trips required. Both parents must attend the first trip. The Bulgarian home study must meet specific requirements — not all US agency home studies are accepted.",
    agencies: [
      {
        name: "Gladney Center for Adoption",
        url: "adoptionsbygladney.com",
        phone: "(817) 922-6000",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Complete the Prospective Adoptive Parent form online or register for a free information session.",
        notes: "Active Bulgaria program with documented waiting children.",
      },
      {
        name: "Holt International",
        url: "holtinternational.org",
        phone: "1-888-355-4658",
        email: "adopt@holtinternational.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Complete an inquiry form at holtinternational.org or email adopt@holtinternational.org.",
        notes: "Operations in Bulgaria conducted through Agape Adoptions (Holt-affiliated).",
      },
      {
        name: "CCAI",
        url: "ccaifamily.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Attend a free Adoption Information Zoom Meeting (second Wednesday of each month), or request emailed program info.",
        notes: "Active Bulgaria program.",
      },
      {
        name: "International Adoption Net (IAN)",
        url: "internationaladoptionnet.org",
        phone: "1-800-982-3778",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Call 1-800-982-3778 or complete the contact form.",
      },
      {
        name: "Children's House International (CHI)",
        url: "childrenshouseinternational.com",
        phone: "360-383-0623",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Contact a Case Manager by phone or email.",
      },
      {
        name: "Hopscotch Adoptions",
        url: "hopscotchadoptions.org",
        phone: "(336) 899-0068",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Email or call the office directly.",
        notes: "Active Bulgaria program.",
      },
      {
        name: "Spence-Chapin",
        url: "spence-chapin.org",
        phone: "(212) 369-0300",
        hague: true,
        lgbtq: "yes",
        faith: false,
        firstStep: "Apply online via their Bulgaria program page. Confirm current program status directly.",
        notes: "LGBTQ+ affirming. Confirm current Bulgaria program status.",
      },
      {
        name: "Hand in Hand International Adoptions",
        url: "hihiadopt.org",
        phone: "260-636-3566",
        email: "steve@hihiadopt.org",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Submit a completed application with: application fee, most recent tax return, signed fee agreement, signed disclosure statement, and a family photo.",
        fees: "Total range approximately $17,000–$40,000 including travel.",
        notes: "Founded 1974. Nearly 10,000 placements. Mandatory pre-adoptive parent group training required in AZ, CO, FL, IN, and MN.",
      },
      {
        name: "America World Adoption (AWAA)",
        url: "awaa.org",
        phone: "703-660-4621",
        hague: true,
        lgbtq: "no",
        faith: true,
        firstStep: "Email info@awaa.org or call. Pre-application available.",
        notes: "Christian. Requires Statement of Faith.",
      },
      {
        name: "Children of All Nations (CAN)",
        url: "childrenofallnations.com",
        phone: "(512) 323-9595",
        hague: true,
        lgbtq: "unknown",
        faith: false,
        firstStep: "Phone or contact form at childrenofallnations.com/contact-us/",
        notes: "9,000+ children placed since 1996. HIV adoption advocacy program.",
      },
    ],
  },
  {
    country: "South Africa",
    notes:
      "South Africa is one of only two countries (with Colombia) that explicitly permits same-sex couple adoption. Very few US agencies operate here. Children available are typically older or have special needs. The process requires several weeks in-country.",
    agencies: [
      {
        name: "Spence-Chapin",
        url: "spence-chapin.org",
        phone: "(212) 369-0300",
        email: "info@spence-chapin.org",
        hague: true,
        lgbtq: "yes",
        faith: false,
        firstStep: "Apply online via the Apply Now button on their South Africa program page. Attend a program webinar first. Age range: 25–48 (those 48+ should consult before applying).",
        fees: "Professional services fee paid in installments. Full fee PDF (updated July 2025) at spence-chapin.org.",
        notes: "Confirmed LGBTQ+ placements. Single persons, married couples, unmarried couples, and LGBTQ+ applicants explicitly welcome. One of the only agencies with an active South Africa program.",
      },
    ],
  },
];

const redFlags = [
  {
    agency: "MLJ Adoptions",
    flag: "Hague accreditation lapsed March 1, 2020 — not reinstated.",
    detail:
      "MLJ voluntarily relinquished their Hague accreditation and there is no evidence of reinstatement as of 2025. Their website still carries 'Hague Accredited' language, which is outdated. Without Hague accreditation, MLJ cannot serve as a primary adoption service provider for intercountry adoptions from Hague Convention countries. They can still provide home studies and supporting services. Verify any agency's current accreditation status at the US Department of State's Adoption Service Provider search tool before engaging.",
  },
  {
    agency: "Madison Adoption Associates",
    flag: "Closed. Absorbed by Gladney as of August 29, 2025.",
    detail:
      "Madison Adoption Associates voluntarily relinquished its Hague accreditation effective August 29, 2025. Operations transferred to Gladney Center for Adoption. If you were previously working with MAA, contact Gladney directly. Do not apply to MAA for new adoptions.",
  },
  {
    agency: "All God's Children International (AGCI)",
    flag: "Intercountry adoption program may have closed — verify before applying.",
    detail:
      "A Facebook post from AGCI reads 'After 34 incredible years we have made the prayerful decision to close AGCI's int...' (full post not fully retrievable). Their Hague accreditation was renewed in June 2025, so if they closed, it was a voluntary decision to end their intercountry adoption program. Call (800) 214-6719 to confirm current status before investing time in an application.",
  },
  {
    agency: "Any agency still listing China as an open program",
    flag: "China closed its intercountry adoption program August 28, 2024.",
    detail:
      "No US family can currently adopt from China (except close biological relatives). Any agency still marketing China as an active placement program has outdated information. Verify which programs are actually placing before committing to any agency.",
  },
];


const SLUG = "international-adoption-agencies";
const TITLE = "International adoption agencies";
const SECTION = "Paths";

export default function InternationalAdoptionAgenciesPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "international-adoption-agencies", title: "International adoption agencies", description: metadata?.description as string ?? "", section: "Paths" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "International adoption agencies", url: "https://adoptionroadmap.com/guides/international-adoption-agencies" }])} />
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
            International adoption agencies: who to work with and how to apply
          </h1>
          <p className="mt-6 text-sm text-warm-500">
            10 min read · Last updated May 2026
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-6 text-lg leading-relaxed text-warm-700">
          <p>
            For Hague Convention countries — which includes India, Colombia,
            Bulgaria, and South Africa — you must work with a
            Hague-accredited US adoption service provider. This guide lists
            every active agency we&rsquo;ve confirmed for each country, with
            their first step, fees where published, and LGBTQ+ status.
          </p>
          <p>
            Before contacting any agency, verify their current accreditation
            status at the{" "}
            <a
              href="https://travel.state.gov/content/travel/en/Intercountry-Adoption/adoption-professionals/intercountry-adoption-service-providers.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-stone-400 underline-offset-4 hover:text-ink"
            >
              US Department of State&rsquo;s Adoption Service Provider search
            </a>
            . Accreditation status changes, and several well-known agencies have
            had their accreditation lapse or be voluntarily relinquished in the
            past two years.
          </p>
        </div>

        {/* Red flags first */}
        <div className="mt-12">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            Know before you search
          </h2>
          <p className="mt-4 text-warm-700">
            Several agencies that appear in search results are no longer
            operating or have lapsed accreditation. Check these first.
          </p>
          <div className="mt-6 space-y-4">
            {redFlags.map(({ agency, flag, detail }) => (
              <div
                key={agency}
                className="rounded-lg border border-red-200 bg-red-50 px-5 py-4"
              >
                <p className="font-medium text-red-800">{agency}</p>
                <p className="mt-0.5 text-sm font-medium text-red-700">
                  {flag}
                </p>
                <p className="mt-2 text-sm text-red-700">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* By country */}
        {byCountry.map(({ country, notes, agencies }) => (
          <div key={country} className="mt-16 border-t border-warm-300/40 pt-12">
            <h2 className="font-serif text-3xl tracking-tight text-ink">
              {country}
            </h2>
            <p className="mt-4 leading-relaxed text-warm-700">{notes}</p>

            <div className="mt-8 space-y-6">
              {agencies.map((agency) => (
                <div
                  key={agency.name}
                  className="rounded-lg border border-stone-400/40 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <a
                        href={`https://${agency.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink hover:text-teal-700"
                      >
                        {agency.name} →
                      </a>
                      <p className="mt-0.5 text-xs text-warm-500">
                        {agency.url}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {agency.hague && (
                        <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700">
                          Hague accredited
                        </span>
                      )}
                      {agency.lgbtq === "yes" && (
                        <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700">
                          LGBTQ+ affirming
                        </span>
                      )}
                      {agency.faith && (
                        <span className="rounded-full bg-warm-100 px-2.5 py-1 text-xs font-medium text-warm-700">
                          Faith-based
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-stone-400/40 pt-4 text-sm">
                    <div>
                      <span className="font-medium text-ink">First step: </span>
                      <span className="text-warm-700">{agency.firstStep}</span>
                    </div>
                    {agency.fees && (
                      <div>
                        <span className="font-medium text-ink">Fees: </span>
                        <span className="text-warm-700">{agency.fees}</span>
                      </div>
                    )}
                    {(agency.phone || agency.email) && (
                      <div className="flex flex-wrap gap-4 text-warm-500">
                        {agency.phone && <span>{agency.phone}</span>}
                        {agency.email && <span>{agency.email}</span>}
                      </div>
                    )}
                    {agency.notes && (
                      <p className="text-warm-500">{agency.notes}</p>
                    )}
                    {agency.flag && (
                      <p className="font-medium text-red-600">{agency.flag}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* How to verify */}
        <div className="mt-16 border-t border-warm-300/40 pt-12">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            How to verify an agency before you commit
          </h2>
          <div className="mt-5 space-y-5 text-warm-700">
            <p className="leading-relaxed">
              Accreditation status changes without notice. An agency that was
              active last year may have had its accreditation lapse, been placed
              on suspended status, or voluntarily relinquished its accreditation.
              Two minutes of verification can prevent months of wasted work.
            </p>
            <ol className="space-y-4">
              {[
                [
                  "Check the State Department's ASP search",
                  "Go to travel.state.gov, find the intercountry adoption section, and search for the agency by name. The search returns their current accreditation status, the accrediting body, and the expiration date. If an agency is not on this list, they cannot serve as a primary adoption service provider for Hague Convention country adoptions.",
                ],
                [
                  "Verify which countries are actually placing",
                  "Ask the agency directly: are you currently accepting new family applications for [country]? Are you actively placing children in [country] right now, or is the program on hold? An active website listing does not mean an active program.",
                ],
                [
                  "Ask for their disruption rate and average wait times",
                  "A reputable agency will tell you how many matches have fallen through in the last two years and what their current average wait is from application to referral. If they deflect, that tells you something.",
                ],
                [
                  "Read their fee agreement before applying",
                  "Application fees are typically non-refundable. Full program fees are paid in installments tied to milestones. Ask what happens to fees already paid if a program is suspended, if you change countries, or if a referral falls through.",
                ],
              ].map(([title, detail], i) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream-200 font-serif text-sm text-warm-500">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{title}</p>
                    <p className="mt-1 text-sm">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/guides/how-international-adoption-works"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            ← How international adoption works
          </Link>
          <Link
            href="/guides/international-adoption-special-needs"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            Special needs and disability guide →
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No
            spam.
          </p>
          <NewsletterForm formId="guide-agencies-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
