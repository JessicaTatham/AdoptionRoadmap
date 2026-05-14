import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "The adoption home study: what actually happens",
  description:
    "What the home study involves, what you'll be asked, what they're looking for in your home, what disqualifies people, and how to be genuinely prepared.",
};


const SLUG = "home-study";
const TITLE = "The home study";
const SECTION = "Process";

export default function HomeStudyPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "home-study", title: "The home study", description: metadata?.description as string ?? "", section: "Process" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "The home study", url: "https://adoptionroadmap.com/guides/home-study" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">Guides</Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">Guide</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            The adoption home study: what actually happens
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            What the home study involves, what you&rsquo;ll be asked, what they&rsquo;re looking for in your home, what disqualifies people, and how to be genuinely prepared.
          </p>
          <p className="mt-4 text-sm text-warm-500">18 min read · Last updated May 2026</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* Intro */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            The home study is the one part of the adoption process that most prospective
            parents dread without fully understanding what it is. It&rsquo;s not a surprise
            inspection. It&rsquo;s not a test you can fail by having laundry on the couch.
            Understanding what it actually involves changes how you approach it.
          </p>
          <p>
            This guide covers what the process looks like from start to finish: the
            interviews, the home visit, the full document list, what genuinely disqualifies
            people, and what to start working on before you even have a social worker
            assigned.
          </p>
        </div>

        {/* What it is */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">What the home study is</h2>
        <p className="mt-5 text-warm-700">
          A home study is a formal written assessment prepared by a licensed professional
          that evaluates whether you&rsquo;re ready to parent an adopted child. Every
          domestic and international adoption requires one. It serves three purposes: it
          screens for significant concerns, it prepares you for the realities of adoption,
          and it produces a written recommendation that agencies, attorneys, and courts use
          to approve your adoption.
        </p>
        <p className="mt-4 text-warm-700">
          The social worker who conducts it must be licensed by your state AND specifically
          authorized to conduct adoption home studies. Those are two separate requirements.
          An LCSW or LPC in private practice isn&rsquo;t automatically qualified. If you
          hire someone independently, confirm both credentials before you start.
        </p>

        {/* Costs */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">What it costs</h3>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Adoption type</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Typical cost</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["State foster-to-adopt", "$0 – $500"],
                ["Independent domestic", "$1,000 – $2,500"],
                ["Private agency domestic", "$1,500 – $4,500"],
                ["International (Hague-accredited agency)", "$2,000 – $5,000+"],
                ["Update to existing study", "$300 – $1,500"],
              ].map(([type, cost]) => (
                <tr key={type} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-warm-700">{type}</td>
                  <td className="px-5 py-4 font-medium text-ink">{cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Validity */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">How long it&rsquo;s valid</h3>
        <p className="mt-4 text-warm-700">
          For domestic adoptions, a home study is typically valid for 12 to 24 months
          depending on the state and the agency. For international adoptions, USCIS
          requires that the home study be less than six months old at the time of your
          I-800A or I-600A submission. If your process runs long, you&rsquo;ll need an
          update before you can submit.
        </p>
        <p className="mt-4 text-warm-700">
          Don&rsquo;t wait until you&rsquo;re close to expiration. Start renewal 60 to 90
          days before the study expires. A lapsed home study mid-process means you can&rsquo;t
          accept a match until the update is complete.
        </p>

        {/* Interviews */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The interview process</h2>
        <p className="mt-5 text-warm-700">
          Most home studies involve two to four interviews, each running 60 to 90 minutes.
          You&rsquo;ll meet both together and separately. Every adult living in your home
          will be interviewed. Children in the home are typically included in at least one
          session. Your references are contacted independently by the social worker.
        </p>
        <p className="mt-4 text-warm-700">
          Interviews can happen in the office, by video, or during the home visit. The
          home visit itself counts as one of the sessions and usually lasts two to three
          hours when combined with the walkthrough.
        </p>

        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">What you&rsquo;ll be asked about</h3>
        <p className="mt-4 text-warm-700">
          The topics sound broad, but there&rsquo;s a logic to them. The social worker is
          trying to assess self-awareness, consistency between interviews, your capacity
          for attachment, and your openness to a child&rsquo;s history. Here&rsquo;s what
          comes up:
        </p>
        <ul className="mt-5 space-y-3 text-warm-700">
          {[
            ["Childhood and family of origin", "How you were raised, your relationship with your parents, how your family handled conflict. They're not looking for a perfect childhood — they're looking at how you've processed yours."],
            ["Relationship history", "How you and your partner met, how you resolve disagreements, previous marriages or significant relationships. Singles are asked about their support system."],
            ["Discipline philosophy", "How you plan to handle misbehavior, what you experienced as a child, whether you've thought about trauma-informed approaches."],
            ["Mental health history", "Whether you've been in therapy, any diagnoses, medication. Being in therapy is not a problem. See the mental health section below."],
            ["Substance use", "Past and present. Honesty matters more than a clean history."],
            ["Criminal history", "Everything — arrests, charges, convictions. They run your background regardless. Concealment is far worse than disclosure."],
            ["Finances", "Income stability, debt, how you'd afford an adoption, whether you have a plan for extended leave or unexpected costs."],
            ["Motivation for adoption", "What brought you here, how long you've been thinking about it, whether you've grieved other paths if relevant."],
            ["How you'll talk to your child about their story", "This is taken seriously. They want to know you've thought about it and that you won't minimize or hide the child's origins."],
            ["Transracial adoption", "If you're open to or pursuing a child of a different race, how you'll support their racial and cultural identity. What your community looks like."],
            ["Support network", "Who's in your life, who knows you're adopting, who would help in a crisis."],
          ].map(([topic, detail]) => (
            <li key={topic} className="border-b border-stone-400/40 pb-3 last:border-0 last:pb-0">
              <strong className="text-ink">{topic}.</strong>{" "}
              <span>{detail}</span>
            </li>
          ))}
        </ul>

        {/* Separate interviews */}
        <div className="mt-8 rounded-lg border border-stone-400/40 bg-cream-50 px-5 py-4">
          <p className="text-sm font-medium text-ink">On the separate interviews</p>
          <p className="mt-1 text-sm text-warm-700">
            You and your partner will each be interviewed alone. This isn&rsquo;t an
            adversarial trap — it&rsquo;s to make sure your answers are genuinely yours
            and not coordinated. You don&rsquo;t need to give identical answers. You do
            need to be honest and consistent with what you&rsquo;ve said together. If your
            accounts differ significantly on something important, that&rsquo;s what
            triggers follow-up.
          </p>
        </div>

        {/* Home visit */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The home visit: what they actually check</h2>
        <p className="mt-5 text-warm-700">
          The home visit has a specific checklist. Most of it is safety-related. Your
          home doesn&rsquo;t need to be large, professionally cleaned, or impressive.
          Rental properties are fine. Normal lived-in mess is fine. What they&rsquo;re
          checking is safety, not aesthetics.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">What they look for</h3>
        <div className="mt-5 space-y-4">
          {[
            {
              item: "Smoke detectors",
              detail: "Required on every level of the home and outside each sleeping area. Test them before the visit.",
            },
            {
              item: "Carbon monoxide detectors",
              detail: "Required in any home with gas appliances, a garage, or a fuel-burning heater.",
            },
            {
              item: "Fire extinguisher",
              detail: "At minimum one accessible extinguisher, typically in or near the kitchen.",
            },
            {
              item: "Medications locked",
              detail: "This is the most commonly cited deficiency. All medications — prescription and over-the-counter — must be stored in a locked container or cabinet. Not a high shelf. Not a bathroom cabinet with a basic latch. Locked.",
            },
            {
              item: "Firearms",
              detail: "Must be unloaded and locked. Ammunition must be stored separately and also locked. Two separate locks or containers.",
            },
            {
              item: "Pool fencing",
              detail: "If you have a pool, it must be enclosed on all four sides with a self-latching, self-closing gate. A fence on three sides with the house as the fourth wall doesn't meet the standard in most states.",
            },
            {
              item: "Sleeping arrangements",
              detail: "The child needs their own bed — not a pull-out or air mattress as a permanent solution. For infants, the crib must meet post-2011 federal safety standards, meaning fixed sides and slat spacing under 2-3/8 inches. Drop-side cribs don't qualify.",
            },
            {
              item: "Bedroom window egress",
              detail: "Windows in sleeping areas must be operable as an emergency exit. If they're painted shut or blocked, fix that before the visit.",
            },
          ].map(({ item, detail }) => (
            <div key={item} className="flex gap-4">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-500" />
              <div>
                <span className="font-medium text-ink">{item}: </span>
                <span className="text-warm-700">{detail}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-teal-200 bg-teal-50 px-5 py-4">
          <p className="font-medium text-teal-800">What they are not looking for</p>
          <p className="mt-1 text-sm text-teal-700">
            Your home doesn&rsquo;t need to be large. It doesn&rsquo;t need a dedicated
            nursery before the visit. It doesn&rsquo;t need to be professionally cleaned
            or decorated. Normal household mess is not a concern. Renting is fine. A
            small apartment is fine if the sleeping arrangement works. The checklist is
            about safety, not square footage.
          </p>
        </div>

        {/* Documents */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The full document list</h2>
        <p className="mt-5 text-warm-700">
          Gathering documents is where most of the timeline lives. This is the complete
          list. Some items vary slightly by state and agency, but this covers everything
          that&rsquo;s typically required.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-stone-400/40 p-4">
            <p className="text-sm font-medium text-ink">Identity and family status</p>
            <ul className="mt-3 space-y-1.5">
              {[
                "Birth certificates for all household members",
                "Marriage certificate",
                "Divorce decrees (all prior marriages)",
                "Government-issued photo ID",
                "Social Security cards for all household members",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-4">
            <p className="text-sm font-medium text-ink">Financial</p>
            <ul className="mt-3 space-y-1.5">
              {[
                "Federal tax returns (2–3 years)",
                "Recent pay stubs",
                "Bank statements",
                "Financial statement or net worth summary",
                "Life insurance documentation",
                "Employment verification letter",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-4">
            <p className="text-sm font-medium text-ink">Health</p>
            <ul className="mt-3 space-y-1.5">
              {[
                "Medical exam completed within the past 12 months",
                "TB test results",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-4">
            <p className="text-sm font-medium text-ink">References and pets</p>
            <ul className="mt-3 space-y-1.5">
              {[
                "3–5 personal references (not family members)",
                "Pet vaccination records if you have pets",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-warm-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Background checks */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">Background checks and clearances</h3>
        <p className="mt-4 text-warm-700">
          This is where timeline delays happen. These need to be started as early as
          possible — ideally before you have a social worker assigned.
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Clearance</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Timeline</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Notes</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["FBI fingerprint check", "2–6 weeks", "Submit as early as possible — this is the most common bottleneck"],
                ["State criminal background check", "1–3 weeks", "Required for every adult in the home"],
                ["Multi-state criminal checks", "1–4 weeks", "Required for every state you've lived in during the past 5 years"],
                ["Child abuse and neglect registry (CPS clearances)", "2–8 weeks per state", "Often the biggest delay. Required for every state lived in during the past 5 years — submit all of them at once"],
              ].map(([clearance, timeline, notes]) => (
                <tr key={clearance} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm font-medium text-ink">{clearance}</td>
                  <td className="px-5 py-4 text-sm text-ink">{timeline}</td>
                  <td className="px-5 py-4 text-sm text-warm-500">{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Autobiography */}
        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">The personal autobiography</h3>
        <p className="mt-4 text-warm-700">
          Most agencies and states require a written personal autobiography — typically
          10 to 20 pages covering your upbringing, relationship history, career, values,
          parenting philosophy, and motivation for adoption. It&rsquo;s one of the items
          you can start immediately without any agency involvement. Write a first draft
          now.
        </p>

        {/* Disqualifiers */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">What actually disqualifies people</h2>
        <p className="mt-5 text-warm-700">
          There are two categories: automatic federal bars and things that are evaluated
          case by case. Most people who worry they&rsquo;ll be disqualified fall into the
          second category, which means they probably won&rsquo;t be.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Automatic federal bars</h3>
        <p className="mt-4 text-warm-700">
          These apply to all adoptions. There is no exception or rehabilitation pathway.
          Any conviction for:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Felony child abuse or neglect",
            "Spousal abuse",
            "Any crime against a child (including child pornography)",
            "Rape or sexual assault",
            "Homicide",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-warm-700">
          Within the past five years, any felony conviction for assault, battery, or a
          drug-related offense also bars you from foster-to-adopt placements under the
          Adoption and Safe Families Act.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">What is not automatically disqualifying</h3>
        <p className="mt-4 text-warm-700">
          The following are evaluated individually. They don&rsquo;t automatically bar
          you, though some will require additional documentation or explanation:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          {[
            ["Old misdemeanors", "Reviewed on a case-by-case basis. Distance from the offense and documented behavior since matter."],
            ["Non-violent felonies with documented rehabilitation", "Possible in many states with the right documentation and enough time since the offense."],
            ["Arrests without conviction", "Must be disclosed. Not the same as a conviction."],
            ["Divorce", "Not a disqualifier. A contentious or recent divorce may prompt more questions about stability."],
            ["Most mental health histories", "See the section below. Being in therapy is not a problem."],
            ["Chronic illness", "Evaluated on function, not diagnosis. The question is whether you can parent effectively."],
            ["Financial challenges", "Significant current debt or bankruptcy is reviewed, not automatically disqualifying. What matters is stability and a realistic plan."],
          ].map(([topic, detail]) => (
            <li key={topic}>
              <strong className="text-ink">{topic}.</strong>{" "}{detail}
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">Disclose everything.</p>
          <p className="mt-1 text-sm text-amber-700">
            Background checks are thorough. Concealing something is nearly always
            discovered, and it is treated far more seriously than the underlying issue
            itself. Social workers work with complicated histories regularly. An honest
            account of a past problem, with context about what happened since, is a
            manageable conversation. Being caught in a lie is not.
          </p>
        </div>

        {/* Mental health */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Mental health: the real picture</h2>
        <p className="mt-5 text-warm-700">
          Mental health history is one of the topics people are most nervous about
          going into a home study. Here&rsquo;s where things actually stand:
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Situation</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Typical outcome</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["History of therapy", "Not an issue — often seen as a positive indicator of self-awareness"],
                ["Anxiety or depression, well-managed", "Not disqualifying. May ask for a letter from your provider."],
                ["Bipolar disorder, stable for 3+ years", "Requires a clinician letter confirming stability and treatment compliance. Not disqualifying in most states."],
                ["ADHD", "Generally not a concern if managed"],
                ["Active, untreated psychosis", "Raises serious concern. Requires demonstrated stability before proceeding."],
                ["Active eating disorder", "Raises concern, particularly for an infant placement. Treatment and stability are required."],
                ["International programs", "Often stricter — some programs exclude applicants with any psychiatric history"],
              ].map(([situation, outcome]) => (
                <tr key={situation} className="border-t border-stone-400/40">
                  <td className="px-5 py-4 text-sm text-ink">{situation}</td>
                  <td className="px-5 py-4 text-sm text-warm-700">{outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-warm-700">
          The consistent thread: what matters is current stability and function, not
          diagnosis history. If you&rsquo;re managing something well, get a letter from
          your provider before the study begins rather than waiting to be asked.
        </p>

        {/* The written report */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">The written report</h2>
        <p className="mt-5 text-warm-700">
          When the interviews, home visit, and document review are complete, the social
          worker writes a narrative report. It&rsquo;s typically 8 to 20 pages. It
          covers your family background, health and financial assessment, home description,
          summary of reference interviews, criminal clearances, and a final recommendation.
        </p>
        <p className="mt-4 text-warm-700">
          You are entitled to a copy of this report. Ask for it, and read it before it&rsquo;s
          submitted anywhere. Social workers are thorough but not infallible. If there are
          factual errors — wrong dates, inaccurate descriptions, misquotes — you can and
          should request corrections. What you cannot do is request changes to the social
          worker&rsquo;s professional judgment or characterizations.
        </p>

        {/* Timeline */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">How long it takes</h2>
        <div className="mt-5 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Stage</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">Typical timeline</th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">What causes delays</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Document gathering", "4–8 weeks", "FBI prints, multi-state CPS clearances"],
                ["Interviews and home visit", "2–6 weeks", "Social worker scheduling, incomplete documents"],
                ["Report writing", "2–4 weeks", "Revisions, reference follow-up"],
                ["Total", "3–6 months", "CPS clearances in multiple states are the most common bottleneck"],
              ].map(([stage, timeline, delays], i) => (
                <tr key={stage} className={`border-t border-stone-400/40 ${i === 3 ? "font-medium" : ""}`}>
                  <td className="px-5 py-4 text-sm text-ink">{stage}</td>
                  <td className="px-5 py-4 text-sm text-ink">{timeline}</td>
                  <td className="px-5 py-4 text-sm text-warm-500">{delays}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Start now */}
        <h3 className="mt-10 font-serif text-2xl tracking-tight text-ink">What to start before you have a social worker</h3>
        <p className="mt-4 text-warm-700">
          The document-gathering phase is the timeline. The items below don&rsquo;t
          require a social worker to initiate. Start them now.
        </p>
        <ul className="mt-5 space-y-3 text-warm-700">
          {[
            "Order certified birth certificates for everyone in the household",
            "Schedule your medical physical and TB test",
            "Submit FBI fingerprint requests for all adults in the home",
            "Submit child abuse and neglect registry clearances for every state you've lived in during the past 5 years — all of them at once",
            "Write your personal autobiography (first draft)",
            "Alert your references that they'll be contacted",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {item}
            </li>
          ))}
        </ul>

        {/* Updates and renewals */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Updates and renewals</h2>
        <p className="mt-5 text-warm-700">
          An approved home study isn&rsquo;t a one-and-done document. Certain changes
          require a formal update before your adoption can proceed. These include:
        </p>
        <ul className="mt-4 space-y-2 text-warm-700">
          {[
            "Change of address — requires a new home visit",
            "New person moving into the household",
            "Marriage, divorce, or separation",
            "New criminal charge or conviction",
            "New CPS involvement of any kind",
            "Significant change in health status",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-warm-700">
          Report changes to your social worker promptly. Failing to disclose a change
          that&rsquo;s later discovered is treated as a serious breach of the process.
        </p>

        {/* Links */}
        <div className="mt-14 flex flex-wrap gap-4">
          <Link href="/guides/how-much-does-adoption-cost" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            ← Adoption cost guide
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
          <NewsletterForm formId="guide-home-study-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
