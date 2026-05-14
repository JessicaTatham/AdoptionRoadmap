import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Questions to ask",
  description:
    "The specific questions to ask at an adoption orientation, when interviewing agencies, and before you sign anything.",
};

const sections = [
  {
    title: "At a foster care orientation",
    context: "Orientations are free and no commitment. Ask these before you decide whether to apply.",
    questions: [
      {
        q: "What is the difference between working directly with the state and working through a private agency?",
        why: "The answer tells you whether they're explaining the system honestly or steering you toward their own program.",
      },
      {
        q: "What percentage of children placed with your families are eventually reunified with their birth families?",
        why: "Nationally it's around 45%. A much higher number means the placements may be lower legal risk than average. A very low number for an agency that claims fast adoption timelines deserves scrutiny.",
      },
      {
        q: "What is your average time from licensure to first placement, and how do you calculate it?",
        why: "Ask specifically: does that average include families who quit before receiving a placement? A median is more useful than a mean.",
      },
      {
        q: "What happens if a placement doesn't work out?",
        why: "Called a disruption. You want to know their process, how they support families, and whether a disruption affects your future placement eligibility.",
      },
      {
        q: "What does the Child Comfort Scale look like, and how does it affect what placements I receive?",
        why: "This document is how they filter placements for you. Understanding it before you fill it out lets you be deliberate rather than reactive.",
      },
      {
        q: "What training is required, and can I see the curriculum?",
        why: "You want to know what you're signing up for and how long it will take before you're licensed.",
      },
      {
        q: "If you're a private agency: what is your religious affiliation, if any? Do you work with single parents and LGBTQ+ families?",
        why: "Some private agencies contracted with the state have religious exemptions that allow them to decline certain family types. Find out before you invest time.",
      },
      {
        q: "What does ongoing support look like after placement?",
        why: "Compare what the state offers vs what private agencies offer. Some agencies have much more robust post-placement support.",
      },
    ],
  },
  {
    title: "When interviewing domestic infant agencies",
    context: "Interview at least three agencies before committing. The agency you choose shapes everything that follows.",
    questions: [
      {
        q: "What is your disruption rate — the percentage of matches that fall through?",
        why: "Legitimate agencies will tell you. If they can't or won't answer, that's information. Industry average is 10-30% depending on the agency's matching practices.",
      },
      {
        q: "What happens to money I've already paid if a match falls through?",
        why: "Get this in writing before you sign anything. Some agencies refund nothing. Others offer partial credit toward the next match. Know exactly what you're risking.",
      },
      {
        q: "How do you calculate your average wait time? Does it include families who quit before being matched?",
        why: "Most agencies quote their best-case number. Ask for median wait time, ask how many families are currently in the pool, and ask how many have been waiting more than 2 years.",
      },
      {
        q: "Can I see your published fee schedule?",
        why: "Reputable agencies either publish it or will give it to you in writing without hesitation. An agency that is vague about fees before you sign is showing you how they operate.",
      },
      {
        q: "What birth mother expenses am I expected to cover, and what is the typical range?",
        why: "These are legal in most states but variable — $3,000 to $15,000+ depending on how much support the birth mother needs. Some agencies cap them and fold them into a flat fee. Others don't.",
      },
      {
        q: "Are you LGBTQ+ affirming? Do you work with single parents?",
        why: "Some agencies are, some aren't. Find out early.",
      },
      {
        q: "How do you support birth mothers? What counseling do they receive?",
        why: "How an agency treats birth mothers is a signal of how ethical they are overall. It also tells you about the open adoption relationships you may be entering.",
      },
      {
        q: "What does open adoption look like for families who've placed with you? What does contact look like in practice?",
        why: "Ask for specifics. 'We encourage open communication' tells you nothing. Ask what percentage of their adoptions involve in-person contact, how often, and what happens when contact agreements break down.",
      },
      {
        q: "What does your non-discrimination policy look like for birth mothers choosing families?",
        why: "Some agencies facilitate discriminatory matching. If a birth mother says she only wants a white Christian family and the agency complies without pushback, that affects what families they show to birth mothers.",
      },
    ],
  },
  {
    title: "When interviewing international adoption agencies",
    context: "Verify Hague accreditation at travel.state.gov before the interview.",
    questions: [
      {
        q: "Is your accreditation for [country] currently active? When was it last renewed?",
        why: "Accreditation lapses without notice. The agency's website is not a reliable source. Verify at the State Department yourself, then confirm with the agency.",
      },
      {
        q: "Are you currently placing children from [country]? When was your last placement?",
        why: "Some agencies list countries on their site where they haven't placed a child in years. The program exists in name only.",
      },
      {
        q: "How many families do you currently have in process for [country]?",
        why: "This gives you a sense of the pipeline. A very small number might mean the program is stalling. A very large number might mean longer waits.",
      },
      {
        q: "What are your post-adoption reporting requirements and fees?",
        why: "Post-adoption reports are legally required by most countries, can run for 2-8 years after placement, and cost $200-500 per report. Know this before you sign.",
      },
      {
        q: "Which reports are included in my program fee and which are additional?",
        why: "Some agencies include the first two years. Others charge separately for every report. This matters for your total cost.",
      },
      {
        q: "What happens if the program in [country] closes or suspends while I'm in process?",
        why: "Programs have closed mid-process before. Know what your fee refund or transfer options are if this happens.",
      },
      {
        q: "Do you have experience working with LGBTQ+ families / single parents in [country]?",
        why: "Most international programs have restrictions. Some agencies will tell you they can help and then be unable to deliver. Ask specifically about documented placements with families like yours.",
      },
    ],
  },
  {
    title: "Questions to ask yourself before committing to any path",
    context: "The social worker will ask versions of these. Better to answer them honestly now than to discover mid-process that the answer is no.",
    questions: [
      {
        q: "Am I choosing this path because it's right for me, or because it's the path I'm most comfortable with?",
        why: "Most people start with domestic infant because it's the adoption they picture. It's also the most expensive and has the longest average wait. Foster care is what most children available for adoption in the US need families for.",
      },
      {
        q: "What is my genuine openness to a child with trauma history, developmental delays, or an unknown medical background?",
        why: "Not what you wish you were open to — what you are actually prepared for. The home study will probe this. More importantly, a child's wellbeing depends on accurate self-assessment here.",
      },
      {
        q: "What does open adoption actually mean in practice, and am I prepared for that relationship?",
        why: "95% of domestic infant adoptions are open. That means a relationship with the birth family for the rest of your life and your child's life. Not an annual letter. A relationship.",
      },
      {
        q: "Do I have a realistic support system, or do I use that phrase without specific people in mind?",
        why: "Every home study asks about your support network. Social workers want specific names and roles. If you can't name them, the support system isn't real yet.",
      },
      {
        q: "If I'm adopting transracially: what have I actually done to prepare, not just planned to do?",
        why: "White families adopting Black, Latino, or Asian children consistently underestimate what the identity work requires. Read the transracial adoption guide before the home study.",
      },
      {
        q: "Have I read anything written by adult adoptees?",
        why: "Your child will be an adult adoptee. The people who have lived the experience you're creating have things to say about what mattered. Start with the reading list.",
      },
    ],
  },
  {
    title: "Before you sign anything",
    context: "Read the contract. These are the questions the document should answer — if it doesn't, ask before you sign.",
    questions: [
      {
        q: "What is the total estimated cost, broken down by line item, including items not in the base fee?",
        why: "Birth mother expenses, ICPC fees, profile book costs, post-placement supervision, travel — many of these aren't in the quoted program fee.",
      },
      {
        q: "What is the refund or transfer policy if I withdraw or if the agency closes?",
        why: "Agencies have closed mid-process. Know what you'd get back.",
      },
      {
        q: "What is the disruption policy — what happens to fees already paid?",
        why: "This should be in writing in the contract. If it isn't, don't sign until it is.",
      },
      {
        q: "Does this contract prevent me from working with other agencies simultaneously?",
        why: "Some contracts include exclusivity clauses. Know whether you're locked in.",
      },
      {
        q: "What are the grounds under which the agency can terminate our relationship?",
        why: "You want to know this before you're in a vulnerable position mid-process.",
      },
    ],
  },
];

export default function QuestionsPage() {
  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Questions to ask</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Questions to ask.
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            At an orientation. When interviewing agencies. Before you sign.
            The specific questions that tell you whether you&rsquo;re in the
            right place.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-16">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-serif text-3xl tracking-tight text-ink">
                {section.title}
              </h2>
              <p className="mt-3 text-warm-600">{section.context}</p>

              <div className="mt-8 space-y-6">
                {section.questions.map(({ q, why }) => (
                  <div key={q} className="border-t border-warm-300/40 pt-6">
                    <p className="font-medium text-ink">&ldquo;{q}&rdquo;</p>
                    <p className="mt-2 text-sm text-warm-600">
                      <span className="font-medium text-warm-500">Why it matters:</span>{" "}
                      {why}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-warm-300/40 pt-8 text-sm text-warm-500">
          Nothing here is legal advice. Adoption law varies by state — verify
          specifics with a licensed adoption attorney before making decisions.
        </div>
      </div>
    </>
  );
}
