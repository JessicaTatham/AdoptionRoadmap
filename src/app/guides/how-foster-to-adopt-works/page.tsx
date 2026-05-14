import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "How foster-to-adopt actually works",
  description:
    "The full process, step by step — from first contact with an agency through finalization in court. What actually happens at each stage, and what to expect.",
};


const SLUG = "how-foster-to-adopt-works";
const TITLE = "How foster-to-adopt works";
const SECTION = "Process";

export default function HowFosterToAdoptWorksPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "how-foster-to-adopt-works", title: "How foster-to-adopt works", description: metadata?.description as string ?? "", section: "Process" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "How foster-to-adopt works", url: "https://adoptionroadmap.com/guides/how-foster-to-adopt-works" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">Guides</Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">Guide</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            How foster-to-adopt actually works
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            The full process, step by step. From your first call to an agency through the day a judge signs the decree. What happens at each stage, and what to expect.
          </p>
          <p className="mt-4 text-sm text-warm-500">20 min read · Last updated May 2026</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* Intro */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            Foster-to-adopt is not one thing. Most people use the term to mean concurrent placement: a child is placed with you for foster care while the state is still working toward reunification with their birth family. Adoption is the backup plan, not the primary goal. That&rsquo;s an important distinction, and it shapes everything about how the process works.
          </p>
          <p>
            There&rsquo;s a second meaning: an adoptive placement of a child who is already legally free. That&rsquo;s more straightforward, but it&rsquo;s also rarer. Most families who go through the foster care system start with concurrent placements, where the outcome isn&rsquo;t guaranteed.
          </p>
          <p>
            This guide walks through the whole process. Start to finish, the way it actually unfolds.
          </p>
        </div>

        {/* What it actually is */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">What you&rsquo;re signing up for</h2>
        <p className="mt-5 text-warm-700">
          With a concurrent placement, you&rsquo;re agreeing to two things at once. You&rsquo;re a foster parent first. You support the child while the state tries to reunify them with their birth family. If reunification fails, you&rsquo;re the family who adopts.
        </p>
        <p className="mt-4 text-warm-700">
          At the moment a child moves in, you often don&rsquo;t know which path it will be. Most of the time, you&rsquo;ll be told it&rsquo;s &ldquo;high legal risk&rdquo; or &ldquo;moderate legal risk,&rdquo; which is the system&rsquo;s way of saying: reunification is still the goal, but the situation is uncertain.
        </p>
        <p className="mt-4 text-warm-700">
          Families who can&rsquo;t tolerate that uncertainty do better waiting for a child who is already legally free. That wait is longer and placements are less common, but the outcome is clear from day one.
        </p>

        {/* Getting started */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Getting started: state vs. private agency</h2>
        <p className="mt-5 text-warm-700">
          You have two routes into the system: work directly with your state or county child welfare agency, or work with a private agency that&rsquo;s contracted with the state.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-stone-400/40 p-5">
            <p className="text-sm font-medium text-ink">State / county directly</p>
            <ul className="mt-3 space-y-2">
              {[
                "More direct access to case files and caseworkers",
                "No agency markup on services",
                "Slower — larger caseloads, longer response times",
                "Less hand-holding through the process",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-stone-400/40 p-5">
            <p className="text-sm font-medium text-ink">Private agency (contracted with state)</p>
            <ul className="mt-3 space-y-2">
              {[
                "Typically faster, more responsive",
                "More support through training and licensing",
                "Some are religiously affiliated — ask about nondiscrimination policies",
                "The children still belong to the state regardless",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-warm-700">
          To find your state&rsquo;s public child welfare agency: <a href="https://www.acf.hhs.gov/cb/state-human-services-agencies" className="text-teal-600 hover:text-teal-700" target="_blank" rel="noopener noreferrer">acf.hhs.gov/state-human-services-agencies</a>. Private agencies in your area will show up in your state&rsquo;s licensed agency directory, which each state publishes separately.
        </p>

        {/* Orientation */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Orientation</h2>
        <p className="mt-5 text-warm-700">
          Most agencies start with an orientation session, typically two to four hours. It covers what the foster care system is for (reunification first, adoption second), what children in care have experienced, and what the licensing process looks like.
        </p>
        <p className="mt-4 text-warm-700">
          It&rsquo;s also a screening. Workers are paying attention to how you respond to certain things. Can you tolerate ambiguity about outcomes? Do you have rigid expectations about what a child should look like or act like? How do you talk about birth parents? Contempt or dismissiveness toward birth families is a real red flag for caseworkers.
        </p>
        <p className="mt-4 text-warm-700">
          You don&rsquo;t need to pretend you have no preferences. But the families who do well in this process genuinely understand that reunification is the goal, not an obstacle.
        </p>

        {/* Application */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The application</h2>
        <p className="mt-5 text-warm-700">
          After orientation, you submit a formal application to become a licensed foster/adoptive home. The application triggers background checks on everyone in your household over 18.
        </p>
        <p className="mt-4 text-warm-700">
          Some criminal history causes automatic disqualification. Federal law requires it:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Felony conviction for child abuse or neglect",
            "Felony conviction for spousal abuse",
            "Felony conviction for any crime against a child",
            "Felony conviction for rape, sexual assault, or homicide",
            "Felony conviction for physical assault, battery, or drug-related offense within the past five years",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Non-automatic disqualifiers are a different matter. Old misdemeanors, prior CPS involvement, mental health history — these don&rsquo;t automatically disqualify you. They require explanation and context. Be upfront rather than hoping it won&rsquo;t come up. It will.
        </p>

        {/* Training */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Training: PRIDE and its equivalents</h2>
        <p className="mt-5 text-warm-700">
          Most states use a training model called PRIDE (Parent Resources for Information, Development, and Education) or something equivalent. Expect roughly 27 hours of training, spread across four to ten weeks.
        </p>
        <p className="mt-4 text-warm-700">
          The training covers five competency areas:
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Competency area</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">What it covers</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Protecting and nurturing", "Recognizing signs of trauma and developmental delay; creating physical and emotional safety"],
                ["Meeting developmental needs", "How abuse and neglect affect development; catching kids up; working with schools"],
                ["Supporting birth family relationships", "Managing visits, navigating your feelings, keeping the child&rsquo;s identity intact"],
                ["Permanency planning", "Understanding reunification vs. adoption timelines; your role in either outcome"],
                ["Working as part of a team", "Caseworkers, CASA volunteers, therapists, attorneys — who does what"],
              ].map(([area, detail]) => (
                <tr key={area} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm font-medium text-ink">{area}</td>
                  <td className="px-5 py-4 text-sm text-warm-700" dangerouslySetInnerHTML={{ __html: detail }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-warm-700">
          Training is also an observation period. Workers notice who gets defensive when challenged, who has rigid ideas about parenting, and who can sit with discomfort. The things said in training that are real: reunification is the actual goal, and a child&rsquo;s behavior will sometimes feel like rejection. Both of those things are true.
        </p>

        {/* The wait */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The wait and how matching works</h2>
        <p className="mt-5 text-warm-700">
          You don&rsquo;t choose a child from a list. The child&rsquo;s caseworker makes the match, based on your approved profile: the age range you&rsquo;re licensed for, how many children you can take, your living situation, your pets, your location, and your stated openness.
        </p>
        <p className="mt-4 text-warm-700">
          Your &ldquo;openness profile&rdquo; is the thing that matters most for wait time. The more open you are to different ages, sibling groups, and medical or behavioral needs, the more calls you&rsquo;ll get and the shorter your wait. Be honest about it. Accepting a placement that&rsquo;s beyond what you can handle doesn&rsquo;t help the child.
        </p>
        <p className="mt-4 text-warm-700">
          What federal data actually shows about wait times:
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Child profile</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Typical wait for placement</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Notes</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Infants who are legally free", "1 to 3 years", "Very rare. High competition from many approved families."],
                ["Toddlers (legally free)", "6 to 18 months", "Demand still exceeds supply significantly."],
                ["School-age children", "Weeks to a few months", "Shorter waits for families open to this age group."],
                ["Teenagers", "Sometimes days", "Families willing to parent teens are in short supply."],
                ["Sibling groups", "Weeks to months", "Families open to sibling groups are sought after actively."],
              ].map(([profile, wait, note]) => (
                <tr key={profile} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm font-medium text-ink">{profile}</td>
                  <td className="px-5 py-4 text-sm text-warm-700">{wait}</td>
                  <td className="px-5 py-4 text-sm text-warm-500">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-warm-500 text-sm">
          AFCARS data. The average time from removal to adoption has been near 2.5 to 3 years in recent federal reporting.
        </p>

        {/* Referral call */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">The referral call</h3>
        <p className="mt-4 text-warm-700">
          When a caseworker thinks you might be a match, they call you with basic information about the child. Emergency placements can mean you have a few hours to decide. Planned placements typically give you 24 to 72 hours. Pre-adoptive placements may give you several days.
        </p>
        <p className="mt-4 text-warm-700">
          You can say no. But declining placements that clearly fit your profile starts to affect your standing. If you&rsquo;re repeatedly unavailable for placements that match what you said you were open to, caseworkers will move on to families who are actually available.
        </p>

        {/* Legal risk */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Legal risk placements</h2>
        <p className="mt-5 text-warm-700">
          A &ldquo;legal risk&rdquo; placement means a child has been placed with you with the intent to adopt, but the termination of parental rights (TPR) isn&rsquo;t final yet. There are degrees:
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Risk level</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">What it means</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["High legal risk", "Reunification is still possible. TPR hasn't been filed. The child is with you as a foster placement."],
                ["Moderate legal risk", "A TPR petition has been filed. Court proceedings are underway."],
                ["Low legal risk", "TPR has been granted but the ruling could still be appealed."],
              ].map(([level, meaning]) => (
                <tr key={level} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm font-medium text-ink">{level}</td>
                  <td className="px-5 py-4 text-sm text-warm-700">{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-warm-700">
          When you get a referral call for a legal risk placement, ask these questions:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Has a TPR petition been filed?",
            "Are the birth parents currently compliant with their service plan?",
            "Are there relatives being assessed for placement?",
            "Has ICPC (Interstate Compact on the Placement of Children) been submitted for any out-of-state family members?",
          ].map((q) => (
            <li key={q} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          You won&rsquo;t always get clear answers. But asking puts you in a better position to understand what you&rsquo;re walking into.
        </p>

        {/* Supervision period */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">After placement: the supervision period</h2>
        <p className="mt-5 text-warm-700">
          In most states, there&rsquo;s a six-month supervision period before finalization. If you&rsquo;ve had the child in your home as a foster placement for six months or more already, some states will waive this requirement.
        </p>
        <p className="mt-4 text-warm-700">
          During supervision, a worker visits monthly. They&rsquo;re building the post-placement report that goes to the court. Contact them between visits if something significant happens. Don&rsquo;t wait for the next scheduled visit.
        </p>

        {/* Concurrent planning */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Living with concurrent planning</h2>
        <p className="mt-5 text-warm-700">
          This is the part of foster-to-adopt that's hardest to prepare for. You&rsquo;re simultaneously supporting a child&rsquo;s relationship with their birth family and preparing for the possibility that you might become their permanent family.
        </p>
        <p className="mt-4 text-warm-700">
          Signs the case is moving toward reunification:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Birth parents are consistently completing their service plan",
            "Visit frequency is increasing and going well",
            "The court is extending timelines to give more time for services",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          Signs the case is moving toward adoption:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Birth parents are missing services or visits",
            "The child is approaching or past 15 of the 22 months in care threshold",
            "A TPR petition has been filed",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          These signals aren&rsquo;t guarantees. Cases take unexpected turns. Courts grant extensions. Relatives emerge. Birth parents have hard periods and then stabilize. The families who handle this best are the ones who genuinely accepted the uncertainty before placement, not after.
        </p>

        {/* Visits */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Birth family visits</h2>
        <p className="mt-5 text-warm-700">
          Early in a foster placement, visits between the child and their birth family typically happen one to two times per week at a neutral location. You transport the child in most cases.
        </p>
        <p className="mt-4 text-warm-700">
          You observe how the child is doing before and after visits. You document their emotional state. You don&rsquo;t coach them on what to say, and you don&rsquo;t interrogate them when they get back.
        </p>
        <p className="mt-4 text-warm-700">
          This is often the hardest part. You may have complicated feelings about the birth family. You may watch the child struggle after visits. You still do the work of supporting the relationship. That&rsquo;s what the role requires.
        </p>

        {/* TPR */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Termination of parental rights</h2>
        <p className="mt-5 text-warm-700">
          TPR is the legal step that makes a child free to be adopted. There are two types:
        </p>
        <p className="mt-4 font-medium text-ink">Involuntary TPR</p>
        <p className="mt-2 text-warm-700">
          The state files a petition. The standard is clear and convincing evidence. Grounds vary by state but typically include abandonment, failure to maintain contact or support, chronic abuse or neglect, and conviction of certain crimes. A hearing is held. The birth parents can contest it.
        </p>
        <p className="mt-4 font-medium text-ink">Voluntary surrender</p>
        <p className="mt-2 text-warm-700">
          Birth parents sign a surrender before a judge. After a short waiting period — typically a few days — the surrender is irrevocable. The length of the revocation window varies by state.
        </p>
        <p className="mt-5 text-warm-700">
          After a TPR order is issued, there&rsquo;s still an appeals period. A final, non-appealable order can take six to eighteen months after the initial ruling. Sometimes longer.
        </p>
        <p className="mt-4 text-warm-700">
          What delays it: kin placement assessments, late birth parent compliance that delays the TPR filing, appeals, and ICWA if the child has Native American heritage. ICWA (the Indian Child Welfare Act) sets a higher legal standard for TPR and involves tribal notification and involvement. If ICWA applies, the timeline can extend significantly.
        </p>

        {/* Finalization */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Finalization</h2>
        <p className="mt-5 text-warm-700">
          The finalization hearing is short and celebratory. Fifteen to forty-five minutes. The judge reviews the post-placement report, asks you and the child (if old enough) a few questions, and signs the decree.
        </p>
        <p className="mt-4 text-warm-700">
          After the hearing, there are a handful of practical things to take care of:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Get at least three certified copies of the final decree. You'll need them more than once.",
            "Request an amended birth certificate from your state's vital records office.",
            "Update the child's Social Security record at the SSA (if their name changed).",
            "Add the child to your health insurance within 30 days — this is a qualifying life event.",
            "Update your will and beneficiary designations.",
            "Notify the school with updated legal documentation.",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
              {item}
            </li>
          ))}
        </ul>

        {/* Adoption assistance */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Adoption assistance</h2>
        <p className="mt-5 text-warm-700">
          Most children adopted from foster care qualify for adoption assistance. Negotiate and sign the agreement before finalization. Do not finalize without a signed agreement in hand.
        </p>
        <p className="mt-4 text-warm-700">
          Title IV-E federal adoption assistance includes:
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Benefit</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">What to know</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Monthly maintenance payment", "Up to the foster care rate in your state. Ask for the maximum and document why the child needs it."],
                ["Medicaid", "Continues regardless of your income. This is often the most valuable benefit."],
                ["Non-recurring expense reimbursement", "Up to $2,000 for one-time adoption costs (attorney, home study, court fees)."],
              ].map(([benefit, detail]) => (
                <tr key={benefit} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm font-medium text-ink">{benefit}</td>
                  <td className="px-5 py-4 text-sm text-warm-700">{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-warm-700">
          To negotiate effectively: document every diagnosis and every recommended service. Letters from the child&rsquo;s pediatrician, therapist, and school IEP team carry weight. If the child is in therapeutic foster care, ask specifically about enhanced or therapeutic rates. The initial offer isn&rsquo;t usually the final offer.
        </p>
        <p className="mt-4 text-warm-700">
          <a href="https://www.wearefamiliesrising.org" className="text-teal-600 hover:text-teal-700" target="_blank" rel="noopener noreferrer">Families Rising (wearefamiliesrising.org)</a> publishes guidance on negotiating adoption assistance and appealing denials. It&rsquo;s worth reading before your first meeting with the agency.
        </p>

        {/* Legal status */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The child&rsquo;s legal status between placement and finalization</h2>
        <p className="mt-5 text-warm-700">
          This confuses a lot of families. While a child is in your home before finalization, the state has legal custody. You have physical custody.
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Situation</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">What you can do</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Routine medical care", "You generally have consent authority with your placement authorization letter. Carry it."],
                ["Major medical decisions (surgery, psychiatric hospitalization, starting psychotropic medication)", "Requires agency approval before you can consent."],
                ["Travel outside the country", "Needs both agency and court approval."],
                ["Interstate travel", "Usually just notify the agency. Confirm your state's specific rule."],
              ].map(([situation, action]) => (
                <tr key={situation} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm text-ink">{situation}</td>
                  <td className="px-5 py-4 text-sm text-warm-700">{action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-warm-700">
          Keep your placement authorization letter accessible. It&rsquo;s what allows you to get routine medical care without the state&rsquo;s direct involvement in every appointment.
        </p>

        {/* Timeline summary */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The whole process, compressed</h2>
        <p className="mt-5 text-warm-700">
          Here&rsquo;s roughly how the timeline unfolds from start to finalization for a concurrent placement that ends in adoption:
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Stage</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Typical timeframe</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Orientation + application", "2 to 6 weeks"],
                ["Training (PRIDE or equivalent)", "4 to 10 weeks"],
                ["Home study", "1 to 3 months"],
                ["Licensing approval", "1 to 2 months after home study"],
                ["Wait for placement", "Varies widely (see child profile table above)"],
                ["Concurrent foster placement", "6 months to 2+ years"],
                ["TPR filing and ruling", "6 to 18 months after filing"],
                ["Post-TPR appeals period", "0 to 12 months"],
                ["Post-placement supervision", "6 months (may be waived)"],
                ["Finalization", "1 hearing, same day"],
                ["Total (removal to adoption, avg.)", "2.5 to 3 years"],
              ].map(([stage, time]) => (
                <tr key={stage} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm text-ink">{stage}</td>
                  <td className="px-5 py-4 text-sm text-warm-700">{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-warm-500">
          These are medians, not guarantees. Individual cases vary significantly based on court backlogs, case complexity, and child age.
        </p>

        {/* Closing */}
        <div className="mt-14 space-y-5 text-warm-700">
          <p>
            The families who find this process the most difficult are usually the ones who went in expecting it to be straightforward. It isn&rsquo;t. You&rsquo;ll care about a child whose future you don&rsquo;t control. You&rsquo;ll work alongside birth families you may have complicated feelings about. The system will be slow and sometimes frustrating.
          </p>
          <p>
            The families who come out the other side are the ones who knew all of that going in and chose it anyway. If that&rsquo;s you, the process is navigable.
          </p>
        </div>

        {/* Sources */}
        <div className="mt-14 border-t border-warm-300/40 pt-8">
          <p className="text-xs text-warm-500">
            Sources: AFCARS (Adoption and Foster Care Analysis and Reporting System) federal data; Child Welfare Information Gateway (childwelfare.gov); Indian Child Welfare Act (25 U.S.C. 1901); Families Rising (wearefamiliesrising.org); Title IV-E of the Social Security Act; federal Adoption and Safe Families Act (P.L. 105-89). Timeline data reflects national averages from the most recent AFCARS reporting period.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/guides/foster-to-adopt-vs-domestic-infant" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            ← Foster-to-adopt vs. domestic infant
          </Link>
          <Link href="/guides/adoption-tax-credit" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            Adoption tax credit guide →
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="guide-foster-to-adopt-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
