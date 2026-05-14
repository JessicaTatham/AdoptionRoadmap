"use client";

import { useState } from "react";
import Link from "next/link";

type PathId = "foster" | "domestic" | "international";

const paths: { id: PathId; label: string }[] = [
  { id: "foster", label: "Foster-to-Adopt" },
  { id: "domestic", label: "Domestic Infant" },
  { id: "international", label: "International" },
];

type ChecklistStage = {
  title: string;
  note?: string;
  items: (string | { text: string; sub: string })[];
};

const checklists: Record<PathId, ChecklistStage[]> = {
  foster: [
    {
      title: "Before you start",
      items: [
        { text: "Read the foster-to-adopt vs domestic infant guide", sub: "The differences are bigger than most people expect — age of children, legal risk, emotional demands. Do this before you contact anyone." },
        { text: "Take the Pathway Finder", sub: "15 minutes. Ranks all three paths for your specific situation." },
        { text: "Understand the difference between the state agency and private agencies before you Google anything", sub: "When you search 'foster care adoption [your city]', private agencies appear at the top because they run ads. They are not the state. The state agency handles all children in the foster care system. Private agencies recruit, train, and license foster families on contract with the state — the children still come from state custody. Private agencies often provide more support but may have religious affiliations. The state agency is slower but cheaper. Call both and compare before committing." },
        { text: "Look up your state's foster care agency name and find their next orientation date", sub: "The agency is called different things in every state: DCFS, DHS, DFPS, DCF. Orientations are often monthly and free with no commitment." },
        { text: "Call your HR department (not the handbook) about adoption benefits", sub: "Many employers offer $5,000-$10,000 in adoption benefits that aren't advertised. The number is often higher than the handbook says." },
        { text: "Pull your free credit report from annualcreditreport.com", sub: "The home study will evaluate your finances. Know what's there before the social worker does." },
        { text: "Confirm pet vaccination records are current if you have pets", sub: "Most agencies require veterinary documentation. Get it now rather than scrambling during the home study." },
      ],
    },
    {
      title: "Application",
      note: "Before submitting an application, attend a free orientation. It's no commitment — just information.",
      items: [
        "Attend a state or agency orientation",
        { text: "Complete the Child Comfort Scale honestly, not optimistically", sub: "This document determines what placements you receive. Checking boxes you're not ready for leads to failed placements, not more opportunities." },
        { text: "Identify 3-5 references from different contexts in your life", sub: "Not all from the same friend group. An employer, a neighbor, and a close friend cover more ground than three people from book club." },
        "Alert your references before submitting — tell them what the process involves and that they'll be contacted",
      ],
    },
    {
      title: "Home study — start these on day one, not when asked",
      note: "The home study takes 3-6 months. The biggest delays are documents you could have ordered in week one.",
      items: [
        { text: "Order 3 certified copies of your birth certificate from your state vital records office", sub: "Allow 4-6 weeks. Order 3 — you will use all of them at different stages of the process." },
        { text: "Order a certified copy of your marriage certificate if applicable", sub: "Must be a certified copy from the county clerk, not a photocopy of the original." },
        { text: "Order all divorce decrees if applicable", sub: "Must be the final decree, not just the filing. Contact the court in the county where it was finalized." },
        { text: "Submit FBI fingerprint-based background check the same week you apply", sub: "Processing takes 2-6 weeks for electronic submission. Do not wait to be asked." },
        { text: "Submit child abuse and neglect registry clearances for every state you've lived in for the past 5 years — the same week you submit the FBI check", sub: "This is the most common source of home study delays. Some states take 6-10 weeks. Pennsylvania and Florida are notably slow. Start all of them simultaneously." },
        { text: "Schedule a medical physical with your doctor", sub: "Must be within 12 months. Includes a TB test. Some agencies have their own forms — get the form first, then see the doctor." },
        { text: "Gather tax returns (2-3 years), 2-3 recent pay stubs, and 2-3 months of bank statements", sub: "Self-employed: tax returns plus a CPA letter or business financial statement." },
        "Create a dedicated folder — physical or digital — for every adoption document",
        { text: "Write a first draft of your personal autobiography before the first interview", sub: "Most agencies require a 2-4 page written autobiography. Write a draft now so the interview isn't your first time articulating your story." },
      ],
    },
    {
      title: "Home safety — do this before the home visit",
      note: "Failing a home visit doesn't end your application, but it adds weeks. Do this walkthrough first.",
      items: [
        { text: "Smoke detectors on every level and outside every sleeping area — test them", sub: "Also required inside bedrooms per NFPA standards. Detectors older than 10 years should be replaced." },
        { text: "Lock every medication in your home — prescription, OTC, vitamins, supplements", sub: "This is the single most common deficiency in home visits. Includes medications in purses, nightstands, bathroom counters, and kitchen cabinets." },
        "Carbon monoxide detector if you have any gas appliances, attached garage, or fireplace",
        { text: "Firearms: unloaded in a locked safe or with a trigger lock, ammunition locked separately", sub: "Have your storage method ready to describe or show. Some agencies require photos." },
        "Fire extinguisher accessible in the kitchen area (rated 2A:10BC)",
        { text: "Know your bedroom window measurements for egress", sub: "Windows must open to a minimum 5.7 square feet, at least 20\" wide and 24\" tall, sill no higher than 44\" from the floor. This is a code requirement in most states." },
        "Check that every child-accessible room has working door and window locks",
        "Pool or water hazards: four-sided fence with self-latching gate if applicable",
      ],
    },
    {
      title: "Training",
      items: [
        { text: "Find your state's PRIDE training schedule (or equivalent) and enroll before you think you need to", sub: "Sessions often run monthly. Missing one can add 4-6 weeks to your timeline." },
        "Track your training hours in writing from the first session — you'll document them formally",
        { text: "Take training seriously even when the content is uncomfortable", sub: "Workers observe engagement. Families who visibly resist the trauma or reunification content get noted." },
      ],
    },
    {
      title: "Wait and matching",
      items: [
        { text: "Know your Child Comfort Scale settings and be ready to explain each one", sub: "Workers will ask why you're open or not open to specific characteristics. 'We just aren't ready' is acceptable. 'We'd consider anything' when you wouldn't is a problem." },
        { text: "Find an adoption-competent therapist now, before you need one", sub: "Finding one after a difficult placement — when you're exhausted and have no time — is much harder. Do the research now." },
        { text: "Build your support network explicitly: who provides backup care?", sub: "Agencies will ask. You need specific names and their availability, not a vague 'we have family nearby.'" },
        { text: "Understand what 'legal risk' means before you accept a legal risk placement", sub: "Not a reason to refuse — but you need to understand the specific risk level before you say yes. Ask: has a TPR petition been filed? Are birth parents engaged with services?" },
        "Research your rights as a foster parent in your state: do you have the right to attend court hearings? To be notified of hearings? To submit a written report to the court?",
      ],
    },
    {
      title: "At placement — do not leave without these",
      items: [
        { text: "The child's Medicaid card or number", sub: "If the card isn't ready, get the number and the name of the caseworker to call if there's a medical emergency." },
        "All current medications with prescriber contact information",
        "The child's complete vaccination history or immunization records",
        "Educational records: IEP or 504 if applicable, last school enrollment records",
        { text: "A signed placement authorization letter", sub: "This is what you show at the emergency room. You need it on you." },
        { text: "Your caseworker's after-hours emergency contact number", sub: "Not just the main office number. The number someone actually answers at 11pm." },
        "Schedule a pediatric appointment within one week of placement",
        "Start a written log from day one — behaviors, visits, medical appointments, notable events",
      ],
    },
    {
      title: "Before finalization — negotiate adoption assistance first",
      note: "This is the step most families handle incorrectly. Once the adoption is finalized, many states significantly limit your ability to renegotiate.",
      items: [
        { text: "Do not finalize until the adoption assistance agreement is signed", sub: "This is the rule. Not the day before finalization — weeks before, so you have time to negotiate." },
        { text: "Ask for the maximum foster care maintenance rate the child was receiving", sub: "Agencies often start with a lower offer. Ask directly: what is the current foster care maintenance rate for this child's needs level?" },
        { text: "Collect letters from every provider: pediatrician, therapist, school IEP team", sub: "Each letter should name every diagnosis and recommended ongoing service. These support your negotiation for a higher rate and protect you if you need to renegotiate later." },
        { text: "Request the special needs determination in writing, on government letterhead", sub: "You need this for the adoption tax credit. A subsidy agreement implies it but the IRS has historically wanted explicit documentation." },
        "Request non-recurring adoption expense reimbursement — up to $2,000 federally, more in some states",
        { text: "Confirm the child's Medicaid eligibility after finalization", sub: "IV-E-eligible children keep Medicaid regardless of your income. Confirm this is in the adoption assistance agreement." },
      ],
    },
    {
      title: "Post-finalization",
      items: [
        { text: "Order 3 certified copies of the adoption decree from the court at finalization", sub: "You will use all three: SSN update, new birth certificate, passport, school enrollment, beneficiary updates." },
        { text: "Apply for an amended birth certificate from your state vital records", sub: "Allow 4-8 weeks. Bring a certified copy of the adoption decree." },
        { text: "Update the child's Social Security record if the name changed", sub: "Bring the amended birth certificate to the SSA office. Allow 6-12 weeks for the new card." },
        "Add the child to your health insurance within 30 days — this is a qualifying life event",
        { text: "Claim the adoption tax credit in the year of finalization", sub: "If the child has a special needs designation, you claim the full $17,280 (2025) regardless of actual expenses. File Form 8839." },
        "Update your will and beneficiary designations",
        "Research post-adoption support services in your state — therapy, respite care, support groups",
      ],
    },
  ],

  domestic: [
    {
      title: "Before you start",
      items: [
        { text: "Understand what open adoption actually means before contacting any agency", sub: "95% of domestic infant adoptions are now open. You will be in a relationship with the birth family for the rest of your child's life. Read the open adoption guide before you read anything else." },
        { text: "Read at least one book written by an adult adoptee before committing to this path", sub: "Nicole Chung's All You Can Ever Know or Angela Tucker's You Should Be Grateful. Your child will be an adult adoptee. Understand what they say mattered." },
        { text: "Call your HR department about adoption benefits — not just the handbook", sub: "About 20% of employers offer $5,000-$10,000 in adoption assistance. Many don't advertise it. Ask directly." },
        { text: "Understand the timing rules for the adoption tax credit before you spend anything", sub: "For domestic adoption, pre-finalization expenses are claimed the year after you pay them. Keep receipts for everything from day one." },
        "Map your realistic budget with a 20% cushion — failed matches, extended ICPC, unexpected birth mother expenses",
      ],
    },
    {
      title: "Choosing an agency or attorney",
      note: "Interview at least three before committing. The agency you choose matters more on this path than almost any other decision.",
      items: [
        { text: "Ask every agency: what is your disruption rate?", sub: "The disruption rate is the percentage of matches that fall through. A legitimate agency will tell you. An agency that can't or won't answer is showing you something." },
        { text: "Ask: what happens to money I've paid if a match falls through?", sub: "Get the disruption policy in writing before you sign anything. This is non-negotiable." },
        { text: "Ask: how do you calculate your average wait time?", sub: "Specifically: do you count families who quit before being matched? Ask for their median wait time, not the mean. Ask how many families are currently in the pool ahead of you." },
        "Ask: do you publish your fee schedule? Request it in writing.",
        "Ask: are you LGBTQ+ affirming? Do you work with single parents?",
        { text: "Research whether attorney-led (independent) adoption is permitted in your state and compare costs", sub: "Attorney-led adoptions typically run $20,000-$40,000 vs $40,000-$80,000 for agencies. More work, but the cost difference is real." },
        "Check the agency's Hague accreditation status at travel.state.gov if you plan to adopt internationally in the future — starting with an accredited agency keeps options open",
      ],
    },
    {
      title: "Home study — same document urgency as foster care",
      items: [
        { text: "Order 3 certified copies of your birth certificate now", sub: "4-6 weeks is normal. Order before you're asked." },
        "Order marriage certificate and any divorce decrees (certified, final, not just filings)",
        { text: "Submit FBI fingerprint background check immediately", sub: "2-6 weeks for electronic submission. Do not wait." },
        { text: "Submit child abuse registry clearances for every state you've lived in past 5 years", sub: "Same day as the FBI check. These are the most common delay." },
        "Schedule medical physical including TB test",
        "Gather 2-3 years tax returns, pay stubs, bank statements",
        { text: "The domestic infant home study goes deeper into your infertility history (if applicable) than foster care", sub: "The social worker wants to know you've processed that grief and arrived at adoption as a real choice, not a fallback. Think about this before the interview, not during." },
        { text: "The social worker will also evaluate your understanding of open adoption", sub: "Know your genuine openness level before the interview. 'We'll figure it out' is not the answer they want." },
      ],
    },
    {
      title: "Profile book",
      note: "Use the profile book builder on this site. This is the document birth mothers actually use to choose.",
      items: [
        { text: "Write the Dear Expectant Parent letter first — it's the hardest part", sub: "Use the AI letter assistant in the profile book builder. Answer the 6 questions honestly. Don't start with your infertility story." },
        { text: "Have someone who doesn't know you read the finished profile", sub: "Ask them: what family do you picture? What feelings do you have about this family? If the answers don't match what you intend, rewrite." },
        "Professional design and 10-15 printed copies: budget $400-900",
        { text: "Agencies want 10-15 printed copies, not a PDF link", sub: "Some agencies will print for you. Most want you to provide copies." },
        "Update your profile every 12-18 months if you're still waiting — photos age",
      ],
    },
    {
      title: "Wait and match",
      items: [
        { text: "Set a calendar reminder every 3 months to check in with your agency", sub: "Confirm your profile is active and being shown to birth mothers. Workers have large caseloads. Your active follow-up matters." },
        { text: "Research birth mother expense laws in your state before you're in a match", sub: "What's legal varies significantly by state. Some have no cap. Know this before an agency presents you with a birth mother expense request." },
        { text: "Prepare emotionally for failed matches now, not when they happen", sub: "10-50% of domestic infant matches fall through depending on the agency. The financial and emotional hit is real. Have a plan." },
        { text: "Keep your home study current — it expires in 12-24 months", sub: "Start the renewal 60-90 days before it expires. A lapsed home study during a match is a crisis." },
        "Apply for adoption grants during the wait — Gift of Adoption, A Child Waits, and Help Us Adopt all accept applications before finalization",
      ],
    },
    {
      title: "Match through birth",
      items: [
        { text: "Know your state's revocation period before the baby is born", sub: "About 25 states have no revocation period once consent is signed. Others allow 5-30 days. This affects how you understand the legal risk in your match." },
        { text: "Get a preadoption medical review of any available prenatal records", sub: "Your agency or the pediatrician they recommend will have a perspective. You can also request an independent review." },
        { text: "Understand ICPC before you travel to a birth mother in another state", sub: "You may need to stay in her state for 3-10 days after the birth before the baby can cross state lines. Plan for this." },
        "Pack a go bag when you get matched, regardless of how far out the due date is",
        { text: "Connect with the birth mother on whatever terms were agreed to — don't pull back once matched", sub: "Changes in your engagement during the match are noticed and sometimes lead to matches ending." },
      ],
    },
    {
      title: "Post-placement through finalization",
      items: [
        "Keep every receipt for every adoption-related expense — you will need them for the tax credit",
        { text: "Claim pre-finalization expenses on the tax return for the year after you paid them", sub: "Example: expenses paid in 2024, not-yet-finalized adoption, claimed on your 2025 tax return. See the tax credit guide for the full timing rules." },
        { text: "Build the open adoption relationship based on what you actually promised, not what was easy to say", sub: "Birth families notice when contact drops off after finalization. Your child will ask about this." },
        { text: "Start therapy or a support group before you think you need one", sub: "The transition period is genuinely hard. Having support already in place is better than finding it in a crisis." },
        "Post-placement social worker visits: typically monthly until finalization. Contact your worker between visits for anything significant.",
      ],
    },
    {
      title: "Finalization and after",
      items: [
        "Order 3 certified copies of the adoption decree at finalization",
        "Apply for an amended birth certificate",
        "Update the child's Social Security record if the name changed",
        "Add the child to your health insurance within 30 days",
        { text: "Claim the adoption tax credit for finalization-year expenses", sub: "Any expenses paid in the finalization year are claimed that year. Pre-finalization expenses were already claimed in the year after you paid them." },
        "Update your will and beneficiary designations",
      ],
    },
  ],

  international: [
    {
      title: "Before you start",
      items: [
        { text: "Verify the State Department's current list of open programs at travel.state.gov before researching anything else", sub: "China's program closed August 2024. South Korea is phasing out. Most information online about international adoption is out of date. Start with the State Department, not Google." },
        { text: "If LGBTQ+: Colombia and South Africa are your realistic options with confirmed US placements", sub: "All other active programs either explicitly exclude same-sex couples or have no confirmed US placements. See the international adoption guide." },
        { text: "Understand that all international expenses are claimed in the finalization year for the tax credit — not the year you paid them", sub: "This is the opposite of domestic adoption. Every dollar you spend over years of process is claimed in one year." },
        { text: "India's CARA portal (CARINGS) has had processing suspensions", sub: "Confirm current status with a CARA-approved agency before starting. As of mid-2025 the system resumed, but verify before committing." },
      ],
    },
    {
      title: "Choosing a country and agency",
      note: "Only use Hague-accredited agencies for Hague Convention countries. Verify at travel.state.gov — not the agency's own website.",
      items: [
        { text: "Verify your target agency's current Hague accreditation at the State Department Adoption Service Provider search", sub: "MLJ Adoptions' accreditation lapsed in 2020. Madison Adoption Associates closed in 2025. Agency websites don't always reflect this." },
        { text: "Confirm the program is currently placing children — not just listed as open", sub: "Call and ask directly: how many families do you currently have in process for [country]? When was the last placement? Some agencies list countries where they haven't placed a child in years." },
        "Interview at least 3 agencies before committing",
        "Ask each agency: what are your post-adoption reporting fees per report, and how many reports are included in my program fee?",
        { text: "Ask about their disruption policy for international referrals", sub: "If you accept a referral and must withdraw, what fees are forfeited? This varies significantly." },
      ],
    },
    {
      title: "USCIS filing — file as early as possible",
      note: "The I-800A for Hague countries (or I-600A for non-Hague) takes 2-3 months. Filing early buys you time.",
      items: [
        { text: "File the I-800A (Hague) or I-600A (non-Hague) as soon as your home study is complete", sub: "Current USCIS fee: $775 for I-800A. Processing time 2-3 months. Approval is valid for 15 months from completion of advance processing." },
        { text: "Save your I-800A approval letter somewhere you can access it easily", sub: "You'll reference it multiple times throughout the process. Make 3 copies." },
        { text: "Know what changes require notifying USCIS immediately", sub: "Change of address, household composition changes, new criminal charges, significant health changes. Failing to notify can invalidate your approval." },
        { text: "If your I-800A is approaching expiration mid-process, file for an extension immediately", sub: "Extensions are available but require lead time. Do not let the 15-month clock run out — re-filing costs money and time." },
      ],
    },
    {
      title: "Dossier preparation — start immediately, every document expires",
      note: "A dossier takes 3-6 months to complete. Documents expire in 6-12 months. Plan your timeline around document expiration dates, not your hoped-for referral date.",
      items: [
        { text: "Create a dossier tracking spreadsheet from day one with expiration dates for every document", sub: "Every document has a validity window. A single expired document can hold up your entire dossier submission." },
        { text: "Order 3 certified copies of every vital record now: birth certificates, marriage certificate, divorce decrees", sub: "You'll use multiple sets — one for your dossier, one for USCIS, one for any re-adoption proceedings." },
        { text: "Submit FBI fingerprint check and all state/multi-state CPS clearances the same week", sub: "These are the slowest documents. Start them before you feel ready to start the dossier." },
        { text: "Every document requires: notarization → state apostille → certified translation", sub: "Apostilles are issued by the Secretary of State in the state where the document was notarized. Not the federal State Department. Each apostille costs $10-75 and takes 5 business days to 6 weeks depending on state." },
        { text: "Use your agency's dossier preparation service even if it costs more", sub: "Dossier errors cost months. The $500-2,000 service fee is worth it. A rejected dossier wastes the same amount in re-apostilling and retranslating documents." },
        "Schedule medical physicals for all household members — allow 4 weeks for the appointment and processing",
        { text: "Get the exact document requirements for your specific country from your agency — they differ", sub: "Colombia requires more financial documentation than India. Bulgaria's home study requirements differ from Colombia's. Get the country-specific list, not a generic dossier list." },
      ],
    },
    {
      title: "Wait and referral",
      items: [
        { text: "When you receive a referral file, get an independent preadoption medical review before accepting", sub: "University of Minnesota Adoption Medicine Clinic: standard $550-650, expedited (1 business day) $800. med.umn.edu/adoption. Do not rely solely on the agency's assessment of the file." },
        { text: "Most families have 30-96 hours to decide on a referral", sub: "Know in advance where you'll get the medical review and that you can reach them immediately when the call comes. Don't research this for the first time when you have 48 hours to decide." },
        { text: "Referral files are almost always incomplete", sub: "Diagnoses are frequently underreported or mistranslated. A condition listed in a foreign file may mean something different in a US medical context. The medical reviewer's job is to flag what's missing, not just evaluate what's there." },
        "If you decline a referral, ask your agency whether this affects your standing in the referral queue",
      ],
    },
    {
      title: "Travel — plan for more time than quoted",
      items: [
        { text: "Colombia: plan for 22-42 days minimum in-country for one parent; both parents required for most of the stay", sub: "After the initial bonding period (approximately 3 weeks), one parent may return. The other stays through court. Bring more money than you think you'll need for extended stays." },
        { text: "Bulgaria: two trips required, approximately 6-8 days for trip one, 9-12 days for trip two", sub: "Both parents must attend trip one. The inter-trip period is 3-6 months. Plan employment around both trips." },
        { text: "India: one trip, approximately 2-3 weeks", sub: "Plan for government office delays. Bring more copies of every document than you think you'll need." },
        "Get travel insurance that covers extended stays and medical evacuation before you book anything",
        "Know the US Embassy contact information for your destination country — save it in your phone",
        { text: "Do not count on international cell service working reliably in country", sub: "Buy a local SIM card when you arrive. Have offline maps downloaded before you land." },
      ],
    },
    {
      title: "Post-adoption reporting — do not miss these",
      note: "Missing post-adoption reports can jeopardize your agency's authorization to operate in that country. This affects every family they're currently working with.",
      items: [
        { text: "Set calendar reminders for every report due date at the start of the process — not when you get home", sub: "India: quarterly year one, twice yearly year two. Colombia: 4 reports at 3, 9, 15, 21 months. Bulgaria: 6 reports over 3 years." },
        { text: "Ask your agency which reports are included in your program fee and which cost extra", sub: "Most agencies charge $200-500 per report for the social worker preparation and paperwork. Get this number before you sign." },
        "Reports require a licensed social worker — not just your own account of how the child is doing",
        "Confirm your home study agency will prepare post-adoption reports if your placing agency won't",
      ],
    },
    {
      title: "Re-adoption and citizenship",
      items: [
        { text: "Understand whether your child enters on an IR-3/IH-3 or IR-4/IH-4 visa", sub: "IR-3/IH-3: both parents met the child abroad, adoption is final. Child automatically acquires US citizenship at entry. IR-4/IH-4: adoption not final abroad, or only one parent met the child. Child does NOT automatically acquire citizenship. Re-adoption in a US court is required." },
        { text: "If your child has an IR-4/IH-4 visa, do not delay the US re-adoption", sub: "Without re-adoption, the child is not automatically a US citizen. This affects passport applications, travel, and legal status as an adult." },
        "Even if re-adoption is optional (IR-3/IH-3 visa), it is strongly recommended — produces a US birth certificate, protects the adoption across state lines",
        { text: "Re-adoption cost: $500-2,500 in attorney fees, 2-6 months", sub: "Start immediately after returning home, not when you 'get settled.'" },
        "Apply for the amended birth certificate and US passport once re-adoption or citizenship is confirmed",
        { text: "Claim the adoption tax credit in the finalization year for all expenses paid since the process began", sub: "This is one tax return, one year. Every receipt you saved over the past 2-4 years gets claimed together." },
      ],
    },
  ],
};

function CheckItem({ item }: { item: string | { text: string; sub: string } }) {
  if (typeof item === "string") {
    return (
      <li className="flex gap-3">
        <span className="mt-1 h-5 w-5 shrink-0 rounded border border-stone-400/60 bg-white" />
        <span className="text-warm-700">{item}</span>
      </li>
    );
  }
  return (
    <li className="flex gap-3">
      <span className="mt-1 h-5 w-5 shrink-0 rounded border border-stone-400/60 bg-white" />
      <div>
        <p className="text-warm-700">{item.text}</p>
        <p className="mt-1 text-sm text-warm-500">{item.sub}</p>
      </div>
    </li>
  );
}

export default function ChecklistsPage() {
  const [active, setActive] = useState<PathId>("foster");
  const stages = checklists[active];

  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <a href="/" className="hover:text-ink">Home</a>
            <span className="px-2">/</span>
            <span className="text-ink">Checklists</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Checklists
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            Stage-by-stage, path-specific checklists with the specific details
            that save time and prevent the mistakes people consistently make.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        {/* Path tabs */}
        <div className="flex gap-1 rounded-lg border border-stone-400/40 bg-cream-100 p-1">
          {paths.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`flex-1 rounded-md px-4 py-2.5 text-sm font-medium transition ${
                active === p.id
                  ? "bg-white text-ink shadow-sm"
                  : "text-warm-500 hover:text-warm-700"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Stages */}
        <div className="mt-10 space-y-14">
          {stages.map((stage) => (
            <div key={stage.title}>
              <div className="border-t-2 border-ink pt-6">
                <h2 className="font-serif text-2xl text-ink">{stage.title}</h2>
                {stage.note && (
                  <p className="mt-2 text-sm text-warm-500">{stage.note}</p>
                )}
              </div>
              <ul className="mt-6 space-y-4">
                {stage.items.map((item, i) => (
                  <CheckItem key={i} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-warm-300/40 pt-8 text-sm text-warm-500">
          Nothing here is legal advice. Laws and requirements vary by state
          and country — verify specifics with a licensed adoption professional
          before acting on any item.
        </div>
      </div>
    </>
  );
}
