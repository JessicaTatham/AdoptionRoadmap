export type CostLine = {
  label: string;
  amount: string;
  note?: string;
};

export type TimelineStage = {
  label: string;
  duration: string;
  detail?: string;
};

export type Path = {
  slug: string;
  name: string;
  tagline: string;
  quickCost: string;
  quickTimeline: string;
  intro: string;
  howItWorks: string[];
  whoItsFor: string;
  whoItsNotFor: string;
  costs: CostLine[];
  costNote: string;
  timeline: TimelineStage[];
  realTradeoffs: string;
  nextSteps: string[];
  relatedGuides: string[];
};

export const paths: Path[] = [
  {
    slug: "foster-to-adopt",
    name: "Foster-to-Adopt",
    tagline:
      "Adopting children currently in the foster care system. Lowest financial cost. Highest need.",
    quickCost: "$0 – $5K",
    quickTimeline: "1 – 3 years",
    intro:
      "Foster-to-adopt is the path for families who want to adopt a child whose parents' rights have been terminated, or are about to be. The state covers most of the legal and administrative cost because the children are already in state care and the state is actively looking for permanent families. About 100,000 children in U.S. foster care are waiting to be adopted right now. Most are over five. Many are part of sibling groups.",
    howItWorks: [
      "You complete a home study and get certified as a foster or adoptive home through your state's child welfare agency, or through a private agency that contracts with the state.",
      "You get matched with a child whose parents' rights have already been terminated, or you foster a child whose parents' rights are likely to be terminated in the next year or two.",
      "After placement, there's a supervised period (six months in most states) before you can finalize the adoption in court.",
    ],
    whoItsFor:
      "Families who can welcome a child over the age of five, or a sibling group, and who have the resources to support a child who has experienced loss, instability, or trauma. People who want to adopt without the financial barrier that private adoption creates. Single people and LGBTQ+ families are eligible in every state.",
    whoItsNotFor:
      "Families set on adopting an infant. Newborn foster-to-adopt placements happen but they are rare and almost never legally final at placement (the birth parents may still reunify). If you cannot tolerate the legal risk of a placement that doesn't become permanent, this is not the right path.",
    costs: [
      { label: "Home study", amount: "$0 – $2,000", note: "Often free when working directly with the state agency." },
      { label: "Foster certification training", amount: "$0", note: "Provided by the state." },
      { label: "Legal fees for finalization", amount: "$0 – $1,500", note: "Often reimbursable through federal adoption assistance." },
      { label: "Background checks and fingerprinting", amount: "$100 – $500" },
      { label: "Required home updates (e.g. fire extinguisher, locked medicine)", amount: "$100 – $1,000" },
      { label: "Travel to visits and court", amount: "Varies" },
    ],
    costNote:
      "Most foster-to-adopt families spend $0 to $5,000 total out of pocket. Federal adoption assistance (a monthly subsidy that often continues until the child turns 18) is available for almost all children adopted from foster care under the Special Needs classification, which is much broader than it sounds and includes age, race, sibling status, and medical or behavioral history.",
    timeline: [
      { label: "Home study", duration: "3 – 6 months", detail: "Application, background checks, home visits, training hours." },
      { label: "Waiting for a match", duration: "6 – 24 months", detail: "Highly variable depending on your openness, your state, and the specific child you're matched with." },
      { label: "Placement and supervision", duration: "6 months minimum", detail: "Child lives with you while social workers visit and check in." },
      { label: "Finalization in court", duration: "1 day", detail: "The adoption is legally finalized by a judge." },
    ],
    realTradeoffs:
      "Children adopted from foster care almost always come with histories. That may include prenatal exposure to substances, time in multiple placements, attachment difficulties, learning differences, or trauma responses that show up months or years after placement. The federal adoption assistance subsidy and the post-adoption therapy resources exist because the need is real. Most placements that fail do so because the family wasn't prepared for the level of need. The ones that work have a real support system in place from day one and an adoption-competent therapist on call.",
    nextSteps: [
      "Contact your state's Department of Children and Family Services (or equivalent) and request information about becoming a foster or adoptive parent.",
      "Look up your state's MARE listing (Massachusetts) or AdoptUSKids photolisting to see real waiting children and the openness profile they're looking for in a family.",
      "Read at least one book on adoption-competent parenting before your home study (e.g. The Connected Child, by Karyn Purvis).",
    ],
    relatedGuides: ["how-much-does-adoption-cost", "foster-vs-private-adoption"],
  },
  {
    slug: "domestic-infant",
    name: "Domestic Infant",
    tagline:
      "Private adoption of a newborn through an agency or attorney. The path most people picture when they think about adoption.",
    quickCost: "$30K – $60K",
    quickTimeline: "1 – 4 years",
    intro:
      "Domestic infant adoption means working with a private agency or an adoption attorney to be matched with an expectant mother who has chosen to place her child for adoption. You go into a pool of waiting families, the expectant mother reviews profiles, and she picks who will parent her baby. Once the child is born and the legal waiting period ends, the adoption is finalized in court. Most modern domestic infant adoptions are open, meaning the birth family stays in some kind of contact with the child.",
    howItWorks: [
      "You complete a home study with a licensed agency or social worker in your state.",
      "You create a profile (a short book about your family) that expectant mothers can review.",
      "You're matched with an expectant mother who has chosen you. The match may happen pre-birth or right at the hospital.",
      "After the birth, the birth mother has a state-specific window to revoke her consent (anywhere from 24 hours in some states to 30+ days in others). After that, you finalize in court six to twelve months later.",
    ],
    whoItsFor:
      "Families who specifically want to parent a newborn from infancy and who can absorb the cost. Families who can build an ongoing relationship with a birth family and who view open adoption as a feature, not a risk.",
    whoItsNotFor:
      "Families on a tight budget. Families who want closed adoption (most agencies and birth mothers now expect some level of openness, and closed adoption is harder to find and not in the child's long-term interest). Families with rigid timeline expectations, because matching is unpredictable.",
    costs: [
      { label: "Home study", amount: "$1,500 – $3,500" },
      { label: "Agency fees", amount: "$15,000 – $40,000", note: "Includes matching, counseling for the expectant mother, and program overhead." },
      { label: "Attorney fees", amount: "$2,500 – $8,000", note: "For finalization, ICPC, and any contested elements." },
      { label: "Birth mother expenses", amount: "$3,000 – $15,000", note: "Medical, living, and counseling expenses, legal in most states." },
      { label: "Travel and lodging", amount: "$1,000 – $5,000", note: "Often required to be present at the birth and for ICPC clearance before returning home." },
      { label: "Post-placement supervision", amount: "$500 – $2,000" },
      { label: "Court finalization", amount: "$500 – $2,500" },
    ],
    costNote:
      "Many families come in expecting the agency's quoted figure and end up spending more because of multiple matches that fall through, longer-than-expected birth mother support, or unanticipated travel. Build a 20 percent cushion into your number. The federal adoption tax credit ($16,810 per child in 2024, indexed annually) recovers a substantial portion of qualified expenses.",
    timeline: [
      { label: "Home study", duration: "3 – 6 months" },
      { label: "Profile creation and intake with agency", duration: "1 – 3 months" },
      { label: "Waiting for a match", duration: "3 months – 3 years", detail: "Wildly variable depending on agency, your openness profile, and the kinds of expectant parents your agency works with." },
      { label: "Match through birth", duration: "Days to 7 months", detail: "Depends on when in the pregnancy the match happens." },
      { label: "Legal consent and ICPC", duration: "1 – 6 weeks" },
      { label: "Post-placement supervision and finalization", duration: "6 – 12 months" },
    ],
    realTradeoffs:
      "The wait is the hardest part for most families, and it's not predictable. Matches fall through; expectant parents change their minds, which is their right. Open adoption is a relationship that you commit to for the rest of your life, with another family who will always have a claim to the child you parent. That's not a downside, but it requires real emotional work and a clear-eyed reckoning with the loss that's built into every adoption.",
    nextSteps: [
      "Interview three to five home study providers or agencies. Ask each one about their fee structure, their disruption rate, their average wait time, and how they support birth mothers.",
      "Read at least one book written by an adult adoptee about the lifelong experience of being adopted (e.g. The Primal Wound, by Nancy Verrier, or You Don't Look Adopted, by Anne Heffron).",
      "Calculate your real budget including the 20 percent cushion. If the number doesn't work, look hard at foster-to-adopt before committing.",
    ],
    relatedGuides: ["how-much-does-adoption-cost", "adoption-tax-credit"],
  },
  {
    slug: "international",
    name: "International",
    tagline:
      "Adopting from another country. Far fewer countries are open than a decade ago.",
    quickCost: "$30K – $60K",
    quickTimeline: "2 – 5 years",
    intro:
      "International adoption (technically called intercountry adoption) means adopting a child who is a citizen of another country. In 2004 there were almost 23,000 international adoptions to the U.S. In 2023 there were fewer than 1,600. The decline has been steady and is structural: most sending countries have either closed entirely (Russia, Guatemala), restricted to special-needs cases (China), or built up their own domestic adoption infrastructure. The countries that are open today have specific eligibility requirements that vary significantly.",
    howItWorks: [
      "You choose an accredited international adoption agency (Hague Convention accreditation is required for most countries).",
      "You complete a home study that meets both U.S. and your chosen country's requirements.",
      "Your agency submits your dossier to the foreign country. The country reviews and, if you're approved, refers a specific child or matches you to a waiting child.",
      "You travel to the country (usually one to three trips, depending on the country's process) to complete the adoption under that country's laws.",
      "You readopt or re-finalize in your U.S. home state and your child receives U.S. citizenship automatically under the Child Citizenship Act of 2000.",
    ],
    whoItsFor:
      "Families with a specific connection to a particular country, with the financial capacity to absorb international costs, and with the flexibility for multi-year, multi-trip timelines. Families who can welcome a child who will be navigating a transracial, transcultural, and often medical-needs identity for the rest of their life.",
    whoItsNotFor:
      "Families looking for a fast or predictable timeline. Families who can't make multiple international trips. Families unprepared to do real cultural work in their home for a child whose heritage will always be part of who they are.",
    costs: [
      { label: "Home study", amount: "$2,500 – $5,000", note: "Often more than domestic because of country-specific requirements." },
      { label: "U.S. agency fees", amount: "$10,000 – $25,000" },
      { label: "Foreign country fees", amount: "$5,000 – $20,000", note: "Includes dossier processing, foster care for the child, court costs in-country." },
      { label: "USCIS filing fees", amount: "$1,500 – $2,500", note: "I-600A or I-800A application." },
      { label: "Travel (multiple trips)", amount: "$8,000 – $20,000", note: "Some countries require both parents to travel, sometimes for weeks at a time." },
      { label: "Medical evaluations and translation", amount: "$1,000 – $3,000" },
      { label: "Post-adoption reporting", amount: "$1,000 – $3,000", note: "Required by most sending countries for years after placement." },
    ],
    costNote:
      "International adoptions are uniquely vulnerable to currency fluctuations, sudden policy changes in the sending country, and travel disruptions. Build a 30 percent cushion. The federal adoption tax credit applies but with international-specific rules around qualifying expenses.",
    timeline: [
      { label: "Choose a country and agency", duration: "1 – 3 months", detail: "Some countries only open or close for certain months of the year." },
      { label: "Home study", duration: "3 – 6 months" },
      { label: "Dossier preparation and approval", duration: "6 – 12 months", detail: "Includes USCIS approval and translation of every document." },
      { label: "Wait for referral", duration: "6 months – 3 years", detail: "Country-dependent. Some countries match on a waiting-child basis; others on a queue basis." },
      { label: "Travel and in-country process", duration: "2 – 8 weeks total", detail: "May require multiple trips spaced months apart." },
      { label: "Re-finalization in U.S. and citizenship", duration: "6 – 12 months" },
    ],
    realTradeoffs:
      "Transracial and transcultural adoption is a lifelong responsibility, not a one-time decision. Children adopted internationally consistently report that the loss of their birth culture, language, and family is one of the hardest parts of their identity to work through as adults. The countries with the most children available are usually those with histories of institutional care, which has long-term developmental implications. Most reputable agencies will tell you this directly. The ones that don't are not the ones to work with.",
    nextSteps: [
      "Look at the U.S. State Department's intercountry adoption page for current country statistics and open programs. Many programs you may have heard of are closed.",
      "Read perspectives from international adoptees as adults, particularly those adopted from the country you're considering.",
      "Identify three Hague-accredited agencies with current programs in your country of interest and interview each.",
    ],
    relatedGuides: ["how-much-does-adoption-cost", "adoption-timelines"],
  },
];

export function getPathBySlug(slug: string): Path | undefined {
  return paths.find((path) => path.slug === slug);
}

export function getAllPathSlugs(): string[] {
  return paths.map((path) => path.slug);
}
