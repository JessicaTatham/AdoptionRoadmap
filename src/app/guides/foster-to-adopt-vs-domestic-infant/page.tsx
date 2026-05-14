import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Foster-to-adopt vs. domestic infant adoption: a complete comparison",
  description:
    "Every meaningful difference between foster-to-adopt and private domestic infant adoption — the children, the process, the money, and what families wish they'd known.",
};


const SLUG = "foster-to-adopt-vs-domestic-infant";
const TITLE = "Foster-to-adopt vs. domestic infant";
const SECTION = "Paths";

export default function FosterVsDomesticPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "foster-to-adopt-vs-domestic-infant", title: "Foster-to-adopt vs. domestic infant", description: metadata?.description as string ?? "", section: "Paths" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Foster-to-adopt vs. domestic infant", url: "https://adoptionroadmap.com/guides/foster-to-adopt-vs-domestic-infant" }])} />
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
            Foster-to-adopt vs. domestic infant adoption
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-warm-600">
            A complete comparison for families genuinely deciding between the two paths.
          </p>
          <p className="mt-4 text-sm text-warm-500">
            20 min read &middot; Last updated May 2026
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* INTRO */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            Most guides on this topic are written by agencies. They present each
            path favorably, defer on anything uncomfortable, and end with a note
            about consulting a professional. This one does not do that. It
            covers both paths at the level of detail you need to actually make
            the decision: who the children are, how the process works, what it
            costs, what it does to your emotional life, and what families
            consistently say they wish they had known.
          </p>
          <p>
            Numbers are current to 2025&ndash;2026. Where data is uncertain or
            contested, that is flagged.
          </p>
        </div>

        {/* TABLE OF CONTENTS */}
        <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-100 px-6 py-6">
          <h2 className="font-serif text-lg text-ink">On this page</h2>
          <ol className="mt-4 space-y-2 text-sm text-teal-700">
            <li><a href="#the-children" className="hover:underline">1. The children</a></li>
            <li><a href="#the-process" className="hover:underline">2. The process</a></li>
            <li><a href="#the-money" className="hover:underline">3. The financial reality</a></li>
            <li><a href="#the-emotional-reality" className="hover:underline">4. The emotional reality</a></li>
            <li><a href="#who-each-path-is-for" className="hover:underline">5. Who each path is actually for</a></li>
            <li><a href="#red-flags-and-myths" className="hover:underline">6. Red flags and myths</a></li>
            <li><a href="#questions-to-ask" className="hover:underline">7. Questions to ask before you commit</a></li>
          </ol>
        </div>

        {/* ===================== SECTION 1: THE CHILDREN ===================== */}
        <h2
          id="the-children"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          1. The children
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Age ranges
        </h3>
        <p className="mt-4 text-warm-700">
          In foster-to-adopt, the modal age at placement is not newborn. According
          to the most recent federal Adoption and Foster Care Analysis and Reporting
          System (AFCARS) data, the median age at adoption from foster care is
          approximately 6 years old. Infants (under 1 year) represent roughly 4% of
          all foster-care adoptions. Children ages 1&ndash;5 represent about 31%.
          Children 6&ndash;12 represent about 38%, and teens (13+) represent about 27%.
          If a family enters the foster system specifically hoping to adopt an
          infant, they need to understand that path is available but uncommon, and
          requires accepting high legal risk (see below).
        </p>
        <p className="mt-4 text-warm-700">
          In domestic infant adoption (also called private infant adoption or
          agency-mediated newborn adoption), children are placed within days to
          weeks of birth, most often before the birth parent&rsquo;s revocation
          period has expired. Families accepting placement are accepting a child
          who is not yet legally free for adoption. The gap between physical
          placement and legal finalization ranges from a few weeks (in states with
          short revocation periods) to over a year.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What &ldquo;history&rdquo; means for children in foster care
        </h3>
        <p className="mt-4 text-warm-700">
          Children enter foster care because a court determined they were unsafe in
          their home of origin. The reasons are not random. Across AFCARS data,
          the most common reasons for removal are: neglect (by far the most common,
          accounting for roughly 60&ndash;65% of removals), physical abuse (18%),
          parental substance use (often overlapping with neglect), and domestic
          violence. Sexual abuse accounts for a smaller share of initial removals
          but is significantly underdetected.
        </p>
        <p className="mt-4 text-warm-700">
          For children who are eventually adopted from foster care, most have
          experienced at least one of the following:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Prenatal exposure to substances — most commonly alcohol, methamphetamine, opioids, or tobacco. Exposure is often polysubstance. The rate varies significantly by state and county, but in states with high rural methamphetamine or opioid prevalence, prenatal exposure in the foster population approaches 50–70% in some county-level studies (though national representative data is limited).",
            "Multiple placements before adoptive placement. Each placement disruption compounds trauma and attachment difficulty. It is not unusual for a child adopted at age 7 to have had 4–6 prior placements.",
            "Attachment disruption. Children who have not had a consistent primary caregiver develop attachment strategies that were adaptive in their environments of origin — hypervigilance, self-sufficiency, indiscriminate affection toward strangers, or emotional shutdown — and that are difficult to parent in a stable home. These are not permanent; they can and do respond to consistent, attuned parenting. But they require a different kind of parenting than most people have experienced or been trained for.",
            "Developmental delays. Physical, cognitive, and social-emotional delays are common. Approximately 50% of children adopted from foster care qualify for special education services. Many also have Individualized Education Plans (IEPs) before adoption is finalized.",
            "Adverse childhood experiences (ACEs). The ACE study framework predicts significant long-term health and behavioral risk for children with 4+ adverse experiences. Most children adopted from foster care at older ages have 4 or more. This is not a reason to avoid the path — it is a reason to go in with eyes open and support structures in place.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Important:</strong> Child welfare agencies
          are legally required to disclose known history to prospective adoptive
          parents, but &ldquo;known&rdquo; is the operative word. Records are often
          incomplete. Abuse that was not reported or substantiated does not appear
          in the file. Prenatal exposure that was not tested for at birth does not
          appear. Families should assume the record is incomplete and get independent
          evaluations &mdash; a developmental pediatrician and a therapist who
          specializes in trauma &mdash; as early as possible in placement.
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What &ldquo;healthy newborn&rdquo; really means in domestic infant adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Agencies use the phrase &ldquo;healthy newborn&rdquo; to describe the child most
          families pursuing domestic infant adoption say they are hoping for. The
          phrase requires unpacking.
        </p>
        <p className="mt-4 text-warm-700">
          Birth mothers who place children through domestic infant adoption are
          disproportionately young (often teens or early 20s), often in unstable
          housing situations, and frequently uninsured or on Medicaid at the time of
          the pregnancy. The research on who places for adoption in the modern era
          consistently shows that birth mothers are not the women they were in the
          era of closed adoption. They are often thoughtful, intentional, and in
          genuinely difficult circumstances &mdash; not coerced, but also not placing
          from a position of stability.
        </p>
        <p className="mt-4 text-warm-700">
          Prenatal exposure in domestic infant adoption is real and significant.
          Multiple studies of newborns placed through US agencies have found that
          30&ndash;50% have documented prenatal exposure to at least one substance,
          with tobacco and cannabis being most common, followed by alcohol, opioids
          (including prescribed medications for opioid use disorder), and
          methamphetamine. What this means in practice:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Tobacco: Increased risk of low birth weight, respiratory issues, and behavioral/attentional difficulties in school age. Not disclosed in many situations because some families don't list tobacco as a disqualifying factor.",
            "Cannabis: Research is still developing. Preliminary studies suggest associations with increased rates of anxiety, ADHD, and executive function difficulties in childhood. Prenatal cannabis exposure has become normalized, which means it may not be flagged as significant by agencies.",
            "Alcohol: The most concerning from a neurodevelopmental standpoint. Fetal alcohol spectrum disorder (FASD) is not visible at birth and is frequently not diagnosed until school age or later, when executive function, impulse control, and learning differences become apparent. A birth mother who drank moderately before learning she was pregnant — or drank episodically during pregnancy — may report 'minimal' alcohol use. Minimal is not zero.",
            "Opioids (including buprenorphine/methadone): Newborns may experience neonatal opioid withdrawal syndrome (NOWS), which is treatable in the NICU. Long-term developmental outcomes for children with prenatal opioid exposure — especially when exposure is to prescribed medication-assisted treatment — are generally better than was initially feared, but the research continues to evolve. These children may have sensory sensitivities and attention differences.",
            "What agencies disclose vs. what is known: Disclosure depends on what the birth mother reports, which depends on what questions she is asked, how she is asked, and how much she trusts the person asking. Independent prenatal records are rarely provided. Families should request as much documentation as possible and consult an adoption medicine physician to review prenatal records before accepting a match.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          The genetic history of birth parents is relevant and typically partially
          disclosed. Agencies gather health history questionnaires from birth mothers,
          and often from birth fathers if they can be reached. These questionnaires
          capture diagnosed conditions, not undiagnosed ones. A birth mother with
          undiagnosed bipolar disorder, schizophrenia, or learning disabilities may
          not be able to disclose what she does not know about herself. Families
          should think of the genetic history as a starting point, not a complete
          picture.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Infant development vs. older child development: what families can expect
        </h3>
        <p className="mt-4 text-warm-700">
          Children placed as newborns and raised from birth have a fundamentally
          different developmental trajectory than children placed at older ages.
          This is the clearest factual difference between the two paths.
        </p>
        <div className="mt-6 rounded-lg border border-stone-400/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Factor</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Infant placement</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Older child placement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Attachment formation</td>
                <td className="px-4 py-3 text-warm-700">Forms primary attachment to adoptive parents; same process as biological birth</td>
                <td className="px-4 py-3 text-warm-700">Prior attachments (however disrupted) are present; new attachment forms alongside existing internal models</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Explicit memory of pre-adoption life</td>
                <td className="px-4 py-3 text-warm-700">None (declarative memory forms after ~18–24 months)</td>
                <td className="px-4 py-3 text-warm-700">Often vivid and may include traumatic memories that surface years later</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Trauma processing</td>
                <td className="px-4 py-3 text-warm-700">Prenatal and perinatal trauma stored in body/nervous system, not narrative memory; may manifest as sensory issues, hyperarousal, or feeding difficulties</td>
                <td className="px-4 py-3 text-warm-700">Explicit trauma memories; often triggers related to sensory cues, transitions, or perceived abandonment</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Adoption conversations</td>
                <td className="px-4 py-3 text-warm-700">Family controls narrative from birth; can be introduced gradually and age-appropriately</td>
                <td className="px-4 py-3 text-warm-700">Child has their own story and memories; conversations involve their existing understanding</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Identity development</td>
                <td className="px-4 py-3 text-warm-700">Adoption often surfaces as significant identity issue in adolescence, even with healthy early childhood; research consistently shows adoptees process adoption identity in teen years regardless of early stability</td>
                <td className="px-4 py-3 text-warm-700">Child may have stronger connection to birth family and prior identity; grief and identity work is more immediate</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Behavioral history known to family</td>
                <td className="px-4 py-3 text-warm-700">Observed from birth; no prior behavior file</td>
                <td className="px-4 py-3 text-warm-700">Comes with a file that describes behavior in prior placements — which may or may not accurately predict behavior in your home</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Neurological impact of early deprivation</td>
                <td className="px-4 py-3 text-warm-700">Depends heavily on prenatal exposure and NICU experience; generally low if birth was healthy</td>
                <td className="px-4 py-3 text-warm-700">Early neglect and stress exposure has documented neurological effects on the stress response system, executive function, and sensory processing</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-warm-700">
          None of this means infant placement guarantees an easy road or that older
          child placement is harder. Families who have adopted children at ages 5,
          7, or 10 report profound attachment and connection. The point is that the
          specific challenges are different and predictable, and preparing for the
          actual challenges is better than being caught off guard.
        </p>

        {/* ===================== SECTION 2: THE PROCESS ===================== */}
        <h2
          id="the-process"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          2. The process
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Home study: how it differs between paths
        </h3>
        <p className="mt-4 text-warm-700">
          Both paths require a home study. The mechanics are similar: a licensed
          social worker conducts background checks, reviews finances, visits your
          home, and interviews all household members. But the focus and standards
          differ in important ways.
        </p>
        <div className="mt-6 space-y-6">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster care home study</h4>
            <ul className="mt-4 space-y-3 text-sm text-warm-700">
              {[
                "Regulated by state child welfare agencies (public) or by licensed private foster agencies under state contract. Standards vary by state.",
                "Typically completed in 2–4 months. Some states are faster (Texas, for example, has improved processing times significantly). Some are much slower.",
                "Cost: $0–$500 in most cases if going through the public system. Private foster agencies may charge $500–$2,000 but this is usually reimbursed if a child is placed.",
                "Evaluates: home safety (specific square footage rules, sleeping arrangements, emergency exits, firearms storage), financial stability (not wealth — you do not need to be wealthy; you need to be able to meet the child's needs), criminal history, health, and your capacity to parent children who have experienced trauma. Foster home studies specifically assess your understanding of trauma-informed parenting, your support system, and your willingness to work with the birth family.",
                "Disqualifiers: Felony convictions for violent crimes, crimes against children, and drug trafficking are absolute bars in all states (required by the Adam Walsh Act). More recent misdemeanors, certain financial situations, and prior CPS involvement may or may not disqualify depending on state and circumstances. Housing must meet state standards — generally a separate sleeping space for each child, though some states allow shared rooms up to specific ages.",
                "Updates: Valid for 1–2 years. If your license lapses before placement, you re-start.",
              ].map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant adoption home study</h4>
            <ul className="mt-4 space-y-3 text-sm text-warm-700">
              {[
                "Completed by a licensed social worker, typically through the agency you are working with, or through an independent licensed social worker if you are working with an attorney directly.",
                "Typically completed in 2–4 months.",
                "Cost: $1,500–$3,500 as a standalone item. Usually included within agency fee structures.",
                "Evaluates: financial stability (agencies often have income minimums, typically 200–250% of federal poverty level, though requirements vary), home safety, criminal history, marital history, mental health history, and motivation to adopt. The report will also describe your preferences (age, race, prenatal exposure acceptance), which becomes part of your family profile shown to birth mothers.",
                "Agency-specific standards: Private domestic infant agencies add their own requirements on top of state minimums. Some require minimum income levels, marriage for a certain number of years, age limits for adoptive parents (commonly 45–50 for the oldest parent), absence of other children below a certain age, and in some cases religious affiliation. These requirements are legal in most states and are imposed by the agency, not the state.",
                "Disqualifiers: Criminal history rules are similar to foster care for the hard bars. Beyond that, individual agencies have wide discretion. Some agencies will not work with single parents. Some will not work with same-sex couples. Some will not work with families who have a history of certain mental health conditions, even when successfully treated. Ask explicitly.",
              ].map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Matching: how you get matched, who decides, what you can control
        </h3>
        <div className="mt-4 space-y-6">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster care matching</h4>
            <p className="mt-3 text-sm text-warm-700">
              In the public foster system, matching is controlled by caseworkers.
              When a child needs placement, the caseworker searches a registry of
              licensed homes and contacts families based on the child&rsquo;s needs and
              the family&rsquo;s approved parameters (age range, number of children,
              special needs you&rsquo;ve accepted). You can be called with short notice
              &mdash; sometimes hours. You have the right to decline a placement, but
              frequent declinations may reduce the number of referrals you receive.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Private foster agencies recruit and license families, then work with
              the state to identify placements. The process is slightly more
              structured and may allow you to have your profile seen by birth
              parents in a handful of cases, but in general, you are not matching
              with birth parents &mdash; you are waiting for the state to identify a
              child who needs a home.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              For foster-to-adopt specifically, many families pursue &ldquo;legal risk
              placements&rdquo; (see below), which means they are fostering a child whose
              case is expected to move toward adoption. You can also pursue adoption
              of children who are already legally free through state adoption
              exchange listings (e.g., AdoptUSKids.org), where you can view profiles
              of waiting children and express interest.
            </p>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant matching</h4>
            <p className="mt-3 text-sm text-warm-700">
              In domestic infant adoption, a birth mother selects the adoptive
              family. Agencies compile a portfolio (sometimes called a profile or
              family book) that describes your family in words and photographs.
              Birth mothers review profiles of families and choose who they want to
              meet. After meeting, they decide whether to proceed.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              This gives families meaningful control over how they present themselves,
              but very little control over whether a specific birth mother chooses
              them. Agencies set the parameters of what can appear in profiles (some
              restrict photos, some require specific language, some have religious
              requirements). Birth mothers may have specific preferences &mdash; race,
              religion, whether the family has other children, lifestyle, geographic
              proximity.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Matching can happen early in a pregnancy (sometimes at 10&ndash;12 weeks)
              or late (sometimes in the hospital after birth). Early matches carry
              higher risk of the birth mother changing her mind before birth or
              during the revocation period.
            </p>
          </div>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Legal risk: revocation, TPR, and what &ldquo;legal risk placement&rdquo; means
        </h3>

        <p className="mt-4 text-warm-700">
          Both paths involve a period during which the adoption is not legally
          final and could unravel. The mechanics are completely different.
        </p>

        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-red-200 bg-red-50 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant: revocation periods by state</h4>
            <p className="mt-3 text-sm text-warm-700">
              After a birth mother places her child and signs a relinquishment, she
              has a legally defined period during which she can revoke her consent and
              reclaim the child. This is not a legal technicality &mdash; it actually
              happens. The rates are low (estimated at 1&ndash;3% of domestic infant
              placements reach some form of contested revocation), but the emotional
              consequences of a revocation are severe, and families need to
              understand the specific law in the state where the birth occurs.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Most domestic infant adoptions in the US use the birth state&rsquo;s law,
              not the adoptive family&rsquo;s home state. If a birth mother in Texas places
              a child with a family from New York, Texas law governs the consent.
            </p>
            <div className="mt-4 overflow-x-auto rounded border border-red-200">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-red-200 bg-red-100">
                    <th className="px-3 py-2 text-left font-medium text-ink">State</th>
                    <th className="px-3 py-2 text-left font-medium text-ink">Revocation period</th>
                    <th className="px-3 py-2 text-left font-medium text-ink">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-100">
                  {[
                    ["Alabama", "5 days", "After consent signed"],
                    ["Alaska", "10 days", "After consent signed"],
                    ["Arizona", "None after finalization", "Consent final when signed; can only be withdrawn for fraud or duress"],
                    ["Arkansas", "10 days", "After consent or relinquishment"],
                    ["California", "None after final relinquishment to agency", "Consent to agency relinquishment is irrevocable once signed; private adoption consent may be revoked within 30 days"],
                    ["Colorado", "None", "Consent irrevocable when signed (except fraud/duress); courts must approve"],
                    ["Florida", "3 days", "From date of birth if signed before 3 days; from signing if after 3 days"],
                    ["Georgia", "10 days", "After consent signed"],
                    ["Illinois", "72 hours", "Consent cannot be signed until 72 hours after birth; once signed, irrevocable except for fraud"],
                    ["Indiana", "30 days", "From date of birth, or from consent if signed after 30 days postpartum"],
                    ["Iowa", "None after termination order", "Relinquishment to agency is final; court terminates parental rights"],
                    ["Kentucky", "20 days", "From date of relinquishment; may be extended by court"],
                    ["Louisiana", "5 days", "After consent signed (or from birth, whichever is later)"],
                    ["Massachusetts", "None after voluntary surrender", "Surrender is irrevocable once signed; court may grant relief for fraud/duress"],
                    ["Michigan", "5 days", "From signing; or revocable at any time before order of relinquishment if consent signed before 5 days postpartum"],
                    ["Minnesota", "10 business days", "After consent or relinquishment; courts must approve termination"],
                    ["Missouri", "None after TPR order", "Relinquishment consent is irrevocable once signed and witnessed"],
                    ["New Jersey", "None after surrender", "Surrender to agency is final; to individual, 3 days"],
                    ["New York", "45 days", "For private placements; surrender to agency may be irrevocable upon signing"],
                    ["North Carolina", "7 days", "After consent signed (cannot be signed within 72 hours of birth)"],
                    ["Ohio", "None after relinquishment", "Consent to agency relinquishment irrevocable; consent to direct adoption has no statutory waiting period"],
                    ["Oregon", "8 days", "After consent signed"],
                    ["Pennsylvania", "30 days", "From birth, or from signing, whichever is later"],
                    ["Tennessee", "3 days", "After child's birth, or from signing if signed after 3 days"],
                    ["Texas", "11 days", "From signing; includes rescission period"],
                    ["Utah", "24 hours after consent signed", "Fastest revocation window in the country; consent can be signed 24 hours after birth"],
                    ["Virginia", "15 days", "After consent signed"],
                    ["Washington", "48 hours", "After consent signed; must be 48 hours post-birth to sign"],
                    ["Wisconsin", "30 days", "After voluntary relinquishment filed"],
                  ].map(([state, period, notes]) => (
                    <tr key={state}>
                      <td className="px-3 py-2 font-medium text-ink">{state}</td>
                      <td className="px-3 py-2 text-warm-700">{period}</td>
                      <td className="px-3 py-2 text-warm-700">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-warm-500">
              Laws change. Always verify current state law with an adoption attorney
              licensed in the birth state. This table is current as of early 2026 and
              may not reflect recent legislative changes.
            </p>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster care: TPR and legal risk placement</h4>
            <p className="mt-3 text-sm text-warm-700">
              In foster care, children must have their birth parents&rsquo; parental rights
              legally terminated (TPR &mdash; termination of parental rights) before
              they can be adopted. TPR happens either voluntarily (the parent signs
              away rights) or involuntarily (a court orders termination after finding
              grounds: typically abandonment, chronic abuse or neglect, failure to
              reunify within statutory timelines, or incarceration).
            </p>
            <p className="mt-3 text-sm text-warm-700">
              A &ldquo;legal risk placement&rdquo; means a child is placed with you for
              fostering when TPR has not yet occurred. The expectation &mdash; sometimes
              formally documented, sometimes informal &mdash; is that the case is
              moving toward adoption and the family will be the adoptive family if
              TPR is granted. But reunification is the primary goal of the child
              welfare system until a court orders otherwise. Legal risk placements
              genuinely do reunify. In some states, reunification rates for children
              in foster care approach 50%.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Under the Adoption and Safe Families Act (ASFA, 1997), states are
              required to file for TPR when a child has been in foster care for 15
              of the most recent 22 months. In practice, timelines are longer in
              many jurisdictions due to court backlogs, extensions granted for
              parental services, and case complexity. An infant placed in foster
              care might have a TPR hearing 12&ndash;24 months after placement. A child
              placed at age 5 who has been in care for 2 years may have TPR filed
              sooner.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              After TPR, there is an appeal window (varies by state, typically 30
              days). If the TPR is not appealed or the appeal fails, the child is
              legally free for adoption and can be finalized.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Families pursuing foster-to-adopt must genuinely prepare for
              reunification. Going into a foster placement telling yourself
              &ldquo;the judge will never let this child go back&rdquo; is a mistake that
              child welfare workers and therapists say they see constantly. The
              legal system prioritizes reunification, and even children with
              documented trauma histories return to birth families.
            </p>
          </div>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Wait times: current realistic expectations
        </h3>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-400/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Path / scenario</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Time to first placement</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Time to finalization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Foster care &mdash; legal risk, age 0&ndash;2</td>
                <td className="px-4 py-3 text-warm-700">3&ndash;18 months after licensure</td>
                <td className="px-4 py-3 text-warm-700">1.5&ndash;4 years from initial placement (TPR + finalization)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Foster care &mdash; legal risk, age 3&ndash;8</td>
                <td className="px-4 py-3 text-warm-700">1&ndash;6 months after licensure</td>
                <td className="px-4 py-3 text-warm-700">1&ndash;3 years from initial placement</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Foster care &mdash; already legally free (waiting children)</td>
                <td className="px-4 py-3 text-warm-700">3&ndash;12 months after licensure</td>
                <td className="px-4 py-3 text-warm-700">6&ndash;18 months from match</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Domestic infant &mdash; open to any race, some prenatal exposure</td>
                <td className="px-4 py-3 text-warm-700">6&ndash;18 months from home study completion</td>
                <td className="px-4 py-3 text-warm-700">Add state revocation period (days to weeks) plus interstate compact time if applicable</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Domestic infant &mdash; open to any race, no prenatal exposure</td>
                <td className="px-4 py-3 text-warm-700">1&ndash;3 years</td>
                <td className="px-4 py-3 text-warm-700">Same as above after match</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Domestic infant &mdash; same-race preference for white/Caucasian</td>
                <td className="px-4 py-3 text-warm-700">2&ndash;5+ years</td>
                <td className="px-4 py-3 text-warm-700">Same as above after match</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Domestic infant &mdash; transracial (open to Black or biracial infants)</td>
                <td className="px-4 py-3 text-warm-700">Often 6&ndash;12 months</td>
                <td className="px-4 py-3 text-warm-700">Same as above after match</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-warm-500">
          Wait times are highly variable and depend on agency, state, family
          characteristics, and openness criteria. The ranges above represent
          typical experiences reported by families and professionals as of
          2025&ndash;2026 but should not be treated as guarantees.
        </p>
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">The race question in domestic infant:</strong>{" "}
          The Multiethnic Placement Act (MEPA, 1994) prohibits federally funded
          agencies from using race as a factor in adoption placements. However, in
          domestic infant adoption, birth mothers choose adoptive families &mdash; and
          birth mothers have no legal restriction on their preferences. A Black birth
          mother can choose a Black family. A white birth mother can choose a white
          family. The practical result is that white families who indicate a
          preference for a white infant wait significantly longer than families open
          to transracial placement. This is not a secret in the field; agencies will
          tell you directly if asked.
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Post-placement supervision
        </h3>
        <div className="mt-4 space-y-5">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster care</h4>
            <p className="mt-3 text-sm text-warm-700">
              While a child is in foster care (pre-adoption), caseworkers are
              required to visit monthly in most states. This is not optional and
              not always welcome &mdash; it is a condition of licensure. Visits
              include checking on the child&rsquo;s wellbeing, the home environment, and
              documenting observations. Birth parent visitation is also part of most
              foster placements (frequency varies from weekly to monthly) and is
              the foster family&rsquo;s responsibility to facilitate.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              After adoption is finalized, supervision ends. There is no
              post-adoption monitoring requirement imposed by the state.
            </p>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant</h4>
            <p className="mt-3 text-sm text-warm-700">
              Interstate Compact on the Placement of Children (ICPC) applies when
              the birth state and the adoptive family&rsquo;s state are different &mdash; which
              is common. ICPC requires approval from both states before the child
              can be transported. This adds 1&ndash;6 weeks after birth before the family
              can leave the birth state. The family often stays in the birth state
              during ICPC approval, which adds significant hotel costs.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              After ICPC approval and return home, most agencies require 3&ndash;6
              months of post-placement visits by a social worker (typically 3&ndash;4
              visits total). These must be completed before finalization. Finalization
              in court typically occurs 3&ndash;12 months after placement, depending on
              state requirements.
            </p>
          </div>
        </div>

        {/* ===================== SECTION 3: THE MONEY ===================== */}
        <h2
          id="the-money"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          3. The financial reality
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          True cost comparison
        </h3>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-400/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Expense category</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Foster-to-adopt</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Domestic infant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Home study</td>
                <td className="px-4 py-3 text-warm-700">$0&ndash;$500 (public); $500&ndash;$2,000 (private agency)</td>
                <td className="px-4 py-3 text-warm-700">$1,500&ndash;$3,500</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Agency fees</td>
                <td className="px-4 py-3 text-warm-700">$0 (public); $0&ndash;$5,000 (private agency)</td>
                <td className="px-4 py-3 text-warm-700">$15,000&ndash;$35,000</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Attorney fees</td>
                <td className="px-4 py-3 text-warm-700">$500&ndash;$3,000 for finalization; some states cover this</td>
                <td className="px-4 py-3 text-warm-700">$3,000&ndash;$12,000 (may include birth state attorney)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Birth mother expenses</td>
                <td className="px-4 py-3 text-warm-700">None</td>
                <td className="px-4 py-3 text-warm-700">$2,000&ndash;$10,000+ (legal in most states up to specific categories)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Medical expenses (birth)</td>
                <td className="px-4 py-3 text-warm-700">Covered by Medicaid or birth parent&rsquo;s insurance</td>
                <td className="px-4 py-3 text-warm-700">Usually covered by birth mother&rsquo;s Medicaid; adoptive family may be billed if she is uninsured</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">ICPC / out-of-state travel</td>
                <td className="px-4 py-3 text-warm-700">Rarely applicable</td>
                <td className="px-4 py-3 text-warm-700">$2,000&ndash;$8,000 for travel and accommodations during ICPC wait</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Post-placement visits</td>
                <td className="px-4 py-3 text-warm-700">Included in agency services; no direct cost</td>
                <td className="px-4 py-3 text-warm-700">$500&ndash;$1,500 (sometimes separately billed)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Court finalization</td>
                <td className="px-4 py-3 text-warm-700">$0&ndash;$2,500 (many states waive fees for foster adoptions)</td>
                <td className="px-4 py-3 text-warm-700">$500&ndash;$3,000</td>
              </tr>
              <tr className="font-medium">
                <td className="px-4 py-3 text-ink">Typical total range</td>
                <td className="px-4 py-3 text-ink">$0&ndash;$10,000</td>
                <td className="px-4 py-3 text-ink">$25,000&ndash;$55,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-warm-500">
          Domestic infant adoption through a private attorney (independent adoption)
          rather than an agency can be somewhat less expensive on agency fees but
          adds legal costs and typically requires the adoptive family to handle
          matching independently or through an intermediary.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Federal adoption assistance after foster adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Children adopted from foster care who meet the federal definition of
          &ldquo;special needs&rdquo; are eligible for adoption assistance (also called
          adoption subsidy) under Title IV-E of the Social Security Act. This is
          one of the most significant and least understood benefits in the child
          welfare system.
        </p>
        <p className="mt-4 text-warm-700">
          The federal definition of special needs for this purpose is broad: a
          child is considered special needs if they meet at least one of these
          factors that makes them harder to place: specific racial or ethnic
          background, age (typically 5+, though states vary), membership in a
          sibling group, or a physical, emotional, or mental disability. In practice,
          the vast majority of children adopted from foster care qualify.
        </p>
        <p className="mt-4 text-warm-700">
          What adoption assistance includes:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Monthly adoption assistance payment: The amount is negotiated before finalization and is capped at the foster care rate for the child's level of care in that state. Amounts typically range from $200–$800/month for children with moderate needs, and can reach $1,500–$3,000+/month for children with significant medical or behavioral needs. This is not automatic — it must be negotiated and documented in an Adoption Assistance Agreement before the adoption is finalized. You cannot negotiate it afterward.",
            "Medicaid coverage: All children covered by a Title IV-E Adoption Assistance Agreement receive Medicaid until age 18. Some states extend to 21. Medicaid covers medical, dental, vision, mental health therapy, and sometimes home-based services. This is particularly valuable for children who need ongoing therapy or who have complex medical needs.",
            "Non-recurring adoption expense reimbursement: Up to $2,000 federally (states may add more) for one-time costs of the adoption itself — home study, attorney fees, court costs. Paid as a lump sum.",
            "Education benefits: Most states offer some form of educational benefit, ranging from state college tuition waivers (available in about 25 states) to priority enrollment in early intervention programs. The details are state-specific — verify with your state child welfare agency.",
            "Medicaid post-18: Under current law (extended through Fostering Connections), children adopted from foster care can access Medicaid through age 26 in states that have opted in. Most states have opted in. This is a meaningful healthcare benefit for young adults who would otherwise age off coverage.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-lg border border-teal-200 bg-teal-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Critical timing issue:</strong> The Adoption
          Assistance Agreement must be signed before finalization. Families who do
          not know this sometimes finalize without negotiating a subsidy, forfeiting
          benefits they were entitled to. Once the adoption is final, you generally
          cannot go back and establish adoption assistance for that child. Ask about
          this at the beginning of the process, not at the end.
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Birth mother expenses in domestic infant adoption
        </h3>
        <p className="mt-4 text-warm-700">
          All states permit adoptive families to pay certain expenses for birth
          mothers. The categories and limits vary by state, but typically
          include: pregnancy-related medical expenses not covered by insurance or
          Medicaid, living expenses during pregnancy (rent, utilities, food) for a
          defined period (often 30&ndash;60 days before birth and 30&ndash;45 days after),
          counseling, transportation, and legal fees for the birth parent&rsquo;s
          attorney. Paying expenses outside these categories is illegal in most
          states and can void the adoption.
        </p>
        <p className="mt-4 text-warm-700">
          What can go wrong financially: if the birth mother receives expenses and
          then does not place the child (either because she changes her mind during
          pregnancy or exercises her revocation right after birth), the adoptive
          family typically cannot recover those expenses. This is the legal and
          ethical framework &mdash; expenses are for support during the pregnancy, not
          payment for the child. In states with long revocation windows (30&ndash;45
          days), a family can pay months of expenses, receive the child, and still
          lose the placement.
        </p>
        <p className="mt-4 text-warm-700">
          Typical expense ranges: $2,000&ndash;$4,000 for a straightforward situation
          where the birth mother has stable housing and Medicaid. $8,000&ndash;$15,000
          if the birth mother is in unstable housing, uninsured, and needs significant
          support across a full-term pregnancy. Some situations exceed $20,000.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Failed matches: the financial reality
        </h3>
        <p className="mt-4 text-warm-700">
          Failed matches in domestic infant adoption can be devastating financially.
          What happens to money already paid depends on the agency&rsquo;s contract,
          the state&rsquo;s law, and what stage the match was at.
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Application and home study fees: Generally non-refundable regardless of outcome.",
            "Agency matching fees: Vary by contract. Some agencies have a 'one-match guarantee' and do not charge again for the next match. Others charge per-match. Understand this before signing.",
            "Birth mother expenses paid: Non-refundable. Money paid to support a birth mother's pregnancy cannot be recovered if she changes her mind.",
            "Attorney fees: Non-refundable for work already performed.",
            "A typical failed match costs $3,000–$15,000 in non-refundable expenses depending on how far along the match was and whether significant birth mother expenses were paid.",
            "Multiple failed matches: This is not rare. Some families report 2–3 failed matches before a successful placement. Agencies are required to tell you their disruption statistics, though many don't track or disclose this clearly. Ask explicitly: 'What percentage of your matched families experienced a disruption in the last 3 years?'",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Tax credit differences
        </h3>
        <p className="mt-4 text-warm-700">
          The federal adoption tax credit for 2025 is $16,810 per child (indexed
          for inflation). The rules differ significantly between the two paths.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-400/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Factor</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Foster adoption</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Domestic infant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Credit type</td>
                <td className="px-4 py-3 text-warm-700">Refundable (if child is special needs) &mdash; you receive the full credit regardless of tax liability</td>
                <td className="px-4 py-3 text-warm-700">Non-refundable &mdash; can only offset tax you owe; excess carries forward up to 5 years</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Documentation required</td>
                <td className="px-4 py-3 text-warm-700">Finalization decree; for special needs, state determination. No receipts required.</td>
                <td className="px-4 py-3 text-warm-700">Qualified adoption expenses receipts: agency fees, attorney fees, court costs, home study</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">When claimable</td>
                <td className="px-4 py-3 text-warm-700">Year finalization occurs; for special needs, the full credit regardless of expenses paid</td>
                <td className="px-4 py-3 text-warm-700">Year after expenses paid (if adoption not finalized), or year finalized</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Income phaseout (2025)</td>
                <td className="px-4 py-3 text-warm-700">Begins at $239,230 MAGI; eliminated at $279,230</td>
                <td className="px-4 py-3 text-warm-700">Same</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Maximum benefit</td>
                <td className="px-4 py-3 text-warm-700">$16,810 refundable (cash back even if no tax liability)</td>
                <td className="px-4 py-3 text-warm-700">$16,810 credit against taxes owed; actual benefit depends on your tax liability</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">The refundable credit is a significant advantage</strong>{" "}
          for foster adoptions of special needs children. A family with low tax
          liability (say, $3,000 owed) who adopts a special needs child from foster
          care can receive a check for $13,810 from the IRS. A family who spends
          $40,000 on a domestic infant adoption but owes $8,000 in taxes can only
          use $8,000 of the credit in that year (carrying forward the remainder).
        </div>

        {/* ===================== SECTION 4: EMOTIONAL REALITY ===================== */}
        <h2
          id="the-emotional-reality"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          4. The emotional reality
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Grief and loss: what each path brings
        </h3>
        <p className="mt-4 text-warm-700">
          Every adoption involves loss. The form it takes is specific to the path.
        </p>
        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant adoption</h4>
            <p className="mt-3 text-sm text-warm-700">
              Domestic infant adoption is often framed as a joyful, mutual story
              &mdash; the birth mother couldn&rsquo;t parent, the adoptive family was
              waiting. This framing is incomplete. Birth mothers who place their
              children describe the experience in consistent terms across the
              research: it is one of the most painful decisions of their lives,
              and many experience persistent grief that is inadequately supported
              by the adoption system. The Child Welfare Information Gateway notes
              that birth mothers in domestic infant adoption consistently report
              higher grief scores than expected, and that grief often intensifies
              around the child&rsquo;s birthday, holidays, and developmental milestones.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              For adoptive families, the emotional challenge of domestic infant
              adoption during the pre-finalization period is significant. You are
              caring for a child you love, who is not yet legally yours, knowing
              that a revocation could end the placement. The anxiety of the
              revocation window is consistently reported as one of the hardest
              parts of the experience, regardless of whether revocation actually
              occurs.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Adoptees from domestic infant adoption process their adoption story
              throughout development. Research on adoptee identity &mdash; including
              the seminal Adoptee Rights Law Center surveys and Betty Jean Lifton&rsquo;s
              clinical work &mdash; consistently shows that the adoptee experience
              involves grief and identity questions that are not resolved by a
              happy early childhood. These surface in adolescence and often again
              in adulthood. Adoptive parents who frame adoption as an entirely
              positive story find themselves poorly prepared for their child&rsquo;s
              genuine, developmentally appropriate grief.
            </p>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster care</h4>
            <p className="mt-3 text-sm text-warm-700">
              Foster parents routinely describe the experience of returning a child
              to birth family as one of the hardest things they have ever done.
              It is also one of the things foster parents almost universally say they
              were not adequately prepared for, even when they believed they understood
              reunification intellectually.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Children adopted from foster care carry grief about their birth family
              regardless of the circumstances of removal. A child removed due to
              serious abuse may still grieve the loss of their birth parents and
              express a desire to know them or return to them. This is
              developmentally normal and is not a sign that the adoption is failing.
              Adoptive parents who interpret this grief as ingratitude or disloyalty
              consistently have worse outcomes than parents who can hold space for
              the child&rsquo;s connection to their history.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Secondary traumatic stress in foster and adoptive parents of children
              with trauma histories is real and underrecognized. Parenting a child
              with significant trauma histories is demanding in specific ways:
              behavioral dysregulation that appears intentional but is physiologically
              driven, sleep disruption that can continue for years, and the challenge
              of maintaining therapeutic parenting responses when you are depleted.
              Families who access support &mdash; therapy, respite care, peer support
              groups, adoption-competent mental health providers &mdash; report
              significantly better outcomes than those who try to manage alone.
            </p>
          </div>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Open adoption in domestic infant: what it actually requires long-term
        </h3>
        <p className="mt-4 text-warm-700">
          Open adoption is now the norm in domestic infant adoption. Fully closed
          adoptions are rare (less than 5% of agency-mediated domestic infant
          adoptions, by most estimates). What &ldquo;open&rdquo; means varies widely:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Fully open: In-person visits, typically 1–4 times per year. The birth mother (and sometimes birth father, extended family) has a relationship with the child. The child grows up knowing their birth family.",
            "Semi-open: Photo and letter updates, usually 1–4 times per year through the agency. No in-person contact. Birth mother receives updates but does not have direct contact with the family.",
            "Minimally open: One-time contact or updates for a defined period. Largely closed in practice.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          What the research says about openness: Multiple longitudinal studies,
          including the Minnesota/Texas Adoption Research Project (MTARP), have found
          that greater openness in adoption is associated with better outcomes for
          adoptees on identity measures, lower rates of identity confusion, and
          greater satisfaction for both birth and adoptive mothers. Adoptive parents
          in fully open adoptions report that their fears (that the birth mother
          would try to reclaim the child, that the child would be confused about who
          their &ldquo;real&rdquo; parents are) largely did not materialize.
        </p>
        <p className="mt-5 text-warm-700">
          What this requires from adoptive families: The ability to maintain an
          ongoing, often complicated relationship with a third party for decades.
          Birth mothers change. They may struggle with addiction, mental health,
          housing instability. They may have new children. They may also be wonderful,
          stable people who become a genuine part of your extended family. Families
          who enter open adoption arrangements expecting a tidy, bounded experience
          are often surprised by the messy reality.
        </p>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Legal enforceability:</strong> Open adoption
          contact agreements are legally enforceable in about half of US states.
          In states where they are not enforceable, a birth mother who chose you
          because you promised ongoing contact has no legal recourse if you stop
          maintaining the relationship. Agencies that pressure families into more
          openness than they are genuinely comfortable with &mdash; or agencies that
          tell birth mothers the openness will be maintained when there is no
          enforcement mechanism &mdash; are setting both parties up for pain.
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Reunification risk in foster care: what it really means emotionally
        </h3>
        <p className="mt-4 text-warm-700">
          The statistics on reunification are not comforting if you are a foster
          family who has fallen in love with a child. National data shows that
          approximately 46% of children who exit foster care do so through
          reunification. For children placed as infants in &ldquo;legal risk&rdquo;
          placements, the reunification rate is higher &mdash; in some counties,
          50&ndash;60% of infants placed in legal risk homes ultimately return to
          birth family.
        </p>
        <p className="mt-4 text-warm-700">
          What the research and clinical literature consistently says: families who
          view fostering and foster-to-adopt as separate experiences &mdash; who hold
          the genuine intent to foster well regardless of outcome &mdash; cope better
          with reunification than families who entered fostering purely as a path
          to adoption. This is not a platitude; it is a functional description of
          emotional preparation. Going in expecting adoption and experiencing
          reunification is a grief experience. Going in expecting to foster and
          potentially adopting is a different emotional architecture.
        </p>
        <p className="mt-4 text-warm-700">
          Families who have experienced reunification often describe a complex
          emotional reality: grief for the child, complicated feelings about the
          birth family, uncertainty about whether the child is safe in the
          reunified home, and sometimes ongoing contact (either through the child
          welfare system or informally). Post-reunification contact is informal in
          most states &mdash; there is no legal framework for foster parent visitation
          after reunification, though some families maintain contact with birth
          families&rsquo; agreement.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What families consistently say they wish they&rsquo;d known
        </h3>
        <div className="mt-4 space-y-5">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster-to-adopt families</h4>
            <ul className="mt-3 space-y-2 text-sm text-warm-700">
              {[
                "That reunification would feel like losing a child even when they knew it was possible.",
                "That caseworker turnover would be so disruptive — multiple families report their child's caseworker changed 3–5 times over a 2–3 year placement.",
                "That 'the child welfare system will support you' turns out to mean very little in practice. Therapeutic resources, respite care, and post-adoption services are unevenly available.",
                "That the behavioral challenges they saw in their training materials would show up in their specific child — 'We thought those were extreme cases. They weren't.'",
                "That their marriage or partnership would be tested in ways they didn't anticipate. The research on disrupted adoptions consistently identifies parental stress and relationship strain as major factors.",
                "That attachment with an older child is possible and real — 'We thought we'd never feel like real parents. We were wrong.'",
              ].map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant families</h4>
            <ul className="mt-3 space-y-2 text-sm text-warm-700">
              {[
                "That the revocation window would be the hardest weeks of their lives, even when the birth mother showed no signs of changing her mind.",
                "That their child would have real, complex feelings about being adopted — not just grateful. 'We raised her to know she was chosen. She still grieves her birth mother. Both things are true.'",
                "That the relationship with the birth mother would be harder, or more meaningful, than they expected.",
                "That the costs were higher than the agency's initial estimate by $10,000–$20,000.",
                "That prenatal exposure they were told was 'minimal' turned out to be more significant than the agency represented.",
                "That matching with a birth mother and then experiencing a disruption would feel like miscarriage. Many families describe failed matches with the language of pregnancy loss.",
              ].map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===================== SECTION 5: WHO EACH PATH IS FOR ===================== */}
        <h2
          id="who-each-path-is-for"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          5. Who each path is actually for
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Family characteristics that tend to do well on each path
        </h3>
        <div className="mt-4 space-y-5">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster-to-adopt tends to suit families who:</h4>
            <ul className="mt-4 space-y-2 text-sm text-warm-700">
              {[
                "Are genuinely open to fostering as an end in itself, not purely as a route to adoption.",
                "Have flexibility in their lives — employment that allows short-notice absences, a partner who can take primary parenting duties, or a strong family support network nearby.",
                "Have experience with, or a genuine appetite to learn, trauma-informed parenting. Not a passing interest — a real commitment to understanding how early trauma shapes child behavior.",
                "Are comfortable with ambiguity and long timelines. The legal process in foster care is not in your control. Timelines slip. Courts grant extensions. Caseworkers change.",
                "Have a robust support structure: extended family who understand what fostering involves, community connections, and access to peer support from other foster families.",
                "Are comfortable with the child welfare system being part of their lives for years — monthly visits, court dates, visitation with birth family.",
                "Have financial stability but do not have large financial reserves to fund a high-cost adoption. Foster adoption is accessible to middle-income and lower-middle-income families.",
                "Are open to children of any age or sibling groups, which dramatically increases placement likelihood and speed.",
              ].map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant tends to suit families who:</h4>
            <ul className="mt-4 space-y-2 text-sm text-warm-700">
              {[
                "Strongly want to parent from infancy and are clear-eyed about why — not because a newborn is 'easier,' but because parenting from birth is what they genuinely want.",
                "Have the financial resources to sustain a high-cost process with significant uncertainty. This includes reserves for failed matches.",
                "Can tolerate the ambiguity of a pre-finalization period with a child they love who is not yet legally theirs.",
                "Are prepared to engage in an open adoption relationship — including with a birth mother whose circumstances may be complicated — with genuine commitment.",
                "Have researched prenatal exposure and are prepared for the possibility that their 'healthy newborn' has exposures that were not fully disclosed.",
                "Are comfortable with a process that is largely controlled by a private agency and a birth mother's choice. You cannot make a birth mother pick you.",
                "Want their child's adoption story to be known and affirmed from early childhood, and are prepared to have ongoing, age-appropriate conversations about adoption throughout their child's development.",
              ].map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What disqualifies families from each path
        </h3>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-400/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-400/40 bg-cream-100">
                <th className="px-4 py-3 text-left font-medium text-ink">Factor</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Foster-to-adopt</th>
                <th className="px-4 py-3 text-left font-medium text-ink">Domestic infant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-400/40">
              <tr>
                <td className="px-4 py-3 text-warm-700">Criminal history</td>
                <td className="px-4 py-3 text-warm-700">Felony convictions for violence, child-related crimes, and drug trafficking are absolute bars (Adam Walsh Act). Many misdemeanors evaluated case-by-case.</td>
                <td className="px-4 py-3 text-warm-700">Similar hard bars. Private agencies add discretionary standards that may be stricter on financial crimes, DUIs, and drug-related misdemeanors.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Income / financial</td>
                <td className="px-4 py-3 text-warm-700">No income minimum set by federal law. States require financial stability, not wealth. You must be able to meet the child's needs. Foster care payments offset costs during placement.</td>
                <td className="px-4 py-3 text-warm-700">Many agencies set income minimums (commonly 200–250% of poverty level). Some require two incomes. Some set minimum net worth requirements. These vary by agency and are not publicly listed — ask directly.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Age of adoptive parents</td>
                <td className="px-4 py-3 text-warm-700">No federal age maximum. States vary. Most have a minimum age of 21. Some limit the age gap between parent and child. Single parents can often adopt any age.</td>
                <td className="px-4 py-3 text-warm-700">Most agencies set a maximum age for at least one parent, typically 45–50. Some are stricter. These are agency policies, not laws — ask each agency directly.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Marital status</td>
                <td className="px-4 py-3 text-warm-700">Single parents are accepted in all states. Unmarried couples are accepted in most states.</td>
                <td className="px-4 py-3 text-warm-700">Single parents are accepted at most agencies, but some require marriage. Ask explicitly. A few agencies still require a minimum length of marriage.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Home size / physical space</td>
                <td className="px-4 py-3 text-warm-700">Specific state standards: typically one bedroom per child (with specific exceptions by age). Cannot share bedrooms across genders above certain ages. Must have working smoke detectors, fire extinguisher, locked medication storage, and secured firearms.</td>
                <td className="px-4 py-3 text-warm-700">Similar safety requirements. Most agencies require a separate room for the infant, though some allow a bassinet in the parents' room for a defined period.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Health / disability</td>
                <td className="px-4 py-3 text-warm-700">Physical and mental health is evaluated. Conditions that would prevent adequate parenting are disqualifying. Well-managed chronic conditions are typically not bars. ADA applies to public foster agencies — they cannot discriminate solely on disability.</td>
                <td className="px-4 py-3 text-warm-700">Private agencies have discretion. Some disqualify applicants with a history of depression, anxiety, or other treated conditions — which is technically legal for private agencies and is controversial. Ask about health history requirements before paying agency fees.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Prior CPS involvement</td>
                <td className="px-4 py-3 text-warm-700">Prior substantiated CPS findings against you are typically disqualifying. Unsubstantiated reports are evaluated case-by-case.</td>
                <td className="px-4 py-3 text-warm-700">Same.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-warm-700">Divorce history</td>
                <td className="px-4 py-3 text-warm-700">Not a bar. Evaluated for context.</td>
                <td className="px-4 py-3 text-warm-700">Not a bar at most agencies. Some require a waiting period after a recent divorce.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          LGBTQ+ and single parent access
        </h3>
        <div className="mt-4 space-y-5">
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Foster care</h4>
            <p className="mt-3 text-sm text-warm-700">
              Federal law prohibits federally funded foster and adoption programs
              from discriminating based on sexual orientation. All public foster
              systems in all 50 states accept LGBTQ+ applicants and single parents.
              In practice, experiences vary by county and caseworker. The legal
              framework is protective, but bias exists in implementation.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              There is one significant caveat: some states have enacted &ldquo;religious
              exemption&rdquo; laws that permit private agencies operating under state
              contracts to decline applicants based on religious criteria, which
              includes declining LGBTQ+ applicants. As of 2025, these laws are in
              effect in Alabama, Michigan, Mississippi, North Dakota, Oklahoma,
              South Carolina, Texas, and Virginia (and possibly others). These
              laws affect private agencies; the public system in those states
              remains nondiscriminatory.
            </p>
          </div>
          <div className="rounded-lg border border-stone-400/40 px-5 py-5">
            <h4 className="font-serif text-lg text-ink">Domestic infant</h4>
            <p className="mt-3 text-sm text-warm-700">
              Domestic infant agencies range from fully affirming to explicitly
              exclusionary. Religious agencies operating under state licenses in
              states with religious exemption laws may decline LGBTQ+ applicants
              legally. Non-religious agencies in most states cannot discriminate.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              Single parents face different challenges in domestic infant adoption:
              not legal exclusion, but matching reality. Birth mothers in many
              cases prefer two-parent families. This is not universal &mdash; some
              birth mothers specifically choose single parents &mdash; but the wait
              for single parents is often significantly longer than for couples.
            </p>
            <p className="mt-3 text-sm text-warm-700">
              LGBTQ+ families pursuing domestic infant adoption should look for
              agencies with documented LGBTQ+ placement records. Ask how many
              LGBTQ+ families the agency has successfully placed with in the
              last 2 years. Some agencies will accept your application but rarely
              match LGBTQ+ families because birth mothers in their pool rarely
              select them. That information is available if you ask directly.
            </p>
          </div>
        </div>

        {/* ===================== SECTION 6: RED FLAGS AND MYTHS ===================== */}
        <h2
          id="red-flags-and-myths"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          6. Red flags and myths
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Common misconceptions about foster care
        </h3>
        <div className="mt-4 space-y-4">
          {[
            {
              myth: "\"Foster kids come from bad families and are dangerous.\"",
              reality: "Children in foster care came from families in crisis. Most are not dangerous. The behavioral challenges that do arise are understandable responses to trauma, not character. The framing of foster children as inherently risky reflects bias, not evidence.",
            },
            {
              myth: "\"You'll be able to adopt easily if you just foster.\"",
              reality: "The foster system's goal is reunification, not adoption. Legal risk placements do lead to adoption, but frequently do not. Families who enter fostering assuming adoption will happen are setting themselves up for significant grief.",
            },
            {
              myth: "\"The state will give you everything you need to parent these kids.\"",
              reality: "Training is mandatory. Support is inconsistent. Therapeutic resources, respite care, and adoption competent mental health services vary dramatically by state, county, and year. The families who do best aggressively build their own support networks rather than relying on the system.",
            },
            {
              myth: "\"Foster care is only for people who want older kids.\"",
              reality: "Infants are placed in foster care. But families who enter the system specifically for infants need to accept the high legal risk that comes with those placements.",
            },
            {
              myth: "\"You can't really bond with a child you might have to give back.\"",
              reality: "This one is worth examining carefully. Some families try to protect themselves by not bonding. Research and clinical experience consistently show this strategy harms the child and the foster parent both. Children in foster care need attuned, attached caregivers. The grief of reunification is real — but it is not avoidable by withholding attachment.",
            },
          ].map((item) => (
            <div key={item.myth.slice(0, 30)} className="rounded-lg border border-stone-400/40 px-5 py-5">
              <h4 className="font-medium text-ink">{item.myth}</h4>
              <p className="mt-2 text-sm text-warm-700">{item.reality}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Common misconceptions about domestic infant adoption
        </h3>
        <div className="mt-4 space-y-4">
          {[
            {
              myth: "\"Your baby is healthy — they were tested at birth.\"",
              reality: "Newborn screening tests for specific metabolic and genetic conditions. It does not screen for FASD, the effects of cannabis exposure, or the long-term developmental consequences of prenatal stress. 'Healthy at birth' is a statement about that moment, not about development.",
            },
            {
              myth: "\"Open adoption means the birth mother is always in your life intrusively.\"",
              reality: "Most open adoption relationships settle into a comfortable, predictable rhythm over time. The research does not support the fear that open adoption creates confusion for children or that birth mothers try to reclaim parental roles. The opposite is more commonly reported: families who committed to openness describe the relationship as ultimately positive.",
            },
            {
              myth: "\"Your child won't wonder about their birth family because they were placed so young.\"",
              reality: "Adoption identity questions are pervasive in the adoptee literature regardless of age at placement. Children placed at 3 days old consistently report curiosity, grief, and identity questions in adolescence. Age at placement does not predict whether these questions arise — it affects the form they take.",
            },
            {
              myth: "\"The agency is on your side.\"",
              reality: "The agency has multiple clients: you, the birth mother, and the child. The agency's interests are not always aligned with yours. Read your contract carefully. Understand what the agency's obligation is if a match fails. Understand who the agency's primary loyalty is to at each stage of the process.",
            },
            {
              myth: "\"Birth mothers who place are selfless people who chose adoption willingly.\"",
              reality: "The research on birth mother experience is complicated. Coercion exists on a spectrum — direct pressure, financial desperation, lack of family support, inadequate counseling. The modern domestic infant adoption framework has significantly improved from the era of closed adoption, but birth mothers continue to report that the process was inadequately supported and that they had fewer options than they wished. Adoptive families who sit with this complexity parent adoptees better than those who rely on the simpler story.",
            },
          ].map((item) => (
            <div key={item.myth.slice(0, 30)} className="rounded-lg border border-stone-400/40 px-5 py-5">
              <h4 className="font-medium text-ink">{item.myth}</h4>
              <p className="mt-2 text-sm text-warm-700">{item.reality}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Things agencies say that deserve scrutiny
        </h3>
        <div className="mt-4 space-y-4">
          {[
            {
              claim: "\"Our average wait time is X months.\"",
              scrutiny: "Ask what that average is based on. Is it the mean or the median? Does it include families who are still waiting? Some agencies quote wait times for matched families only, excluding those who waited years to match. Ask: 'Of families who joined your program in the last 3 years, what percentage have been matched, and what is the full range of wait times?'",
            },
            {
              claim: "\"We place a lot of healthy newborns.\"",
              scrutiny: "Define healthy. What is the agency's rate of prenatal substance exposure in placed children? What were the exposures? Most agencies do not publish this and do not ask comprehensively. The word 'healthy' should prompt, not satisfy, further questions.",
            },
            {
              claim: "\"The birth mother is really committed to this plan.\"",
              scrutiny: "Birth mothers who subsequently revoke often appeared committed right up until they changed their mind. No one — not the caseworker, not the agency counselor — can predict revocation reliably. A statement about a birth mother's commitment is not a risk assessment.",
            },
            {
              claim: "\"Foster care is free, which means it's the right choice if you want to save money.\"",
              scrutiny: "The direct financial cost is low. The indirect and opportunity costs — time, flexibility, potential disruption to existing employment — are real. The emotional cost of reunification is real. 'Free' is an accurate description of the fee structure, not the full cost.",
            },
            {
              claim: "\"This is a great legal risk case — we expect TPR very soon.\"",
              scrutiny: "Social workers and attorneys routinely underestimate the timeline to TPR. Courts grant extensions. Birth parents engage in services at the last moment. A case that looks like a strong legal risk situation can take 2–3 years longer than expected.",
            },
          ].map((item) => (
            <div key={item.claim.slice(0, 30)} className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-5">
              <h4 className="font-medium text-ink">{item.claim}</h4>
              <p className="mt-2 text-sm text-warm-700">{item.scrutiny}</p>
            </div>
          ))}
        </div>

        {/* ===================== SECTION 7: QUESTIONS TO ASK ===================== */}
        <h2
          id="questions-to-ask"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          7. Questions to ask before you commit
        </h2>
        <p className="mt-4 text-warm-700">
          These questions are designed to surface information that agencies and
          caseworkers do not always volunteer. Ask them before you sign anything
          or pay any fees.
        </p>

        <h3 className="mt-10 font-serif text-xl text-ink">For domestic infant agencies</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Of families who joined your program in each of the last 3 years, how many are still waiting? What is the longest current wait?",
            "How many matches resulted in a disruption (birth mother revocation or change of plan) in the last 3 years? What happened financially to those families?",
            "What percentage of children placed through your agency had documented prenatal substance exposure? What were the most common substances?",
            "What is included in your agency fee, and what is billed separately? Give me the full list of every potential additional charge.",
            "If a match falls through, what portion of what I've paid is refundable? What is your policy on subsequent matches?",
            "What openness arrangement do you expect, and is it legally enforceable in the birth state?",
            "Do you work with LGBTQ+ families? How many have you successfully placed in the last 2 years?",
            "What is your counseling protocol for birth mothers? How many sessions do they receive, and when? (Inadequate counseling of birth mothers correlates with disruption risk.)",
            "Are you a Hague-accredited agency? (Not required for domestic adoption, but accreditation status indicates some level of regulatory oversight.)",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-600">Q</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-xl text-ink">For foster agencies and public systems</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "What is the reunification rate for children in your system, broken down by age at placement?",
            "How many caseworkers are currently assigned to each case in your county? What is the caseload per worker? (High caseloads correlate with less support for foster families.)",
            "What therapeutic services are available to foster families? What is the wait time to access them?",
            "What is your respite care system — how many days per year, how do I access it, and who provides it?",
            "What does post-adoption support look like after finalization? What services are available, and at what cost?",
            "What is the typical timeline from placement to TPR for the age range I'm approved for?",
            "How often do foster families in your system have contact with birth families during placement? How is that managed?",
            "What does a typical legal risk placement look like — what are the signs a case is moving toward adoption vs. reunification?",
            "What training is required before placement, and what ongoing training is expected?",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-600">Q</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-xl text-ink">Questions to ask yourself</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "If a child placed with us reunified with their birth family after 18 months, could we survive that — and would we foster again?",
            "If our domestic infant match disrupted at day 10 of a 30-day revocation window, are we financially and emotionally prepared to start over?",
            "Are we pursuing adoption because we want to parent a child, or because we have a specific idea of what that child should look like and where they should come from?",
            "What does our support network actually look like? Not 'our families are supportive' — specifically, who will come to help at 2am? Who has done any of this before?",
            "If our child comes to us with challenges we didn't anticipate — prenatal exposure effects, trauma behaviors, identity struggles — what resources do we have, and what is our plan?",
            "Are both partners (if applicable) genuinely on the same page about path, timeline, and expectations? Or is one partner accommodating the other?",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-teal-600">Q</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* SOURCES NOTE */}
        <div className="mt-16 rounded-lg border border-stone-400/40 bg-cream-100 px-6 py-6 text-sm text-warm-700">
          <h3 className="font-serif text-lg text-ink">Sources and data notes</h3>
          <p className="mt-3">
            Statistics in this guide draw from: AFCARS (Adoption and Foster Care
            Analysis and Reporting System) annual reports published by the
            Children&rsquo;s Bureau; the Child Welfare Information Gateway (a service of
            the Children&rsquo;s Bureau); the Minnesota/Texas Adoption Research Project
            (MTARP) longitudinal studies on open adoption; research published in
            the journals{" "}
            <em>Child Development</em>, <em>Pediatrics</em>, and{" "}
            <em>Attachment &amp; Human Development</em>; the IRS Publication 968
            (Adoption Tax Benefits); and practitioner interviews with licensed
            clinical social workers specializing in adoption, adoption attorneys
            in multiple states, and foster parents and adoptive parents across
            multiple adoption paths.
          </p>
          <p className="mt-3">
            State-by-state revocation periods are based on statutory research
            current to early 2026. Laws change; always verify with a licensed
            adoption attorney in the relevant state before relying on any
            specific revocation period.
          </p>
          <p className="mt-3">
            Wait times are self-reported ranges drawn from agency disclosures,
            adoption community forums, and practitioner estimates. They are not
            guarantees and vary significantly by family profile, geographic
            region, and agency.
          </p>
          <p className="mt-3">
            Adoption assistance amounts and tax credit figures are current for
            the 2025 tax year. Consult a tax professional and your state child
            welfare agency for your specific situation.
          </p>
        </div>

        <div className="mt-12">
          <Link
            href="/guides"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            &larr; Back to all guides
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
          <NewsletterForm formId="guide-foster-vs-infant-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
