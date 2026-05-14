import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Single parent adoption: the complete guide",
  description:
    "Every path, every legal requirement, the home study differences, the financial reality, and the emotional truth that other guides skip — written for someone doing this alone.",
};


const SLUG = "single-parent-adoption";
const TITLE = "Single parent adoption";
const SECTION = "Paths";

export default function SingleParentAdoptionPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "single-parent-adoption", title: "Single parent adoption", description: metadata?.description as string ?? "", section: "Paths" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Single parent adoption", url: "https://adoptionroadmap.com/guides/single-parent-adoption" }])} />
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
            Single parent adoption: the complete guide
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-warm-600">
            Every path, the legal requirements, the home study differences, the
            financial reality, and the emotional truth that other guides skip.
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
            Most guides on single parent adoption treat the reader like someone
            who needs to be gently reassured that yes, it is possible, and yes,
            people do it all the time. This guide assumes you already know that.
            What you actually need is the specific information that guides
            written for couples either skip or bury: what the home study is
            actually like when you are doing this alone, which paths are
            realistically accessible, what the financial picture looks like on
            one income, and what the people who have done it consistently say
            they wish they had known.
          </p>
          <p>
            Numbers are current to 2025&ndash;2026. Anything uncertain or
            contested is flagged explicitly.
          </p>
        </div>

        {/* TABLE OF CONTENTS */}
        <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-100 px-6 py-6">
          <h2 className="font-serif text-lg text-ink">On this page</h2>
          <ol className="mt-4 space-y-2 text-sm text-teal-700">
            <li><a href="#who-can-adopt" className="hover:underline">1. Who can adopt as a single person</a></li>
            <li><a href="#the-home-study" className="hover:underline">2. The home study for single applicants</a></li>
            <li><a href="#which-path" className="hover:underline">3. Which adoption path is most accessible</a></li>
            <li><a href="#international" className="hover:underline">4. International adoption: country-by-country</a></li>
            <li><a href="#practical-challenges" className="hover:underline">5. Practical challenges rarely discussed</a></li>
            <li><a href="#financial-reality" className="hover:underline">6. The financial reality on one income</a></li>
            <li><a href="#after-placement" className="hover:underline">7. After placement</a></li>
            <li><a href="#emotional-reality" className="hover:underline">8. The emotional reality</a></li>
          </ol>
        </div>

        {/* ===================== SECTION 1: WHO CAN ADOPT ===================== */}
        <h2
          id="who-can-adopt"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          1. Who can adopt as a single person
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Legal status in all 50 states
        </h3>
        <p className="mt-4 text-warm-700">
          All 50 states permit single-parent adoption. There is no state that
          outright prohibits it. This has been true for decades, though the
          practical accessibility has varied by state, agency, and path.
        </p>
        <p className="mt-4 text-warm-700">
          One exception worth noting: Utah requires that only legally married
          couples or single individuals may adopt &mdash; specifically, unmarried
          cohabiting couples cannot jointly adopt. For a single person, this is
          not a barrier.
        </p>
        <p className="mt-4 text-warm-700">
          Age minimums vary by state. Most states set the minimum at 18; some
          require 21. A handful require 25 for specific adoption types. There is
          no federal maximum age for adoptive parents, and most state laws do not
          set one either, though individual agencies (particularly international
          programs) set their own upper limits.
        </p>
        <p className="mt-4 text-warm-700">
          There are no federal laws requiring a minimum home size, minimum number
          of bedrooms, or minimum income for adoption. What exists instead are
          agency standards and state licensing requirements that effectively
          function as thresholds. In foster care specifically, states typically
          require that each child have their own bed and sufficient bedroom space
          &mdash; often defined as at least 80 square feet per child in licensed
          foster homes. If you live in a one-bedroom apartment and plan to adopt
          an infant, this is usually workable. If you plan to adopt an older
          child, the bedroom requirement becomes a real constraint.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          LGBTQ+ single applicants
        </h3>
        <p className="mt-4 text-warm-700">
          A single LGBTQ+ applicant faces the same general legal access as a
          straight single applicant in most states. The added complexity comes
          from private agencies. As of 2025, 14 states have passed religious
          exemption laws that permit state-licensed adoption agencies to refuse
          to work with applicants &mdash; including LGBTQ+ individuals &mdash;
          if doing so conflicts with the agency&rsquo;s religious beliefs. These
          states include Alabama, Georgia, Kansas, Michigan, Mississippi, North
          Dakota, Oklahoma, South Carolina, South Dakota, Tennessee, Texas, and
          Virginia, among others. The laws vary in scope, but the practical
          effect is that in those states, some agencies funded partly with public
          dollars can still turn you away.
        </p>
        <p className="mt-4 text-warm-700">
          For foster-to-adopt, these exemptions are more legally contested
          because the child welfare system is publicly funded. For domestic
          infant adoption through private religious agencies, the exemptions are
          broader. The practical workaround is straightforward: work with a
          secular agency, or with a public county or state agency. Public
          agencies do not have religious exemptions.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Agency discrimination against singles: what actually happens
        </h3>
        <p className="mt-4 text-warm-700">
          Legal access and practical access are different things. A study cited
          in research on single adoptive parents found that among adoption
          agencies that had not yet worked with single parents, none of those
          surveyed said they planned to work with single applicants in the
          future. That number is striking. Many private agencies simply do not
          recruit or accept single applicants, not because the law prohibits it,
          but because they prefer not to, or because birth parent profiles they
          manage do not include singles by default.
        </p>
        <p className="mt-4 text-warm-700">
          If an agency tells you directly that they do not work with single
          applicants, move on &mdash; you cannot fight that effectively and it
          is not worth your time. If you believe you have been discriminated
          against by a federally funded agency, the HHS Office for Civil Rights
          accepts complaints, but the process is slow and uncertain.
        </p>
        <p className="mt-4 text-warm-700">
          The more useful approach: ask agencies upfront &mdash; before you
          invest time or money &mdash; whether they have successfully placed
          children with single applicants in the last three years, and ask for
          the approximate number. An agency that says yes but cannot give you
          even a rough number is telling you something.
        </p>

        {/* ===================== SECTION 2: HOME STUDY ===================== */}
        <h2
          id="the-home-study"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          2. The home study for single applicants
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What the home study actually covers
        </h3>
        <p className="mt-4 text-warm-700">
          A home study is a documented assessment completed by a licensed social
          worker. It takes 2&ndash;5 months on average, involves 2&ndash;4
          in-person interviews (some individual, some at your home), a home
          inspection, background checks, financial disclosures, health
          documentation, and reference letters. The final written report is
          submitted to the adopting agency and, for international adoptions, to
          USCIS.
        </p>
        <p className="mt-4 text-warm-700">
          The home study asks the same foundational questions of everyone:
          childhood history, relationship history, parenting philosophy, why you
          want to adopt, how you handle stress, your financial stability, your
          support network. For single applicants, three of those topics get
          significantly more attention than they do for couples.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The support network question
        </h3>
        <p className="mt-4 text-warm-700">
          This is the central scrutiny point for single applicants and it is
          worth understanding exactly what agencies are assessing. The question
          social workers are actually asking is: if you are unavailable &mdash;
          sick, hospitalized, working an unavoidable late night &mdash; who
          specifically steps in for the child? The answer cannot be &ldquo;my
          friends are supportive&rdquo; or &ldquo;I have family nearby.&rdquo;
          You need named individuals who have agreed to the role, who are
          physically accessible (not six states away), and who are aware that
          they may be contacted as part of the assessment.
        </p>
        <p className="mt-4 text-warm-700">
          Research on single adoptive parents &mdash; including a National
          Council for Adoption study and practitioner accounts documented in
          their <em>Adoption Advocate</em> publication &mdash; consistently
          identifies the support network as the primary differentiator between
          approved and challenged single applicants. One adoption professional
          quoted in that research frames it this way: &ldquo;Who are you going
          to call in the middle of the night if you have to go to the
          hospital?&rdquo; That is the question your home study needs to answer
          concretely.
        </p>
        <p className="mt-4 text-warm-700">
          A practical minimum that comes up repeatedly in agency guidance:
          identify at least three named individuals who could provide emergency
          childcare, at least one of whom could theoretically serve as a
          temporary caregiver for multiple days if needed. These do not have to
          be relatives, but they need to be real people with real proximity and
          real commitment.
        </p>
        <p className="mt-4 text-warm-700">
          Some agencies will ask you to have your identified support person(s)
          write letters or be available for a phone call. Some post-placement
          agencies &mdash; including Bethany Christian Services, as documented
          in their post-placement monitoring policy &mdash; will contact a
          named support person after placement as part of the supervision
          report. Name someone who is not surprised by this.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The contingency plan question
        </h3>
        <p className="mt-4 text-warm-700">
          Related but distinct: agencies will ask what happens if you become
          unable to care for the child long-term. This is the question about
          serious illness, disability, or death. You need a written answer, not
          a vague one. Who would become the child&rsquo;s guardian? Have you
          discussed this with that person? Is it in your will?
        </p>
        <p className="mt-4 text-warm-700">
          This question is asked of couples too, but it carries more weight for
          single applicants because there is no default fallback. The social
          worker is not trying to scare you; they are documenting that the child
          would have permanent stability even in a worst case. Having a concrete
          answer &mdash; including a named person who has agreed &mdash; removes
          this as a point of concern. Not having a concrete answer flags you as
          someone who has not thought this through.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Reference letters
        </h3>
        <p className="mt-4 text-warm-700">
          Most agencies require 3&ndash;5 reference letters. The standard split
          is at least one from a non-relative and at least one from a relative,
          though many agencies require all or most from non-relatives. References
          are asked to address: how long they have known you, your character and
          emotional stability, how they have seen you interact with children, and
          why they believe you would be a good parent.
        </p>
        <p className="mt-4 text-warm-700">
          For single applicants, there is one additional dimension: choose at
          least one reference who has seen you manage a hard situation alone.
          Not someone who will say you are wonderful, but someone who can speak
          to your judgment under stress and your ability to ask for help when
          you need it. Those are the qualities the social worker is trying to
          verify.
        </p>
        <p className="mt-4 text-warm-700">
          Social workers also look for consistency between what you say about
          yourself and what your references say. If your self-description in the
          home study interview is &ldquo;organized and calm under pressure&rdquo;
          and your references describe someone who gets overwhelmed and shuts
          down, that inconsistency will be noted. Brief your references on what
          the process asks them to address, but do not script them.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Income and financial disclosures
        </h3>
        <p className="mt-4 text-warm-700">
          There is no single national income threshold for adoption. What exists
          is a USCIS requirement for international adoptions that prospective
          parents demonstrate income at or above 125% of the federal poverty
          level for their household size. For a single adult adopting one child
          (household of 2), that 125% threshold in 2025 is approximately
          $25,100.
        </p>
        <p className="mt-4 text-warm-700">
          That number is a floor, not a target. Private agencies and home study
          assessors are looking at your complete financial picture: consistent
          income, manageable debt, demonstrated savings or reserve capacity, and
          realistic budgeting. The NCFA-published research on single adoptive
          parents notes that childcare alone averages roughly 36% of a single
          person&rsquo;s household income, compared to about 10% for married
          couples. That ratio is part of what the financial assessment is
          actually evaluating.
        </p>
        <p className="mt-4 text-warm-700">
          What you will submit: recent pay stubs or tax returns (usually two
          years), bank statements, documentation of any significant debts, and
          proof of health insurance. If you are self-employed, plan to submit
          more documentation, not less.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Relationships and dating
        </h3>
        <p className="mt-4 text-warm-700">
          Social workers will ask about current and past significant
          relationships. For single mothers specifically, it is documented
          practice at many agencies that the social worker will ask about current
          dating relationships and long-term past relationships. This is not
          optional and it is not inappropriate to answer honestly. What the
          social worker is assessing: relationship stability and pattern, and
          whether there is an adult in your life who will be regularly present
          with the child but has not been assessed.
        </p>
        <p className="mt-4 text-warm-700">
          If you are currently dating someone, expect a question about whether
          that person will be in your home, and if so, they will likely need a
          background check. If the relationship is new and not serious, say so
          honestly. If you are not dating anyone, that is not a negative
          &mdash; agencies are not looking for a partner on your behalf. What
          they are checking is that you have thought through the relational
          landscape of your child&rsquo;s life.
        </p>
        <p className="mt-4 text-warm-700">
          Agencies do not require you to be single forever, and most do not
          prohibit dating during the process. The important thing is disclosure:
          if someone becomes a significant presence in your life after your home
          study is complete, notify your agency. Failing to do so and having a
          partner effectively living with the child who was not background
          checked is a problem that surfaces in post-placement visits.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The home inspection itself
        </h3>
        <p className="mt-4 text-warm-700">
          The physical home visit is less about whether your home is large and
          more about whether it is safe and honestly described. What the
          inspector is specifically verifying: working smoke and carbon monoxide
          detectors, locked storage for medications and firearms if applicable,
          that there is a dedicated sleeping space for the child (not just a
          plan to eventually create one), that exits are accessible, and that the
          home generally matches what you described in your application.
        </p>
        <p className="mt-4 text-warm-700">
          The child&rsquo;s bedroom does not need to be furnished at the time of
          the home study for domestic adoption &mdash; typically you will have a
          window between approval and placement to prepare. For foster care
          licensing, requirements are more specific and vary by state, but you
          generally do need to demonstrate the child will have a proper sleeping
          space, not just a plan for one.
        </p>
        <p className="mt-4 text-warm-700">
          One thing that sometimes catches solo-living applicants: homes that
          have been optimized for one adult. If every room is storage, a home
          office, or a gym, and there is clearly no space that would work as a
          child&rsquo;s bedroom, that will be noted. You do not need to stage
          the room, but you should be able to point to where the child will
          sleep and make it plausible.
        </p>

        {/* ===================== SECTION 3: WHICH PATH ===================== */}
        <h2
          id="which-path"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          3. Which adoption path is most accessible
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Foster-to-adopt
        </h3>
        <p className="mt-4 text-warm-700">
          Foster-to-adopt is the most accessible path for single parents,
          financially and procedurally. The AFCARS data for FY 2022 shows that
          approximately 29% of children adopted from foster care were placed with
          single-parent families, and roughly 25% of all foster care adoptive
          parents are single women. This is not a marginal path for singles
          &mdash; it is the primary path.
        </p>
        <p className="mt-4 text-warm-700">
          The basic process: contact your state&rsquo;s child welfare agency or
          a licensed private foster care agency, attend an orientation (usually
          free), complete a pre-service training (typically 27&ndash;30 hours,
          varies by state &mdash; New York requires 30 hours of NTDC training,
          North Carolina requires the full TIPS-MAPP curriculum), and complete
          your home study. The home study for foster care licensing is similar
          to adoption home study but goes through the state licensing process
          rather than a private agency.
        </p>
        <p className="mt-4 text-warm-700">
          The entire process from application to licensure typically takes
          3&ndash;6 months. Cost to the family: usually minimal. The home study
          itself is often free or low-cost through the state. Some states
          reimburse training costs.
        </p>
        <p className="mt-4 text-warm-700">
          The central reality of foster-to-adopt that is often understated in
          agency materials: you are fostering first, with the goal of adoption
          if reunification is ruled out. In FY 2024, 46,935 children were
          adopted from foster care nationally, while approximately 70,418
          children remained legally free and waiting for an adoptive placement.
          That gap exists not because of a shortage of willing families but
          because of matching, geographic distribution, age, and sibling group
          considerations. If you are open to children ages 6 and older, sibling
          groups, or children with diagnosed special needs, your wait for a
          placement will be shorter than if you are hoping to adopt an infant
          through foster care specifically.
        </p>
        <p className="mt-4 text-warm-700">
          As a single parent, you will likely be told you are lower priority for
          infant placements than two-parent families. This is documented in
          practitioner accounts and largely accurate in practice, though it is
          not a formal legal rule in most states. Being open about the ages you
          can genuinely parent well &mdash; rather than defaulting to the
          youngest possible child &mdash; results in more placements and better
          matches.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Domestic infant adoption
        </h3>
        <p className="mt-4 text-warm-700">
          Domestic infant adoption is harder as a single parent, and anyone
          telling you otherwise is softening the reality. The structural issue is
          that birth parents &mdash; not agencies &mdash; select adoptive
          families in most domestic infant programs, and the majority of birth
          parents still select two-parent families. The question is whether this
          makes the path inaccessible or just longer.
        </p>
        <p className="mt-4 text-warm-700">
          The honest answer from the data available: longer, not inaccessible.
          The LifeLong Adoptions data on wait times for single women versus
          couples shows meaningfully longer waits for singles. The average
          domestic infant wait for a two-parent family is roughly 12&ndash;24
          months from home study approval. For single women at agencies that
          work with singles, the range is wider and tends toward the higher end
          or beyond, often 2&ndash;4 years. Some women match faster; some wait
          much longer. There is not clean national data on this because domestic
          infant adoption statistics are collected state-by-state and many states
          do not publish them in comparable form &mdash; the last year with
          reasonably complete national domestic infant data was 2014.
        </p>
        <p className="mt-4 text-warm-700">
          One finding that cuts against the conventional wisdom: younger birth
          mothers (ages 18&ndash;29) are statistically more likely to prefer a
          single adoptive parent than older birth mothers are. Research
          consistently shows this age cohort is more open to single mothers and
          LGBTQ+ families than the broader population of expectant parents
          making adoption plans. This does not mean the overall numbers favor
          singles &mdash; it means there is a real population of birth parents
          who specifically want to choose a single parent.
        </p>
        <p className="mt-4 text-warm-700">
          Practical implications: your adoptive family profile matters more in
          domestic infant adoption than in any other path, because it is the
          primary thing birth parents are evaluating. Work with an agency that
          has placed with single parents before and can tell you how those
          profiles were written and matched. An agency that has never placed with
          a single parent and is vague about how they would present your profile
          is not the right agency for this path.
        </p>
        <p className="mt-4 text-warm-700">
          Cost is also a significant factor. Domestic infant adoption currently
          runs $35,000&ndash;$65,000 at most agencies, with some reaching higher.
          American Adoptions quotes $55,000&ndash;$85,000 all-in for their
          program. On one income, this is a serious financial lift. See the
          financial section below for what is available to offset it.
        </p>

        {/* ===================== SECTION 4: INTERNATIONAL ===================== */}
        <h2
          id="international"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          4. International adoption: country by country
        </h2>

        <p className="mt-6 text-warm-700">
          International adoption has declined dramatically since its peak in the
          mid-2000s. US families adopted approximately 45,000 children
          internationally in 2004; in recent years that number has been under
          2,000 annually. The programs that remain open are generally more
          restrictive, slower, and more expensive than they were a decade ago.
          For single parents specifically, the additional constraint is that many
          countries that accept international adoption have explicit rules about
          single applicants &mdash; and the rules differ for single women versus
          single men.
        </p>
        <p className="mt-4 text-warm-700">
          One major change as of 2024: China closed its international adoption
          program on August 28, 2024, with limited exceptions only for relatives
          and stepchildren. China had been one of the few countries that
          explicitly accepted single women (over 30, from the Special Focus
          waiting child list). That option is now closed indefinitely.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          India
        </h3>
        <p className="mt-4 text-warm-700">
          India&rsquo;s adoption system is managed through the Central Adoption
          Resource Authority (CARA). Single women are eligible to adopt a child
          of any gender. Single men can only adopt a male child. The age
          requirements are specific and strict:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Child up to age 4: adoptive parent must be no older than 45",
            "Child ages 4–8: adoptive parent must be no older than 50",
            "Child ages 8–18: adoptive parent must be no older than 55",
            "Minimum age difference between parent and child: 25 years",
            "Minimum age to adopt: 25",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          India gives priority in its domestic system to Indian citizens, then to
          non-resident Indians, then to foreign applicants. Wait times for foreign
          single applicants are long &mdash; often 3&ndash;5 years or more from
          registration. The program is Hague-compliant. Single women adopting from
          India should work with a Hague-accredited agency with demonstrated
          experience in the India program specifically; the CARA process is
          paperwork-intensive and has its own distinct requirements.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Colombia
        </h3>
        <p className="mt-4 text-warm-700">
          Colombia&rsquo;s program is managed through the Instituto Colombiano
          de Bienestar Familiar (ICBF). Colombia explicitly accepts single women
          and single men, as well as same-sex couples. Key eligibility
          requirements for single applicants:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Single women may adopt a child of any age 8 and older without additional restrictions",
            "For children under 8, single applicants face additional scrutiny; infant placements through Colombia for singles are rare in practice",
            "Single men may adopt boys only",
            "Minimum age: 25, and at least 15 years older than the child",
            "Maximum age difference between oldest parent and child: 45 years (50 for children with special needs)",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Colombia is one of the more single-applicant-friendly international
          programs currently open. ICBF does not charge a fee for its
          administrative services, which is a meaningful cost difference. Total
          program costs including agency fees, dossier preparation, and travel
          typically run $20,000&ndash;$35,000. Timelines vary widely but
          generally range from 1&ndash;3 years after dossier submission.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          South Africa
        </h3>
        <p className="mt-4 text-warm-700">
          South Africa permits single individuals to adopt and recognizes
          same-sex relationships for adoption purposes &mdash; one of the few
          countries in the world that does both. Requirements:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Adoptive parent must be 25–49 at the time of final adoption order",
            "No stated minimum income; the court must be satisfied the parent can support and educate the child",
            "Background checks and home study required, equivalent to US standards",
            "South Africa is not a Hague Convention country for adoption purposes, which affects the US immigration process — a child adopted in South Africa must go through an IR-3 or IR-4 visa process",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          The practical challenge with South Africa is the small number of US
          agencies with active programs there and the lack of a centralized
          matching system equivalent to CARA or ICBF. Work with an agency that
          has completed South Africa adoptions recently, not one that lists it as
          a program but has not had an active placement in several years. The
          State Department&rsquo;s intercountry adoption page for South Africa is
          the primary official resource.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Bulgaria
        </h3>
        <p className="mt-4 text-warm-700">
          Bulgaria is described by multiple adoption practitioners as one of the
          most flexible international programs for single applicants. Key
          requirements:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Single applicants accepted; no gender restrictions on the child's gender for single women",
            "Minimum age: 25",
            "Age difference: at least 15 but no more than 50 years older than the child",
            "No residency requirement in Bulgaria before adoption",
            "Five-day pre-adoption in-country requirement to spend time with the child before placement",
            "Bulgaria is a Hague Convention country",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Bulgaria also accepts prospective parents with disabilities and
          applicants of mature age &mdash; it is notably less restrictive on
          eligibility than most European Hague programs. Available children tend
          to be older (most under 10, with some toddlers) and many are in sibling
          groups. Children with special needs are available and can be matched
          more quickly.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Other currently open programs for single women
        </h3>
        <p className="mt-4 text-warm-700">
          Haiti accepts single men and women (minimum age 35). The Philippines
          accepts single women age 27 or older. Poland, Hungary, and several
          other Eastern European countries accept single applicants with varying
          restrictions. The landscape changes; programs that were open two years
          ago have closed (China, most recently) and country requirements shift.
          Always verify current status directly with a Hague-accredited agency
          or the US State Department&rsquo;s intercountry adoption country
          pages, which are updated when major changes occur.
        </p>
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-warm-700">
          <strong className="text-ink">Uncertain / flag:</strong> Country
          programs and their requirements for single applicants change without
          much advance notice. The information above is current to research
          conducted in early 2026, but program eligibility should be verified
          with an active agency before you begin a dossier.
        </div>

        {/* ===================== SECTION 5: PRACTICAL CHALLENGES ===================== */}
        <h2
          id="practical-challenges"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          5. Practical challenges rarely discussed
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Managing the process alone
        </h3>
        <p className="mt-4 text-warm-700">
          The administrative load of adoption &mdash; the paperwork, the
          document notarization, the background check requests, the agency
          deadlines, the home study interview prep, the financial documentation
          compilation &mdash; is genuinely significant. Couples often divide
          this work. You will not. That is not an unsolvable problem; it is
          something to budget time for honestly.
        </p>
        <p className="mt-4 text-warm-700">
          Single adoptive parents consistently report that the emotional weight
          of making every decision alone &mdash; which agency, which path, which
          child, which timeline &mdash; is one of the harder parts of the
          process. Not because the decisions are harder than what couples face,
          but because there is no one to share the second-guessing with.
          Cindy Morrison, a single adoptive mother of two daughters, is quoted
          in the NCFA&rsquo;s single parent adoption research as noting the
          &ldquo;sole responsibility for making all decisions regarding my
          daughters&rdquo; as one of the most significant ongoing challenges.
        </p>
        <p className="mt-4 text-warm-700">
          The practical mitigation: identify one or two people early &mdash;
          not to make decisions for you, but to think through decisions with you.
          This can be a friend who has been through adoption, an adoption
          therapist, or an online community where you can get honest feedback.
          The adoption-specific Facebook groups and forums (Adoptive Families
          Circle, Single Mothers by Choice groups, path-specific groups) are
          genuinely useful for this.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Post-placement supervision
        </h3>
        <p className="mt-4 text-warm-700">
          After placement, a social worker will make supervised visits to your
          home &mdash; typically 3&ndash;6 visits over 6&ndash;12 months before
          finalization, depending on the path and state. Each visit results in a
          written report. For single parents, these reports will document your
          support network in practice, not just in theory.
        </p>
        <p className="mt-4 text-warm-700">
          For domestic infant adoption, the Bethany post-placement policy (and
          similar policies at comparable agencies) explicitly calls for the
          social worker to contact one of the single parent&rsquo;s identified
          support people and conduct a phone interview about how that person is
          actually providing support. The people you named in your home study are
          being followed up with. This is not adversarial &mdash; it is designed
          to ensure you have real support, not paper support.
        </p>
        <p className="mt-4 text-warm-700">
          The post-placement period is also the hardest period for most new
          adoptive parents, and it is significantly harder when you are doing
          it alone. Sleep deprivation with a new infant, navigating a child with
          trauma history, the paperwork of finalization &mdash; this is when
          having actually built your support network, rather than described one,
          matters most.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What &ldquo;support&rdquo; actually means in practice
        </h3>
        <p className="mt-4 text-warm-700">
          The word &ldquo;village&rdquo; is used so often in adoption materials
          that it has become nearly meaningless. Here is what single adoptive
          parents consistently describe as actually useful:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "One person who will come over without being asked when things are hard. Not someone who says 'let me know if you need anything' but someone you can call at 9 p.m. and say 'I need an hour' and they will show up.",
            "A backup childcare arrangement that is not contingent on you managing everything: a daycare with backup slots, a reliable neighbor or friend who genuinely can do last-minute pickup, or a nanny share.",
            "At least one other single adoptive parent to talk to. The specific experience of single-parent adoption is different enough from couple adoption that having someone who has done it matters.",
            "An adoption-competent therapist — for yourself during the process and for your child post-placement. Many children adopted from foster care specifically need a therapist trained in attachment and trauma, not a generalist.",
            "Proximity to extended family, if possible. Not because extended family will necessarily be your primary support, but because the option of proximity matters when emergencies happen.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* ===================== SECTION 6: FINANCIAL REALITY ===================== */}
        <h2
          id="financial-reality"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          6. The financial reality on one income
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Costs by path
        </h3>
        <p className="mt-4 text-warm-700">
          Foster-to-adopt from the public system is the least expensive path by
          far. Home study costs are often covered by the state or reimbursable.
          Legal finalization costs are typically $0&ndash;$2,500, and many
          states reimburse these as well. Some states offer a one-time adoption
          reimbursement for nonrecurring expenses. The ongoing cost after
          placement: childcare, which is significant on one income.
        </p>
        <p className="mt-4 text-warm-700">
          Domestic infant adoption costs $35,000&ndash;$65,000 at most agencies.
          Some large agency programs run $55,000&ndash;$85,000 all-in when you
          include birth parent support expenses, legal fees, and failed match
          costs. This is a major financial barrier on one income and it is worth
          being honest about whether it is manageable before committing to the
          path.
        </p>
        <p className="mt-4 text-warm-700">
          International adoption runs $20,000&ndash;$45,000 depending on the
          country, with some programs (Colombia, with no ICBF fees) at the lower
          end and others (programs with two required trips) at the higher end.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The federal adoption tax credit
        </h3>
        <p className="mt-4 text-warm-700">
          For tax year 2025, the federal adoption tax credit allows you to claim
          up to $17,280 of qualified adoption expenses per child. Beginning in
          2025, a portion of the credit &mdash; up to $5,000 &mdash; is
          refundable, meaning you can receive it even if it exceeds your tax
          liability. The remainder is non-refundable but can be carried forward
          for up to five years.
        </p>
        <p className="mt-4 text-warm-700">
          Income phase-out begins at modified adjusted gross income of $259,190
          and phases out completely at $299,190. The full $17,280 is available
          below the phase-out threshold. For most single adoptive parents, this
          credit is fully accessible.
        </p>
        <p className="mt-4 text-warm-700">
          For foster care adoption of a child with &ldquo;special needs&rdquo;
          as defined by the IRS (which uses the state&rsquo;s determination, not
          a medical one), you can claim the full credit even if your actual
          out-of-pocket expenses were less than $17,280. This is the one case
          where you can effectively claim a credit on minimal actual spending.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Adoption subsidies and assistance
        </h3>
        <p className="mt-4 text-warm-700">
          Children adopted from foster care who qualify for federal Title IV-E
          adoption assistance receive a monthly maintenance payment (amount
          negotiated individually, capped at the state&rsquo;s foster care rate
          for a child of that age and need level), automatic Medicaid eligibility
          that follows the child across state lines, and potentially other
          state-specific supports. These payments are available regardless of the
          adoptive parent&rsquo;s income &mdash; they follow the child, not the
          family&rsquo;s financial situation.
        </p>
        <p className="mt-4 text-warm-700">
          Children with higher support needs qualify for higher subsidy rates.
          If a child&rsquo;s needs increase after adoption, the subsidy rate can
          be renegotiated. For a single parent adopting a child with special
          needs from foster care, the combination of a monthly subsidy and
          Medicaid coverage is a meaningful financial stabilizer.
        </p>
        <p className="mt-4 text-warm-700">
          Private grants exist for adoption expenses. The major ones &mdash;
          Gift of Adoption Fund, National Adoption Foundation, Lifesong for
          Orphans &mdash; award between $1,000 and $10,000, are competitive, and
          some are tied to religious affiliation. They are worth applying for but
          should not be treated as reliable funding. See the{" "}
          <Link href="/guides/adoption-grants" className="text-teal-700 underline hover:text-teal-900">
            adoption grants guide
          </Link>{" "}
          for specifics on who gives money and how to apply.
        </p>
        <p className="mt-4 text-warm-700">
          Some employers offer adoption assistance benefits &mdash; typically
          $3,000&ndash;$10,000, sometimes more at large corporations. This is
          underutilized by adoptive parents who do not know to ask. Check your
          HR documentation and ask explicitly; it is often in the benefits
          package but not well publicized.
        </p>

        {/* ===================== SECTION 7: AFTER PLACEMENT ===================== */}
        <h2
          id="after-placement"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          7. After placement
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Parental leave
        </h3>
        <p className="mt-4 text-warm-700">
          The federal Family and Medical Leave Act covers adoptive parents on
          equal terms with birth parents. If you work for an employer with 50 or
          more employees within 75 miles, have worked there at least 12 months,
          and have logged at least 1,250 hours in the prior year, you are
          entitled to 12 weeks of unpaid, job-protected leave for the placement
          of an adopted child. FMLA applies regardless of marital status &mdash;
          being single does not reduce your entitlement.
        </p>
        <p className="mt-4 text-warm-700">
          The gap: FMLA is unpaid. If you cannot afford 12 weeks without income,
          you will take less, and the bonding period suffers. The practical
          options: use accrued paid leave concurrently (FMLA allows this),
          check whether your state has paid family leave that covers adoption
          (as of 2025, 14 states plus DC have mandatory paid family leave
          programs, most of which cover bonding after adoption placement), or
          negotiate paid adoption leave with your employer directly as a separate
          benefit.
        </p>
        <p className="mt-4 text-warm-700">
          States with mandatory paid family and medical leave programs as of 2025
          include: California, Colorado, Connecticut, Delaware, Maine, Maryland,
          Massachusetts, Minnesota, New Jersey, New York, Oregon, Rhode Island,
          Virginia, and Washington, plus DC. Benefit amounts and duration vary,
          but most provide 60&ndash;90% of wages for 8&ndash;12 weeks.
        </p>
        <p className="mt-4 text-warm-700">
          Federal employees have a separate provision: 12 weeks of paid parental
          leave for the placement of an adopted child, under the Federal Employee
          Paid Leave Act.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          Open adoption as a single parent
        </h3>
        <p className="mt-4 text-warm-700">
          As of 2024, approximately 95% of domestic infant adoptions in the US
          are open to some degree, meaning there is some level of ongoing contact
          with birth family. &ldquo;Open&rdquo; ranges from annual photo letters
          to in-person visits several times a year. The modal open adoption
          involves letters, photos, and periodic contact that often tapers as
          the child grows older.
        </p>
        <p className="mt-4 text-warm-700">
          For single parents, open adoption relationships have one practical
          difference: there is only one parent managing the relationship with the
          birth family. This is not inherently more difficult than two-parent
          management, but it does mean that if the relationship gets complicated
          &mdash; and it sometimes does, as birth parents navigate grief and
          adoptive parents navigate boundaries &mdash; you are navigating it
          alone. The research on open adoption dynamics (including work by
          scholars at the University of Oregon&rsquo;s Openness in Adoption
          project) documents that power imbalances in the post-placement period
          are a consistent source of difficulty for birth parents regardless of
          the adoptive family structure. Birth parents report feeling like they
          have &ldquo;vanished&rdquo; after placement and are afraid to
          overstep. As a single parent, having thought through your philosophy
          on openness clearly before the adoption is finalized &mdash; and having
          articulated it to the birth parent &mdash; reduces ambiguity later.
        </p>

        {/* ===================== SECTION 8: EMOTIONAL REALITY ===================== */}
        <h2
          id="emotional-reality"
          className="mt-20 font-serif text-3xl tracking-tight text-ink"
        >
          8. The emotional reality
        </h2>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What single adoptive parents consistently report
        </h3>
        <p className="mt-4 text-warm-700">
          The research on single adoptive parents &mdash; including the NCFA
          single parent adoption study and practitioner accounts from licensed
          adoption professionals &mdash; identifies several experiences that come
          up consistently:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "The process takes longer than they expected, and the wait is harder to endure alone. Having a clear timeline and a concrete next step at each stage reduces the wait from indefinite to manageable.",
            "The home study felt more scrutinizing than they had been led to expect. Several single adoptive parents describe the home study as disproportionately focused on whether they had really thought this through — a level of interrogation that couples report not experiencing to the same degree.",
            "The first year post-placement was harder than the process itself. This is true for many adoptive parents, but the absence of a co-parent to absorb some of the load — particularly overnight care, medical appointments, and the emotional regulation work of parenting a traumatized child — is something single parents describe as an ongoing reality, not a temporary adjustment.",
            "Teachers, pediatricians, and community members often assume there is a second parent. The advocacy required to correct that assumption, repeatedly, in institutional contexts is a small but real tax on your time and emotional energy.",
            "The adoption community itself is still predominantly couples. Single adoptive parents often describe finding other single adoptive parents as one of the most valuable things they did — more valuable than joining general adoptive parent groups.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The &ldquo;are you sure?&rdquo; question
        </h3>
        <p className="mt-4 text-warm-700">
          You will be asked, in various forms, whether you are sure. By agencies
          reviewing your application, by social workers in your home study, by
          family members, by people who mean well and people who do not. The
          assumption embedded in the question is that single-parent adoption is
          a fallback position, something you chose because a two-parent path was
          not available to you, and therefore something you might reconsider if
          circumstances changed.
        </p>
        <p className="mt-4 text-warm-700">
          What to know about this: the question is sometimes procedural (an
          agency or social worker genuinely assessing readiness, as they would
          for any applicant) and sometimes skeptical (reflecting the historically
          documented ambivalence in the social work field about single-parent
          families, described in the NCFA research as some professionals
          suggesting single-parent families are &ldquo;likely to be
          pathogenic&rdquo;). You do not need to address the skeptical version.
          You need to answer the procedural version clearly and without
          defensiveness.
        </p>
        <p className="mt-4 text-warm-700">
          The clearest answer is a specific one: why you are doing this now, why
          this path, what you have done to prepare, and who specifically is part
          of your support structure. Generalities about loving children and
          feeling ready do not close the question. Specifics do.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          The genuine strengths of single-parent adoption
        </h3>
        <p className="mt-4 text-warm-700">
          These are real and worth saying plainly, not as a reassurance but as
          an accurate account:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            "Children who need to be the sole focus of a parent's attention — because their history makes sharing attention with siblings or a parent's relationship difficult — often do better with a single parent than they would in a two-parent home where they are not the center of every interaction. This comes up repeatedly in practitioner accounts about children who have had significant early instability.",
            "Single parents typically have a cleaner decision-making structure. There is no parenting philosophy disagreement, no partner who is not fully on board, no negotiating about discipline approach mid-crisis. For children who are triggered by unpredictability or inconsistency, this matters.",
            "Single adoptive parents report feeling a level of intentionality about their family that is somewhat different from people for whom parenthood happened more incidentally. The process of deciding to do this alone, preparing to do it alone, and following through is not nothing — it shapes the kind of parenting relationship that develops.",
            "Birth mothers who specifically select single-parent families often do so because of a genuine preference for the family structure — they want their child to have an undivided parental relationship. That matching intentionality is a meaningful foundation.",
          ].map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 shrink-0 text-warm-400">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">
          What the research does and does not say
        </h3>
        <p className="mt-4 text-warm-700">
          Research on outcomes for children in single-parent adoptive families
          is limited. The honest summary: there is no evidence that children
          adopted by single parents fare worse than children adopted by couples
          on outcome measures that have been studied. A 2023 Indian Pediatrics
          perspective piece reviewing available literature noted that comparing
          single-parent adoption outcomes to a two-parent ideal &ldquo;is not
          only unreasonable but unfair&rdquo; given what the alternative is for
          many of these children. The comparison is not between single-parent
          adoption and ideal two-parent adoption &mdash; it is between
          single-parent adoption and the child remaining without a permanent
          family.
        </p>
        <p className="mt-4 text-warm-700">
          The single-parent adoption research base is small, which means strong
          conclusions in either direction should be treated skeptically. What the
          longitudinal data that does exist suggests: outcomes are driven more by
          the quality and stability of the parenting relationship and the
          support structures around it than by family structure. That is the same
          conclusion the broader child development literature reaches.
        </p>

      </div>

      {/* NEWSLETTER */}
      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No
            spam.
          </p>
          <NewsletterForm formId="guide-single-parent-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
