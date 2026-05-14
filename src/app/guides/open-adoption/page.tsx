import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Open adoption: what it actually means, what research shows, and what to expect",
  description:
    "Most domestic infant adoptions are now open — but most families don't understand what they're committing to. A research-grounded guide covering agreements, contact in practice, what children need, and what to do when it gets complicated.",
};


const SLUG = "open-adoption";
const TITLE = "Open adoption";
const SECTION = "Deeper";

export default function OpenAdoptionPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "open-adoption", title: "Open adoption", description: metadata?.description as string ?? "", section: "Deeper" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Open adoption", url: "https://adoptionroadmap.com/guides/open-adoption" }])} />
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
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">Guide</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            Open adoption: what it actually means
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-warm-600">
            The research on outcomes, the legal reality of agreements, what contact
            looks like at 1 year vs. 10, what children actually need, and what to do
            when it gets complicated.
          </p>
          <p className="mt-4 text-sm text-warm-500">
            25 min read &middot; Last updated May 2026
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* INTRO */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            Approximately 90% of domestic infant adoptions in the United States now
            involve some form of ongoing contact between the adoptive family and the
            birth family. Most prospective adoptive parents go into this knowing they
            will send photos and letters. Fewer understand that they are entering a
            multi-decade relationship with someone who made the hardest decision of her
            life, that the child they are raising will have feelings about that
            relationship at ages 4, 9, 14, and 25 that they cannot fully predict, and
            that what feels manageable at placement may look very different when the
            child is a teenager who can send a text without asking.
          </p>
          <p>
            This guide is not agency marketing. It draws on the Minnesota/Texas
            Adoption Research Project (MTARP) &mdash; the longest-running longitudinal
            study of open adoption in the world &mdash; along with research from the
            Evan B. Donaldson Adoption Institute, Harold Grotevant and Ruth McRoy&rsquo;s
            foundational work, and clinical literature on adoption-competent therapy.
            Where research says something inconvenient, this guide says it.
          </p>
        </div>

        {/* TABLE OF CONTENTS */}
        <nav className="mt-12 rounded-lg border border-warm-300/40 bg-cream-100 px-6 py-6">
          <p className="text-xs uppercase tracking-[0.18em] text-warm-500">On this page</p>
          <ol className="mt-4 space-y-2 text-sm text-teal-600">
            <li><a href="#spectrum" className="hover:text-teal-700">1. The spectrum: open, semi-open, and closed</a></li>
            <li><a href="#research" className="hover:text-teal-700">2. What the research actually shows</a></li>
            <li><a href="#agreements" className="hover:text-teal-700">3. Open adoption agreements and enforceability</a></li>
            <li><a href="#contact-in-practice" className="hover:text-teal-700">4. Contact in practice: year 1 through year 10+</a></li>
            <li><a href="#children" className="hover:text-teal-700">5. What children need</a></li>
            <li><a href="#emotional-reality" className="hover:text-teal-700">6. The honest emotional reality</a></li>
            <li><a href="#complicated" className="hover:text-teal-700">7. When it gets complicated</a></li>
            <li><a href="#family-structures" className="hover:text-teal-700">8. Open adoption and different family structures</a></li>
          </ol>
        </nav>

        {/* ================================================================ */}
        {/* SECTION 1: THE SPECTRUM */}
        {/* ================================================================ */}
        <h2
          id="spectrum"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          1. The spectrum: open, semi-open, and closed
        </h2>
        <p className="mt-4 text-warm-700">
          These terms are used inconsistently by agencies, attorneys, and families.
          Here is what they actually mean in practice.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Closed adoption
        </h3>
        <p className="mt-4 text-warm-700">
          No contact and no identifying information exchanged after finalization.
          Birth parents do not know the adoptive family&rsquo;s last name or where
          they live. Records are sealed. The adoptee has no legal access to their
          original birth certificate in states with sealed-record laws (a majority of
          states, though this is changing).
        </p>
        <p className="mt-4 text-warm-700">
          Closed adoption was the norm for most of the 20th century and was actively
          promoted by agencies as healthier for all parties. That belief was not
          based on research &mdash; it was based on the stigma of illegitimacy, the
          desire to make adoption resemble biology, and institutional preferences.
          MTARP and other longitudinal studies have consistently found that closed
          adoption outcomes are worse than open adoption outcomes on most measures,
          particularly for adoptees.
        </p>
        <p className="mt-4 text-warm-700">
          In domestic infant adoption today, truly closed adoptions are rare &mdash;
          perhaps 5% of cases. They are more common when a birth parent requests
          anonymity or when an agency does not support open adoption practices. They
          are also more common in independent (attorney-mediated) adoptions.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Semi-open adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Contact happens but is mediated &mdash; typically through the agency or
          attorney &mdash; or is limited to non-identifying communication: letters,
          photos, perhaps cards at holidays, mailed through an intermediary. Birth
          parents do not have the adoptive family&rsquo;s address or last name.
          Adoptive parents do not have the birth parent&rsquo;s current contact
          information. Visits do not happen or happen only rarely in a supervised
          setting.
        </p>
        <p className="mt-4 text-warm-700">
          Semi-open adoption was promoted as a compromise in the 1990s, when agencies
          began moving away from fully closed adoptions but were not yet comfortable
          with direct, identifying contact. In practice, semi-open arrangements have
          a high failure rate over time: intermediary-mediated contact depends on the
          agency&rsquo;s continued existence and engagement, and many families report
          that contact drifted to nothing within a few years when the agency was no
          longer facilitating it actively.
        </p>
        <p className="mt-4 text-warm-700">
          Semi-open adoption is still common, representing roughly 30&ndash;40% of
          current domestic infant adoptions depending on the source. Agencies
          sometimes describe it as &ldquo;open&rdquo; in their marketing, which
          creates confusion.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Open adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Full identifying information is exchanged. Adoptive parents and birth
          parents know each other&rsquo;s full names, often home cities or
          addresses, and have direct contact information (phone, email, sometimes
          social media). Contact may include in-person visits, video calls, and
          direct messaging that does not go through an intermediary.
        </p>
        <p className="mt-4 text-warm-700">
          &ldquo;Open&rdquo; is not a single contact level &mdash; it is a category
          that ranges from one annual visit plus a few letters a year to monthly
          visits, shared holidays, and near-daily social media contact. What it looks
          like depends on what the parties agree to, how the relationship evolves, and
          how old the child is.
        </p>

        <div className="mt-8 rounded-lg border border-warm-300/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-warm-300/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Type</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Identifying info shared</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Visits</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Direct contact</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Approx. share of current adoptions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-300/40">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Closed</td>
                <td className="px-4 py-3 text-warm-700">None</td>
                <td className="px-4 py-3 text-warm-700">None</td>
                <td className="px-4 py-3 text-warm-700">None</td>
                <td className="px-4 py-3 text-warm-700">~5%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Semi-open</td>
                <td className="px-4 py-3 text-warm-700">Non-identifying</td>
                <td className="px-4 py-3 text-warm-700">Rare or none</td>
                <td className="px-4 py-3 text-warm-700">Mediated only</td>
                <td className="px-4 py-3 text-warm-700">~30–40%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Open</td>
                <td className="px-4 py-3 text-warm-700">Full</td>
                <td className="px-4 py-3 text-warm-700">Typically 1–4/year</td>
                <td className="px-4 py-3 text-warm-700">Direct</td>
                <td className="px-4 py-3 text-warm-700">~55–60%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-warm-500">
          Sources: Evan B. Donaldson Adoption Institute surveys; MTARP wave data;
          Adoptive Families magazine annual surveys. Percentages are approximations
          and vary by agency type, state, and year.
        </p>

        {/* ================================================================ */}
        {/* SECTION 2: RESEARCH */}
        {/* ================================================================ */}
        <h2
          id="research"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          2. What the research actually shows
        </h2>
        <p className="mt-4 text-warm-700">
          The evidence base on open adoption is deeper than most people realize and
          more nuanced than agency promotional materials suggest. Here is what the
          research actually shows &mdash; and what it does not show.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The Minnesota/Texas Adoption Research Project (MTARP)
        </h3>
        <p className="mt-4 text-warm-700">
          MTARP is the most important source of longitudinal data on open adoption
          outcomes. Harold Grotevant and Ruth McRoy initiated the study in the late
          1980s, when open adoption was just beginning. The study followed 190 families
          over multiple decades, assessing adoptees, adoptive parents, and birth
          mothers at intervals. Key published waves include data through adoptees&rsquo;
          young adulthood.
        </p>
        <p className="mt-4 text-warm-700">
          The core findings from MTARP, which have been replicated in other studies:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Adoptees in open adoptions consistently show higher levels of curiosity satisfaction — they report feeling they understand where they come from. This effect is robust across waves of the study. Grotevant's 2007 and 2013 published work found that having contact with birth family was associated with less identity confusion in adolescence.",
            "Contact does not cause confusion about who the 'real' parents are. This is the fear adoptive parents most often express, and it is not supported by the data. Adoptees in open adoptions are no more likely to be confused about their family identity than those in closed adoptions — and are somewhat less likely to feel incomplete.",
            "Birth mothers in open adoptions consistently report lower grief, less preoccupation with the child, and greater peace with the placement decision than those in closed adoptions. This was one of the most consistent findings across the first decade of MTARP. It also showed, however, that birth mother grief is substantial in open adoption — just less catastrophic than in closed adoption. It does not 'go away.'",
            "Adoptive parent satisfaction with openness increases over time for most families. In early years, many adoptive parents felt anxiety about the arrangement. In later MTARP waves, the majority reported they were glad they had been open and would not have preferred a closed adoption.",
            "Contact level tends to decrease over time, not increase, for most families. This is discussed in detail in Section 4.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-500">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Evan B. Donaldson Adoption Institute findings
        </h3>
        <p className="mt-4 text-warm-700">
          The Donaldson Institute&rsquo;s 2012 report <em>Openness in Adoption: From
          Secrecy and Stigma to Knowledge and Connections</em> summarized the
          existing evidence base at that time. Key conclusions:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Secrecy in adoption is consistently associated with worse outcomes for adoptees. The practice of closed adoption, which dominated the 20th century, was based on social preferences — not evidence that it was better for children.",
            "Adoptees consistently rank access to information about their origins as extremely important to their sense of identity and wellbeing. This holds across developmental stages and is not diminished by good relationships with adoptive parents.",
            "The quality of the open adoption relationship matters more than the frequency of contact. Families who have warm, low-conflict relationships with birth parents report much better outcomes than families where the contact relationship is contentious, even if the contact frequency is similar.",
            "Open adoption is not a guarantee of a positive relationship with birth family. Contact creates opportunity; it does not create relationship quality. Some open adoptions involve significant conflict, unreliable birth parents, and difficult visits. The research on outcomes refers to well-functioning open adoptions — not open adoption per se.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-500">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What agencies say vs. what the research shows
        </h3>
        <div className="mt-6 rounded-lg border border-warm-300/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-warm-300/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">What agencies commonly say</th>
                <th className="px-4 py-3 text-left font-medium text-ink">What the research shows</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-300/40">
              {[
                [
                  "\"Open adoption is like gaining extra family.\"",
                  "Open adoption creates a relationship with genuine complexity. Some adoptive families do develop warm extended-family-like relationships with birth families. Many do not. It is a co-parenting-adjacent arrangement between people who often have nothing in common except this child.",
                ],
                [
                  "\"Birth mothers move on and build happy lives.\"",
                  "MTARP shows birth mothers in open adoptions have better outcomes than those in closed adoptions — but grief is persistent, especially around the child's birthday and developmental milestones. Many birth mothers report complicated emotions around contact for years or decades. The research does not support the picture of a birth mother who places and quickly heals.",
                ],
                [
                  "\"As long as you're consistent and loving, your child won't be confused.\"",
                  "Consistency and love are necessary but not sufficient. Adoptees in open adoptions still grapple with identity questions regardless of parenting quality. The research shows lower identity confusion in open adoptions — not absence of it. Adoptees need room to have complicated feelings about their origins, and some adoptive parents are not equipped for that.",
                ],
                [
                  "\"You set the boundaries. You're in control.\"",
                  "Legally, post-placement, adoptive parents hold legal authority. In practice, the dynamic is more complicated — especially if a child develops a strong attachment to a birth parent and wants contact that exceeds what the adoptive parent is comfortable with. The child's needs, as they develop, shape what the relationship looks like in ways that cannot be pre-controlled.",
                ],
                [
                  "\"The agreement is just a formality. It's all about trust.\"",
                  "Without a written agreement, disputes have no structure for resolution. Several studies of failed or contentious open adoptions identify absence of a written agreement as a contributing factor. 'Trust' is not a plan.",
                ],
              ].map(([agency, research]) => (
                <tr key={agency.slice(0, 30)}>
                  <td className="px-4 py-3 align-top text-warm-700 italic">{agency}</td>
                  <td className="px-4 py-3 align-top text-warm-700">{research}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================================================================ */}
        {/* SECTION 3: AGREEMENTS */}
        {/* ================================================================ */}
        <h2
          id="agreements"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          3. Open adoption agreements and enforceability
        </h2>
        <p className="mt-4 text-warm-700">
          An open adoption agreement (also called a post-adoption contact agreement,
          PACA, or contact agreement) is a written document that specifies what
          contact the adoptive family and birth family will have after finalization.
          The central question most families have: is it enforceable?
        </p>
        <p className="mt-4 text-warm-700">
          The answer is: it depends on the state, and in most states the answer is
          either &ldquo;no&rdquo; or &ldquo;yes, but with significant limitations.&rdquo;
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          State-by-state enforceability
        </h3>
        <p className="mt-4 text-warm-700">
          Below is the current landscape as of 2025&ndash;2026. State laws change;
          verify current law in your state with an adoption attorney.
        </p>

        <div className="mt-6 rounded-lg border border-warm-300/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-warm-300/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Category</th>
                <th className="px-4 py-3 text-left font-medium text-ink">States</th>
                <th className="px-4 py-3 text-left font-medium text-ink">What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-300/40">
              <tr>
                <td className="px-4 py-3 font-medium text-ink align-top">Enforceable by court order if incorporated into the adoption decree</td>
                <td className="px-4 py-3 text-warm-700 align-top">California, Washington, Oregon, Maine, Connecticut, Maryland, Massachusetts, Minnesota, Nebraska, Nevada, New Mexico, West Virginia, and approximately 20 others</td>
                <td className="px-4 py-3 text-warm-700 align-top">A judge can enforce the agreement. The court&rsquo;s standard is typically &ldquo;best interests of the child.&rdquo; This does not mean contempt-of-court enforcement is routine &mdash; courts are reluctant to force contact a child resists or that has become disruptive. But a non-compliant party can be brought back to court.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink align-top">Permitted but not enforceable (voluntary only)</td>
                <td className="px-4 py-3 text-warm-700 align-top">Texas, Florida, Georgia, Ohio, Pennsylvania, Virginia, and approximately 15 others</td>
                <td className="px-4 py-3 text-warm-700 align-top">The agreement can be written and signed, but a court will not enforce it. Breach has no legal remedy. The agreement&rsquo;s value is entirely relational &mdash; it documents intent and can serve as the basis for mediation.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink align-top">No statutory authority; common law varies</td>
                <td className="px-4 py-3 text-warm-700 align-top">Several states, including some Southern states and smaller state jurisdictions</td>
                <td className="px-4 py-3 text-warm-700 align-top">Courts have not addressed the question clearly. Some attorneys in these states draft agreements as contracts; whether a court would enforce them is uncertain.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-warm-500">
          For the most current state-by-state breakdown, see the Child Welfare
          Information Gateway&rsquo;s &ldquo;Postadoption Contact Agreements Between
          Adoptive and Birth Families&rdquo; publication, updated regularly.
        </p>

        <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4 text-sm">
          <p className="font-medium text-amber-900">
            Critical point: enforceability runs both ways.
          </p>
          <p className="mt-2 text-amber-800">
            In states where agreements are enforceable, either party can bring an
            action. An adoptive family that commits to two visits per year and
            provides zero visits could face a court proceeding. Birth parents who
            consistently breach (showing up unannounced, contacting the child on
            social media outside agreed channels) can also be brought back to court.
            Before entering an enforceable agreement, have an adoption attorney
            review the language carefully. Vague commitments (&ldquo;regular
            contact&rdquo;) are harder to enforce than specific ones (&ldquo;two
            in-person visits per calendar year, each 2&ndash;4 hours in duration, in
            a public location&rdquo;).
          </p>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Why you should have a written agreement even if it&rsquo;s not enforceable
        </h3>
        <p className="mt-4 text-warm-700">
          Adoption professionals who work with open adoptions consistently recommend
          written agreements regardless of enforceability, for several reasons:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "It makes implicit expectations explicit. Many open adoption breakdowns happen because the parties had different understandings of what they agreed to. Writing it down requires them to surface those differences before the agreement begins.",
            "It protects the child. When a birth parent wants more contact than the adoptive family is providing, or when an adoptive family reduces contact unilaterally, the child is often the one who suffers most — caught between adults with conflicting interests. A written agreement gives all parties a reference point outside the emotional heat of a specific conflict.",
            "It creates a structure for mediation. Adoption-specialized mediators (see below) use written agreements as the framework for dispute resolution. Without a written baseline, there is nothing to mediate from.",
            "It documents intent at the time of placement, which matters if circumstances change dramatically. If a birth parent later develops a substance use disorder and the adoptive family needs to modify contact, a court is more sympathetic to a family that has a history of honoring a documented agreement than one that is making unilateral changes for the first time.",
            "It forces both parties to think through specifics they might otherwise defer. How will you handle a birth parent reaching out directly to the child once the child has a phone? What happens if a birth parent remarries and wants to bring a stepparent to visits? What if a birth sibling is born? The agreement will not cover every scenario, but the process of drafting it surfaces issues worth thinking through.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-500">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What agreements typically cover
        </h3>
        <p className="mt-4 text-warm-700">
          A well-drafted open adoption agreement will address:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "In-person visits: frequency (e.g., 1–2 times per year), duration, location (public vs. private), who can attend (birth siblings, birth grandparents, birth parent's partner)",
            "Letters and photos: frequency (e.g., twice yearly), format (physical mail vs. digital), what content is expected",
            "Phone or video calls: whether they happen, at what ages, at whose initiation",
            "Gifts: whether the birth parent can send gifts directly, through the adoptive family, or not at all",
            "Holidays and birthdays: whether these are contact occasions and how they are handled",
            "Social media: who follows whom, at what ages the child may have independent contact, what platforms are used",
            "What happens if either party wants to modify the arrangement",
            "Dispute resolution mechanism (e.g., mediation before any court action)",
            "How long the agreement runs (until age 18, or ongoing)",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What people agree to vs. what actually happens
        </h3>
        <p className="mt-4 text-warm-700">
          Studies of open adoption contact over time consistently show a gap between
          the contact level agreed to and the contact level that actually occurs. The
          direction of the gap is almost always the same: contact decreases over time
          relative to what was agreed to.
        </p>
        <p className="mt-4 text-warm-700">
          A 2005 study by Frasch, Brooks, and Barth found that in a sample of
          open adoption families, about half reported decreasing contact over the
          first five years. MTARP found that by the time adoptees were in middle
          childhood and early adolescence, many open adoption relationships that had
          begun with regular in-person visits had shifted to intermittent or
          infrequent contact. The relationship rarely ended completely &mdash; but it
          typically settled at a lower frequency than the original agreement.
        </p>
        <p className="mt-4 text-warm-700">
          The drivers of contact reduction include: adoptive parent anxiety that does
          not abate; birth parent life instability (new relationships, moves, new
          children, employment changes, substance use); the logistics of coordinating
          visits across distance; and children&rsquo;s own changing preferences as
          they get older. Most birth parents do not disappear because they stop
          caring &mdash; they disappear because life becomes complicated and no one
          maintains the relationship actively.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Mediation resources and costs
        </h3>
        <p className="mt-4 text-warm-700">
          When open adoption disputes arise, mediation is the recommended first step
          before any court action. Adoption-specialized mediators are trained to work
          with the specific dynamics of these relationships. General family law
          mediators often lack this training and may not understand why both parties
          have legitimate interests.
        </p>
        <p className="mt-4 text-warm-700">
          Organizations that offer or can refer to adoption-specialized mediation:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "The Association for Family and Conciliation Courts (AFCC) — can refer to mediators with adoption specialty",
            "The Mediation Institute — some regional chapters have adoption-trained mediators",
            "Your placing agency's post-adoption services — many agencies offer mediation or facilitated conversations as part of their post-adoption support",
            "State child welfare agencies sometimes have post-adoption contact dispute services",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Cost: adoption-specialized mediation typically runs $150&ndash;$350 per
          hour, with most disputes requiring 2&ndash;6 hours of mediation sessions.
          Total mediation cost is usually $500&ndash;$2,000. Court litigation over
          post-adoption contact disputes, by contrast, can easily reach $5,000&ndash;$20,000+
          and typically produces worse relational outcomes for all parties.
        </p>

        {/* ================================================================ */}
        {/* SECTION 4: CONTACT IN PRACTICE */}
        {/* ================================================================ */}
        <h2
          id="contact-in-practice"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          4. Contact in practice: year 1 through year 10+
        </h2>
        <p className="mt-4 text-warm-700">
          Open adoption contact is not static. What it looks like in the first months
          after placement, at five years, and when the child is a teenager are three
          different things. Understanding how contact typically evolves &mdash; what
          most families experience, not just what agencies describe at intake &mdash;
          is essential preparation.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Year 1: the honeymoon and the adjustment
        </h3>
        <p className="mt-4 text-warm-700">
          The period immediately after placement is often the most emotionally
          intense for all parties. For adoptive parents, there is joy, gratitude, and
          a complicated awareness of the birth parent&rsquo;s grief. For birth
          parents, there is profound loss alongside (sometimes) relief. For the
          child, who is a newborn, the relationship with birth family exists entirely
          in the structure the adults create.
        </p>
        <p className="mt-4 text-warm-700">
          Contact in the first year is often at its most frequent. Agencies that
          facilitate contact sometimes describe more contact in this period as helpful
          for all parties. Birth parents benefit from seeing the child is safe and
          thriving. Adoptive parents who approach early contact with openness
          consistently report lower anxiety by the end of the first year than those
          who restricted contact in the early months.
        </p>
        <p className="mt-4 text-warm-700">
          What year-one contact typically includes:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "1–4 in-person visits, often more frequent in the first few months and tapering",
            "Photos sent monthly or every other month, typically via text or email",
            "Letters 2–4 times a year, updating on development, milestones, and family life",
            "Some families exchange phone calls; many do not yet have a video call relationship established",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Year 1 is also when most contact agreements are tested for the first time.
          Common early challenges: the birth parent who wants to be in contact much
          more than agreed, the birth parent who retreats entirely (common and
          painful for adoptive families who had prepared for contact), and the
          adoptive parent whose anxiety spikes at a visit and who starts looking for
          reasons to reduce contact.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Years 2&ndash;5: the settling
        </h3>
        <p className="mt-4 text-warm-700">
          Most open adoption relationships find a rhythm in this period &mdash; or
          they drift. MTARP findings consistently show contact decreasing in this
          window. Families who set very high initial contact expectations often find
          that life &mdash; the birth parent&rsquo;s employment, relationships, and
          other children; the adoptive family&rsquo;s growing schedule demands
          &mdash; makes the original frequency unsustainable.
        </p>
        <p className="mt-4 text-warm-700">
          What years 2&ndash;5 look like for families who maintain contact well:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "1–2 in-person visits per year, typically in a neutral location, lasting 2–4 hours",
            "Twice-yearly or quarterly letter/photo updates",
            "Some direct text or email communication, often initiated by the adoptive family around the child's birthday or developmental milestones",
            "The child is becoming aware of the birth parent's role, depending on how the adoptive parents have handled early conversations",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          What years 2&ndash;5 look like for families whose contact is drifting:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "The birth parent has moved, changed phone numbers, or become harder to reach",
            "Visits were skipped 'this year' and then the pattern of skipping continued",
            "Letters and photos are being sent but the birth parent is not responding",
            "The adoptive family feels relieved but also uncertain whether they should be doing more to maintain the relationship",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Years 6&ndash;10: the child becomes a participant
        </h3>
        <p className="mt-4 text-warm-700">
          This is the period that most agency training does not adequately prepare
          families for. The child is now school-age and is forming independent
          thoughts about what the relationship with their birth family means. They
          may have classmates who ask about their birth family. They may ask questions
          about the birth parent that the adoptive parents find hard to answer. And
          they may have opinions about contact &mdash; wanting more, wanting less, or
          being ambivalent in ways that shift from week to week.
        </p>
        <p className="mt-4 text-warm-700">
          Grotevant&rsquo;s research identifies this developmental window as
          particularly important: children who have had consistent, positive contact
          with birth parents in early childhood are better positioned in this period
          to integrate their adoption story than those who have had no contact or
          unreliable contact. But children in this period can also find visits
          activating &mdash; visits that bring up grief or confusion &mdash; in ways
          that did not appear earlier.
        </p>
        <p className="mt-4 text-warm-700">
          Common contact patterns at 6&ndash;10 years:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "1–2 annual visits remain the norm for families who have maintained the relationship",
            "The child is present and engaged in visits, rather than an infant being handed around",
            "Birth siblings, if they exist, may be a significant part of the relationship — sometimes more important to the child than the birth parent",
            "Social media starts to become relevant; birth parents may be on platforms the child will soon use, and families need policies",
            "The birth parent's life circumstances (new partner, new children, employment) become more visible and more complex to explain to the child",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The teen years: a new dynamic
        </h3>
        <p className="mt-4 text-warm-700">
          This is where open adoption gets complicated in ways most families did not
          fully anticipate at placement. A teenager can reach a birth parent directly
          &mdash; via social media, text, or search. The adoptive parents are no
          longer the sole gatekeepers of the relationship. Birth parents who have been
          largely absent may re-emerge when the adoptee becomes findable. And
          adoptees who have had positive contact throughout childhood may want to
          intensify the relationship in ways their adoptive parents are not prepared
          for.
        </p>
        <p className="mt-4 text-warm-700">
          MTARP data on adolescent adoptees found that many wanted to understand
          their birth parents as full people &mdash; not the sanitized version
          presented in early childhood conversations. They asked harder questions:
          Why didn&rsquo;t my birth mother keep me? Was she using drugs? Does she
          have other children? Why hasn&rsquo;t she reached out?
        </p>
        <p className="mt-4 text-warm-700">
          Families who navigate this period well share several characteristics:
          they have been honest throughout childhood (rather than withholding
          information the child is now discovering independently), they have
          maintained enough of a birth-family relationship that the teenager is not
          encountering birth family for the first time as a stranger, and the adoptive
          parents have processed enough of their own feelings about the birth parent
          that they can support the adoptee&rsquo;s interest without making it
          about the adoptive parents&rsquo; security.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Letters and photos: what is typical and what agencies ask for
        </h3>
        <p className="mt-4 text-warm-700">
          The &ldquo;letterbox&rdquo; arrangement &mdash; written letters and photos
          sent at specified intervals, often through the agency &mdash; is the most
          common form of contact in semi-open arrangements and a supplement to visits
          in fully open ones. What agencies typically ask for:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "2–4 letters and photo sets per year in most agency agreements",
            "Content covering: child's development, health, personality, favorite things, family activities",
            "Photos that show the child's face clearly; some agencies have specifications about what not to include (identifiable landmarks, other family members who haven't consented)",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          What actually happens: in agency surveys, adoptive families report
          compliance with letterbox commitments at lower rates than they committed
          to. Letters become burdensome. Agencies that facilitated delivery are no
          longer doing so because the family has lost touch with their post-adoption
          caseworker. Many birth parents report never receiving letters they were
          promised; many adoptive families report sending letters that were never
          acknowledged.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Social media
        </h3>
        <p className="mt-4 text-warm-700">
          This is the issue most families with young children in open adoptions today
          are least prepared for. Social media has created a contact landscape that
          did not exist when MTARP was designed and that most current agency training
          does not address adequately. Issues that come up:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Birth parents finding the child's photos through adoptive family social media, even when they're not mutually connected — photos shared by relatives or friends in public spaces",
            "Birth parents messaging the child directly once the child has a phone or their own social media accounts, outside the agreed contact structure",
            "The child finding the birth parent's social media and seeing content the adoptive parents have not had a chance to contextualize — including posts about grief over the adoption, about other children, or about lifestyle",
            "Birth grandparents or birth siblings independently seeking the adoptee on social media",
            "Teenagers independently conducting searches and making contact that was not part of any agreement",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Best practice recommendations from adoption professionals: address social
          media explicitly in the contact agreement, even if the child is an infant
          at the time. Specify what platforms the adult parties will use for agreed
          contact, what age the child may have independent contact, and what the
          process is if unintended contact occurs. This conversation feels premature
          with a newborn; it is far harder to have after the fact.
        </p>

        {/* ================================================================ */}
        {/* SECTION 5: WHAT CHILDREN NEED */}
        {/* ================================================================ */}
        <h2
          id="children"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          5. What children need
        </h2>
        <p className="mt-4 text-warm-700">
          Research on adoptee outcomes has converged on several things adoptees need
          from their adoptive families in the context of open adoption. These are not
          platitudes &mdash; they come from longitudinal studies, adoptee narratives
          in research contexts, and clinical literature.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The developmental lens on open adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Children understand adoption differently at different ages. The expectations
          and frameworks adoptive parents use when children are toddlers are
          insufficient for school age, and the frameworks for school age are
          insufficient for adolescence.
        </p>

        <div className="mt-6 rounded-lg border border-warm-300/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-warm-300/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Age</th>
                <th className="px-4 py-3 text-left font-medium text-ink">How adoption is understood</th>
                <th className="px-4 py-3 text-left font-medium text-ink">What children need from open adoption</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-300/40">
              {[
                ["0–3", "No conceptual understanding; relationship experiences are purely felt", "Positive, low-stress contact experiences. Birth parent as a safe, familiar presence (not a stranger). Adoptive parent as secure base who is clearly comfortable with contact."],
                ["4–7", "Factual understanding without emotional complexity. 'My birth mom couldn't take care of me, so I came to live with you.' Takes this literally and benignly.", "Simple, honest language about birth parents. Contact that confirms the birth parent is real and cares. Adoptive parent modeling warmth toward the birth parent."],
                ["8–12", "Begins to understand what adoption means emotionally — that the birth parent made a permanent choice, that there was a loss involved. May grieve. May feel different from peers.", "Permission to ask hard questions and get real answers. Contact that gives the child information about their origins. Not being asked to perform happiness about adoption when they feel something more complicated."],
                ["13–18", "Identity formation. Adoption is part of who they are and they are actively integrating it. May want more independent contact with birth family. May be angry, or may be intensely curious, or both.", "Honesty about the birth parent's full story. Support for independent relationship-building without the adoptive parent as intermediary. Adoptive parents who are secure enough not to be threatened by the adoptee's interest in birth family."],
                ["18+", "As adults, adoptees often seek out birth family independently. Many report gratitude for the foundation open adoption gave them; others report complicated feelings about what was withheld or managed.", "This is the fruit of the open adoption approach. Adoptees who had positive, honest contact experiences are better equipped for adult birth-family relationships."],
              ].map(([age, understanding, need]) => (
                <tr key={age}>
                  <td className="px-4 py-3 font-medium text-ink align-top whitespace-nowrap">{age}</td>
                  <td className="px-4 py-3 text-warm-700 align-top">{understanding}</td>
                  <td className="px-4 py-3 text-warm-700 align-top">{need}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Answering the hard questions
        </h3>
        <p className="mt-4 text-warm-700">
          Children ask harder questions than adoptive parents are prepared for. Some
          that come up consistently:
        </p>

        <div className="mt-6 space-y-6">
          {[
            {
              question: "\"Why didn't my birth mom keep me?\"",
              answer: "This question has no painless answer, but it has honest ones. The research-informed approach: give the child a true answer at the level of complexity they can hold. For a 4-year-old: 'She wasn't able to take care of a baby right then, and she wanted you to have a family who could.' For a 10-year-old: 'She was very young and didn't have enough support, and she was worried she couldn't give you what you needed.' For a teenager: the fuller truth, including any substance use, mental health, economic circumstances, or other realities that are relevant. Withholding information to protect the birth parent or to manage the adoptee's feelings generally backfires in adolescence when the adoptee discovers the gaps.",
            },
            {
              question: "\"Does my birth mom think about me?\"",
              answer: "Almost certainly yes. MTARP and other studies show birth mothers think about the child they placed with extraordinary frequency, especially around birthdays and developmental milestones. The honest answer is yes, and that she cares about you. If you have contact, you can show the child evidence of this. If contact has been lost, the honest answer is: we don't know what her life looks like right now, but when she placed you she loved you.",
            },
            {
              question: "\"Why don't I see my birth family more often?\"",
              answer: "This is a question about your actual contact level — be honest. If you've reduced contact, the child deserves a truthful explanation that does not blame the birth parent. If the birth parent has been unreliable, the child deserves an age-appropriate honest explanation that does not require them to be angry at the birth parent on your behalf.",
            },
            {
              question: "\"Can I live with my birth mom?\"",
              answer: "This comes up more often than adoptive parents expect and more often does not mean the child is unhappy with the adoptive family. It is often an expression of curiosity, a testing of what is allowed to be said, and an effort to understand the permanence of adoption. It is best met with curiosity rather than alarm: 'Tell me more about what makes you wonder about that.' The adoptee needs to know their family is permanent AND that their birth family is real and good.",
            },
          ].map(({ question, answer }) => (
            <div key={question.slice(0, 30)} className="rounded-lg border border-warm-300/40 px-5 py-5">
              <p className="font-medium text-ink">{question}</p>
              <p className="mt-2 text-sm leading-relaxed text-warm-700">{answer}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The &ldquo;two moms&rdquo; dynamic
        </h3>
        <p className="mt-4 text-warm-700">
          One of the most common fears adoptive parents express before entering open
          adoption: that the child will be confused about who their &ldquo;real&rdquo;
          mother is, or that the birth mother will undermine the adoptive parent&rsquo;s
          role. The research does not support this fear.
        </p>
        <p className="mt-4 text-warm-700">
          MTARP found that children in open adoptions did not show greater confusion
          about family roles than those in closed adoptions. Children are capable of
          holding multiple important relationships simultaneously. The parent who
          raises a child is, in every experiential sense, the parent &mdash; and
          contact with a birth parent does not change that. What children in open
          adoptions show, instead, is a more complex and accurate understanding of
          their origins, which research associates with better long-term identity
          outcomes.
        </p>
        <p className="mt-4 text-warm-700">
          The families who navigate this well have internalized something important:
          the birth parent&rsquo;s love for the child is not in competition with the
          adoptive parent&rsquo;s love. Both can be real. Families who treat the birth
          parent as a threat model insecurity for the child, regardless of how loving
          the adoptive home is.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Open vs. closed adoption: what outcomes research shows
        </h3>
        <p className="mt-4 text-warm-700">
          The 2012 Donaldson Institute review concluded that there is no evidence that
          open adoption produces worse outcomes for adoptees, and consistent evidence
          that it produces better outcomes on identity-related measures. Specific
          findings from multiple studies:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Adoptees in open adoptions score higher on measures of 'adoptive identity' — a coherent sense of self that incorporates rather than denies the adoption",
            "Adoptees in open adoptions show less anxiety about genealogical questions and less preoccupation with birth family 'mystery'",
            "Adult adoptees consistently identify access to birth family information and contact as among the most important aspects of their adoption experience — more important than most adoptive parents predicted",
            "No studies have found that open adoption per se produces worse attachment, behavioral problems, or adjustment compared to closed adoption in well-functioning families",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-500">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          The caveat: these findings apply to open adoptions where contact is
          consistent and the relationship is reasonably positive. Open adoption with
          a highly unstable birth parent, repeated broken promises, or conflict
          between adults does not produce these outcomes. The research shows that
          the <em>quality</em> of the open adoption relationship matters more than
          the mere fact of openness.
        </p>

        {/* ================================================================ */}
        {/* SECTION 6: EMOTIONAL REALITY */}
        {/* ================================================================ */}
        <h2
          id="emotional-reality"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          6. The honest emotional reality
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Birth parent grief
        </h3>
        <p className="mt-4 text-warm-700">
          The most consistently underestimated element of open adoption for adoptive
          parents is the depth and duration of birth parent grief. Most adoptive
          families, even those who genuinely care about their birth parent&rsquo;s
          wellbeing, are not prepared for the reality of what they encounter.
        </p>
        <p className="mt-4 text-warm-700">
          MTARP found that birth mothers in open adoptions experience:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Significant grief in the first year, with intensity peaking around the child's first birthday",
            "Persistent grief, rather than grief that resolves, that continues to be activated by the child's developmental milestones: first day of school, sporting events the birth mother sees on social media, graduations",
            "Complicated feelings around visits — which most birth mothers report wanting and valuing, but which also regularly re-activate loss",
            "Lower overall grief in open adoptions than closed (a consistent finding across multiple decades of MTARP), but not absence of grief",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          What this means in practice: adoptive parents who enter open adoption
          expecting a birth mother who is primarily happy to have the relationship
          will encounter something more complicated. She may cry at visits. She may
          go silent for weeks after a visit. She may send messages that convey grief
          in ways that make the adoptive family uncomfortable. This is not instability
          &mdash; it is appropriate grief for a real loss. Adoptive parents who are
          not prepared for this often reduce contact when they encounter it, which
          leaves the birth parent more isolated and the child with a less complete
          picture of their origins.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What adoptive parents consistently wish they&rsquo;d known
        </h3>
        <p className="mt-4 text-warm-700">
          In surveys, interviews, and clinical accounts, adoptive parents who are
          several years into open adoptions consistently identify the same gaps in
          their preparation:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "\"We didn't understand how much the birth parent's instability would affect everything.\" The birth parent they matched with was in a stable moment of her life. That can change. Job loss, new relationships, new children, addiction relapse — any of these can change the texture of the open adoption relationship significantly, and the adoptive family's job is to figure out what to do with that when it happens.",
            "\"We didn't realize our own feelings about the birth parent would be so complicated.\" Even adoptive parents who entered with genuine warmth toward their birth parent report periods of jealousy, resentment, frustration, and fear — feelings they were ashamed of and not prepared to have. These feelings are common and do not make someone a bad adoptive parent. They require honest processing, often with a therapist who specializes in adoption.",
            "\"We thought it would be easier once we were parenting.\" For many adoptive families, contact anxiety is highest at placement and decreases as they feel secure in parenting. But some families find the opposite: as the child develops a personality and preferences, contact with the birth parent becomes more emotionally loaded, not less.",
            "\"We weren't prepared for what our child's questions would feel like.\" When a child asks, 'Does my birth mom love me?' in front of the birth mother at a visit, adoptive parents who have not done their own emotional preparation often react poorly. Adoptive parents need to have processed their own adoption-related feelings before they can respond well to their child's.",
            "\"The birth parent we have is not the birth parent we imagined.\" Most adoptive parents enter the relationship with some mental model of who the birth parent is and what the relationship will be like. The actual person is more complicated, more fragile, more human than the mental model. Families who adapt to the real birth parent do better than those who keep trying to fit them into the original frame.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Jealousy, boundary confusion, and loyalty conflicts
        </h3>
        <p className="mt-4 text-warm-700">
          These are the uncomfortable feelings no agency training covers adequately.
        </p>
        <p className="mt-4 text-warm-700">
          <strong className="text-ink">Adoptive parent jealousy</strong> &mdash; feeling threatened when the child expresses love for or curiosity about the birth parent &mdash; is more common than adoptive parents admit. It typically spikes at two points: when the child is a toddler and says something like &ldquo;I want my birth mama,&rdquo; and again in adolescence when the teenager is actively interested in the birth family. Both instances require the adoptive parent to differentiate between the child&rsquo;s need (which is legitimate) and the adoptive parent&rsquo;s fear (which is also legitimate but should not be resolved at the child&rsquo;s expense).
        </p>
        <p className="mt-4 text-warm-700">
          <strong className="text-ink">Boundary confusion</strong> happens when the relationship between adoptive family and birth family lacks a clear, shared structure. This is most common in adoptions where the parties became very close initially &mdash; attending holidays together, the birth mother being present for early doctor visits &mdash; and then the adoptive family, feeling more secure, begins pulling back without articulating what they are doing. Boundary changes that are not communicated explicitly are often experienced by the birth parent as rejection or withdrawal. Clear, direct communication about changing the terms of contact is uncomfortable but significantly better than ambiguity.
        </p>
        <p className="mt-4 text-warm-700">
          <strong className="text-ink">Loyalty conflicts</strong> in the child are real but less common and less severe than adoptive parents fear when they are functioning well. They are more common when:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Adoptive parents speak negatively about the birth parent to the child, explicitly or implicitly",
            "The birth parent has made promises to the child that the adoptive family has not honored, or vice versa",
            "There is visible conflict between the adults in the child's presence",
            "The child senses that the adoptive parent is threatened by the child's interest in birth family",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* ================================================================ */}
        {/* SECTION 7: WHEN IT GETS COMPLICATED */}
        {/* ================================================================ */}
        <h2
          id="complicated"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          7. When it gets complicated
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Birth parent with a substance use disorder
        </h3>
        <p className="mt-4 text-warm-700">
          Substance use is extremely common in the histories of domestic infant
          adoption placements. The child may have been placed partly because of
          the birth parent&rsquo;s use; the birth parent may be in recovery at
          placement and relapse later; or the extent of the birth parent&rsquo;s
          use may not have been fully disclosed at placement.
        </p>
        <p className="mt-4 text-warm-700">
          This complicates open adoption in specific ways:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Reliability: a birth parent in active use is often not reliable about contact. They miss visits. They agree to calls and don't answer. They make promises to the child that they don't keep. For a child, the unreliability is often more damaging than less contact would be.",
            "Behavior at visits: a birth parent who appears impaired at a visit, or who behaves erratically, cannot be managed away by the adoptive parent in real time without it being obvious to the child. Families need to have agreed-upon protocols before this situation arises, not during it.",
            "What to tell the child: as the child ages, they will become aware that something is wrong. Adoptive parents who have withheld the birth parent's history are in a much harder position at age 11 or 14 than those who have been age-appropriately honest throughout.",
            "Whether to continue contact: this is a case-by-case decision. The research supports contact as beneficial; it does not support contact at the cost of repeated traumatizing experiences for the child. Families who need to reduce or suspend contact in this situation are making a reasonable decision, and documenting it in writing.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Practical protocol: some families in this situation transition to letterbox-only
          contact during periods of active use, with the door open to returning to visits
          when the birth parent is in stable recovery. This preserves the relationship
          without exposing the child to unpredictable behavior. Communicate this clearly
          to the birth parent and document it.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Birth parent who makes promises they can&rsquo;t keep
        </h3>
        <p className="mt-4 text-warm-700">
          This is one of the most painful patterns in open adoption practice. A birth
          parent tells the child, &ldquo;I&rsquo;ll be at your birthday party,&rdquo;
          or &ldquo;I&rsquo;ll send you something special,&rdquo; and does not follow
          through. The child is hurt. The adoptive parent is angry. This pattern, if
          repeated, is more damaging to the child than no contact at all.
        </p>
        <p className="mt-4 text-warm-700">
          Strategies from adoption professionals:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Have a direct conversation with the birth parent (outside the child's presence) about the impact of broken promises. This requires the adoptive parent to communicate explicitly about something uncomfortable, which is itself a skill open adoption demands.",
            "Do not repeat birth parent promises to the child before they are fulfilled. If the birth parent says 'I'll send a gift,' wait until the gift arrives before telling the child.",
            "Consider adding a 'promises' protocol to your contact agreement: commitments made to the child must be run through the adoptive parent first for feasibility check.",
            "If the pattern is persistent and the birth parent is not responsive to the conversation, reducing the birth parent's direct access to the child while maintaining other forms of contact (letters, photos) is a reasonable protective measure.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Extended birth family wanting contact
        </h3>
        <p className="mt-4 text-warm-700">
          Open adoption agreements are typically with the birth mother (and sometimes
          the birth father). Birth grandparents, birth siblings, aunts and uncles
          &mdash; the extended birth family &mdash; may not be parties to the
          agreement. Yet they often have strong feelings about the child and desire
          contact of their own.
        </p>
        <p className="mt-4 text-warm-700">
          This is an area where clear thinking early matters. Questions to address
          in the agreement or separately:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Who is included in visits? Is the birth parent bringing other family members, or is it the birth parent alone?",
            "Do birth grandparents have any independent contact, or does all contact flow through the birth mother?",
            "What happens to contact if the birth mother becomes unavailable — is there a next-of-contact who maintains the birth family relationship?",
            "For children with birth siblings in other placements: is sibling contact part of the open adoption plan? (It should be given serious consideration; sibling relationships matter to adoptees.)",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Birth parent who wants more contact than you are comfortable with
        </h3>
        <p className="mt-4 text-warm-700">
          This is common, particularly in the first year. A birth parent who is in
          acute grief may reach out more than the agreement specifies &mdash; texting
          frequently, requesting additional visits, asking for video calls outside
          the agreed schedule.
        </p>
        <p className="mt-4 text-warm-700">
          The recommended approach, from adoption professionals: respond warmly but
          clearly. Do not ignore out-of-agreement contact, which leaves the birth
          parent anxious and escalates behavior. Do respond, briefly and kindly, in
          a way that redirects to the agreed structure: &ldquo;I love hearing from
          you. We&rsquo;re doing really well. I want to make sure we stick to our
          plan so it works for everyone long-term &mdash; let&rsquo;s save the
          details for our next letter/visit.&rdquo;
        </p>
        <p className="mt-4 text-warm-700">
          If the pattern persists and becomes distressing, bring in your agency&rsquo;s
          post-adoption support or a mediator. Do not manage it entirely on your own;
          it often escalates when handled informally for too long.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Birth parent disappearance
        </h3>
        <p className="mt-4 text-warm-700">
          It is more common than agencies acknowledge for open adoption relationships
          to end with the birth parent&rsquo;s gradual or sudden disappearance.
          Estimates vary, but studies of open adoption contact over time suggest
          that 20&ndash;40% of open adoption relationships have effectively ended
          by the time the child is 10, not through formal closure but through
          attrition: unreturned messages, changed numbers, and no contact for long
          enough that the relationship no longer exists in practice.
        </p>
        <p className="mt-4 text-warm-700">
          What this means for the child depends enormously on how it is handled:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "A child whose birth parent was reliable and present and then disappeared without explanation experiences this as a loss and may experience self-blame. This is particularly hard when the child was old enough to have formed a relationship.",
            "A child whose contact was always sporadic and who has been age-appropriately told that the birth parent has a complicated life is better prepared for periods of absence.",
            "A child whose adoptive parents have spoken warmly of the birth parent throughout, and who has letters and photos to return to, has more resources for processing disappearance than a child in a closed adoption who has no information at all.",
            "Adoptive parents should save contact information, correspondence, and photos regardless of current contact frequency — this material matters to the adoptee at later developmental stages even if it does not matter much to the child right now.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Birth parents who have been absent and then re-emerge when the adoptee is
          older (particularly in adolescence or adulthood) is a separate phenomenon.
          This is common. When it happens, the adoptee&rsquo;s response is their own
          to determine &mdash; and adoptive parents who have maintained a positive
          narrative about the birth parent throughout childhood are better positioned
          to support the reunion process without it being destabilizing.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Legal options when open adoption agreements are violated
        </h3>
        <p className="mt-4 text-warm-700">
          In states where post-adoption contact agreements are enforceable, a party
          who materially violates the agreement can be brought back to court. The
          standard courts use is &ldquo;best interests of the child&rdquo; &mdash;
          meaning the court will not simply enforce the agreement mechanically but
          will assess whether enforcement serves the child&rsquo;s interests at the
          time of the proceeding.
        </p>
        <p className="mt-4 text-warm-700">
          In practice, courts are reluctant to force contact that the child is
          resisting or that has become harmful. Courts are more willing to hold
          parties to obligations that they voluntarily undertook and have no good
          reason to breach. Document everything: contact attempts, responses, reasons
          for any modification, and the child&rsquo;s expressed preferences. Before
          any court action, attempt mediation.
        </p>
        <p className="mt-4 text-warm-700">
          In states where agreements are not enforceable, your legal options when
          the agreement is violated are essentially limited to: negotiation, mediation,
          and letting the non-compliant party know you take the agreement seriously
          even if courts cannot enforce it. This is a real limitation. It is also
          why the quality of the initial match, the relationship between the parties,
          and the clarity of the written agreement matter so much.
        </p>

        {/* ================================================================ */}
        {/* SECTION 8: FAMILY STRUCTURES */}
        {/* ================================================================ */}
        <h2
          id="family-structures"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          8. Open adoption and different family structures
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Single parents and open adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Single adoptive parents face a specific dynamic in open adoption: they are
          managing the birth family relationship alone, without a partner to confer
          with before visits, debrief with after, or share the emotional labor of
          the relationship. This is manageable but requires deliberate support
          structures.
        </p>
        <p className="mt-4 text-warm-700">
          Several factors are worth addressing specifically for single parents:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Safety and support at visits. Having a trusted friend or family member at early visits reduces the vulnerability of managing visit logistics, potential conflict, and child management alone. This is practical, not paranoid.",
            "The child's questions about having one parent may intersect with their questions about birth family in complex ways. A child raised by a single parent who places her child is more likely to have a birth parent who is also a single mother — this can generate complex questions about what single parenthood means and why it worked out differently for different people.",
            "Support network. Single parents are more vulnerable to burnout in the relational labor of open adoption. Having other adoptive parents, a therapist, or a post-adoption support group is important.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Transracial adoption and open adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Open adoption takes on additional significance in transracial adoption, where
          the birth family may represent the child&rsquo;s only ongoing connection
          to their racial and cultural community if the adoptive family does not share
          their heritage.
        </p>
        <p className="mt-4 text-warm-700">
          The Evan B. Donaldson Adoption Institute&rsquo;s work on transracial adoption
          identifies cultural connection as a critical developmental need for transracially
          adopted children. Birth family contact can serve this need directly &mdash;
          but only if the adoptive family approaches it with this lens rather than
          simply as a contact obligation. A Black child adopted by a white family who
          has ongoing contact with their Black birth family has an irreplaceable
          resource for racial identity development. An adoptive family that allows that
          contact to drift because of the logistical difficulty or their own anxiety
          is allowing something significant to lapse.
        </p>
        <p className="mt-4 text-warm-700">
          Specific considerations in transracial open adoption:
        </p>
        <ul className="mt-4 space-y-4 text-warm-700">
          {[
            "Birth family contact is not a substitute for deliberate community connection — an adoptive family of a different race needs to be actively building community with people who share the child's heritage, not relying on birth family visits as the child's sole cultural connection.",
            "Adoptive parents in transracial adoptions need to have done more of their own work on race — their own blind spots, their assumptions, their comfort level — before and during the open adoption relationship. A birth parent who is receiving letters and visits from a white family raising their child of color is attuned to things many white adoptive parents are not aware they are communicating.",
            "The child's questions about race will intersect with their questions about birth family. Having language for both simultaneously — 'Your birth mother is Black, like you. Part of who you are comes from her and her family' — integrates the identity work rather than separating it.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          LGBTQ+ adoptive parents and birth parent relationships
        </h3>
        <p className="mt-4 text-warm-700">
          LGBTQ+ families in open adoption face a specific question that same-sex
          couples navigated before marriage equality and that continues to be relevant
          in certain matching contexts: the birth parent chose this family, or did
          not specifically choose based on the adoptive parents&rsquo; sexual
          orientation, and now has to navigate their own feelings about it in the
          relationship.
        </p>
        <p className="mt-4 text-warm-700">
          Most domestic infant agencies that serve LGBTQ+ families work with birth
          parents who are explicitly comfortable with or supportive of LGBTQ+
          parenting. But &ldquo;comfortable at the time of matching&rdquo; and
          &ldquo;comfortable ten years later when family dynamics have shifted&rdquo;
          are not the same thing. Birth parents who come from conservative religious
          backgrounds may have conflicting feelings over time; LGBTQ+ adoptive
          parents need to be prepared for that complexity rather than assuming the
          initial match is a complete picture.
        </p>
        <p className="mt-4 text-warm-700">
          More commonly, the open adoption relationship between LGBTQ+ families and
          birth parents functions similarly to any open adoption relationship: it
          depends on communication quality, contact consistency, and the adoptive
          parents&rsquo; genuine commitment to the birth parent&rsquo;s role in the
          child&rsquo;s life. The research base on open adoption does not specifically
          address LGBTQ+ families at scale, but clinical literature and practitioner
          experience suggests no fundamental differences in the dynamics.
        </p>
        <p className="mt-4 text-warm-700">
          One specific consideration: children in LGBTQ+-parented families who are
          navigating questions about their family structure at school are doing this
          simultaneously with questions about adoption. The child&rsquo;s birth
          family gives them a narrative of &ldquo;I have two moms who love me, and
          I also have a birth mother who loves me&rdquo; &mdash; which is a complex
          sentence that requires the adults in the family to have worked through how
          to present it clearly and without apology.
        </p>

        {/* CLOSING */}
        <div className="mt-16 rounded-lg border border-warm-300/40 bg-cream-100 px-6 py-8">
          <h2 className="font-serif text-2xl tracking-tight text-ink">
            The bottom line
          </h2>
          <div className="mt-4 space-y-4 text-warm-700">
            <p>
              Open adoption, done well, is better for children than the closed
              adoption alternative on nearly every outcome measure researchers have
              studied. It is also harder than agencies typically describe at intake.
              It requires ongoing relational labor, honest communication with a person
              who made an extraordinarily painful choice, and the capacity to hold
              complexity &mdash; your own feelings, the birth parent&rsquo;s feelings,
              and eventually your child&rsquo;s feelings &mdash; without defaulting to
              simpler narratives.
            </p>
            <p>
              The families who navigate it best are those who went in with realistic
              expectations: not that it would be easy or that it would feel like
              &ldquo;extra family,&rdquo; but that it would be worth doing because
              their child deserved it. That is what the research supports.
            </p>
          </div>
        </div>

        {/* SOURCES */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl tracking-tight text-ink">
            Key sources
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-warm-700">
            {[
              "Grotevant, H. D., & McRoy, R. G. (1998). Openness in Adoption: Exploring Family Connections. Sage Publications.",
              "Grotevant, H. D., Rueter, M., Von Korff, L., & Gonzalez, C. (2011). Post-adoption contact, adoption communicative openness, and satisfaction with contact as predictors of externalizing behavior in adolescence and emerging adulthood. Journal of Child Psychology and Psychiatry, 52(5), 529–536.",
              "Evan B. Donaldson Adoption Institute. (2012). Openness in Adoption: From Secrecy and Stigma to Knowledge and Connections.",
              "Frasch, K. M., Brooks, D., & Barth, R. P. (2000). Openness and contact in foster care adoptions: An eight-year follow-up. Family Relations, 49(4), 435–446.",
              "Siegel, D. H. (2012). Growing up in open adoption: Young adults' perspectives. Families in Society, 93(2), 133–139.",
              "McRoy, R. G. (1999). Special needs adoptions: Practice issues. Garland Publishing.",
              "Child Welfare Information Gateway. (current). Postadoption Contact Agreements Between Adoptive and Birth Families. U.S. Department of Health and Human Services.",
              "Brodzinsky, D. M. (2006). Family structural openness and communication openness as predictors in the adjustment of adopted children. Adoption Quarterly, 9(4), 1–18.",
            ].map((source) => (
              <li key={source.slice(0, 50)} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                <span>{source}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* NEWSLETTER */}
      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No spam.
          </p>
          <NewsletterForm formId="guide-open-adoption-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
