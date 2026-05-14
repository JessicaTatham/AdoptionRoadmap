import { z } from "zod";

export const GrantIntakeSchema = z.object({
  name: z.string().min(1),
  familyStructure: z.enum(["single", "married", "unmarried_couple"]),
  lgbtq: z.enum(["yes", "no"]),
  faith: z.enum(["practicing_christian", "other_faith", "none"]),
  adoptionType: z.enum(["domestic_infant", "foster", "international"]),
  homeStudyStatus: z.enum(["approved", "in_progress", "not_started"]),
  matchStatus: z.enum(["matched", "not_matched"]),
  specialNeeds: z.enum(["yes", "no", "not_sure"]),
  income: z.enum(["under_50k", "50_75k", "75_100k", "100_150k", "150_250k", "over_250k"]),
  existingChildren: z.enum(["none", "one_or_more"]),
  whyAdopting: z.string().min(10),
});
export type GrantIntake = z.infer<typeof GrantIntakeSchema>;

export const GrantResultSchema = z.object({
  grantId: z.string(),
  personalStatement: z.string(),
  coverLetterOpener: z.string(),
});
export type GrantResult = z.infer<typeof GrantResultSchema>;

export const GrantFinderOutputSchema = z.object({
  qualifyingGrants: z.array(GrantResultSchema),
});
export type GrantFinderOutput = z.infer<typeof GrantFinderOutputSchema>;

export type GrantMeta = {
  id: string;
  name: string;
  award: string;
  deadlines: string;
  applyUrl: string;
  faithRequired: boolean;
  lgbtqEligible: boolean;
  coversTypes: Array<"domestic_infant" | "foster" | "international">;
  requiresHomeStudy: boolean;
  requiresMatch: boolean;
  specialNeedsOnly: boolean;
  notes: string;
  documents: string[];
  eligible: (intake: GrantIntake) => boolean;
};

export const GRANTS: GrantMeta[] = [
  {
    id: "gift-of-adoption",
    name: "Gift of Adoption",
    award: "Up to $15,000 (avg $6,409)",
    deadlines: "Rolling — no fixed deadlines",
    applyUrl: "https://www.cognitoforms.com/GiftOfAdoption1/GrantApplicationRequest",
    faithRequired: false,
    lgbtqEligible: true,
    coversTypes: ["domestic_infant", "international"],
    requiresHomeStudy: true,
    requiresMatch: true,
    specialNeedsOnly: false,
    notes: "Match must be expected to finalize within 6 months of application. $50 non-refundable application fee.",
    documents: [
      "Completed application",
      "Most recent tax return",
      "Two months of pay stubs (or bank statements if self-employed)",
      "Approved home study",
      "Two reference letters",
    ],
    eligible: (i) =>
      i.homeStudyStatus === "approved" &&
      i.matchStatus === "matched" &&
      i.adoptionType !== "foster" &&
      !(i.lgbtq === "yes" && false), // explicitly LGBTQ+ eligible
  },
  {
    id: "a-child-waits",
    name: "A Child Waits Foundation",
    award: "Up to $8,000",
    deadlines: "Rolling — no deadlines, awards made weekly",
    applyUrl: "https://www.achildwaits.org/domestic-grant-application",
    faithRequired: false,
    lgbtqEligible: true,
    coversTypes: ["domestic_infant", "international", "foster"],
    requiresHomeStudy: true,
    requiresMatch: false,
    specialNeedsOnly: false,
    notes: "No application fee. For domestic: apply after TPR is signed. For international: apply after home study — referral preferred. No faith or orientation requirements.",
    documents: [
      "Family and Adoption Information Form",
      "Financial Statement / Monthly Budget",
      "Adoption Expense Form",
      "Grants, Fundraising and Donations Form",
      "Consent Form and Checklist",
      "Approved home study",
      "Most recent tax return with all schedules",
      "Current pay stub",
      "Cover letter (motivation, how grant helps, other funding pursued)",
    ],
    eligible: (i) => i.homeStudyStatus !== "not_started",
  },
  {
    id: "help-us-adopt",
    name: "Help Us Adopt",
    award: "Up to $30,000",
    deadlines: "6 cycles/year: Jan 4, Mar 1, May 3, Jul 5, Sep 6, Nov 1",
    applyUrl: "https://fs12.formsite.com/helpusadopt/application/",
    faithRequired: false,
    lgbtqEligible: true,
    coversTypes: ["domestic_infant", "international", "foster"],
    requiresHomeStudy: true,
    requiresMatch: false,
    specialNeedsOnly: false,
    notes: "Priority to applicants without existing children and those with prior disrupted placements. Cannot be simultaneously pregnant or undergoing infertility treatment. Award notification approximately 8 weeks after each deadline.",
    documents: [
      "Online application",
      "Expense sheet",
      "Personal statement",
      "Current home study",
      "Previous two years of tax returns",
    ],
    eligible: (i) =>
      i.homeStudyStatus !== "not_started" &&
      i.matchStatus !== "matched", // not yet finalized
  },
  {
    id: "national-adoption-foundation",
    name: "National Adoption Foundation",
    award: "$500–$2,000",
    deadlines: "Quarterly: last week of March, June, September, December",
    applyUrl: "https://www.fundyouradoption.org/adoption-grant-application",
    faithRequired: false,
    lgbtqEligible: true,
    coversTypes: ["domestic_infant", "international"],
    requiresHomeStudy: false,
    requiresMatch: false,
    specialNeedsOnly: false,
    notes: "One-page application. Only successful applicants are notified, within 15 days of each quarter's close. Demand exceeds available funds — not all qualified applicants receive awards. Does not cover foster or relative adoptions.",
    documents: [
      "One-page application",
      "Home study (completed or in progress)",
    ],
    eligible: (i) =>
      i.adoptionType !== "foster" &&
      i.homeStudyStatus !== "not_started",
  },
  {
    id: "show-hope",
    name: "Show Hope",
    award: "$8,000–$12,000",
    deadlines: "4 cycles/year: Jan 5, Mar 31, Jun 30, Sep 30",
    applyUrl: "https://showhope.org/our-work/adoption-aid/apply-for-an-adoption-aid-grant/",
    faithRequired: true,
    lgbtqEligible: false,
    coversTypes: ["domestic_infant", "international"],
    requiresHomeStudy: true,
    requiresMatch: false,
    specialNeedsOnly: false,
    notes: "Must agree to Statement of Faith and Biblical Context for Marriage and Sexuality. Single parents eligible. LGBTQ+ families are not eligible. Must use a licensed 501(c)(3) nonprofit agency. Does not cover foster care or independent adoptions. Funds disbursed to placing agency ~20 business days after you request disbursement.",
    documents: [
      "Prior year IRS tax forms (1040, W-2, or 1099)",
      "Net worth details and annual budget",
      "Approved home study",
      "Agency contact information",
      "Pastor reference (submitted online)",
      "Agency caseworker reference (submitted online)",
    ],
    eligible: (i) =>
      i.faith === "practicing_christian" &&
      i.lgbtq !== "yes" &&
      i.homeStudyStatus === "approved" &&
      i.matchStatus !== "matched" &&
      i.adoptionType !== "foster",
  },
  {
    id: "lifesong",
    name: "Lifesong for Orphans",
    award: "Matching grant — avg $2,500",
    deadlines: "Rolling",
    applyUrl: "https://lifesong.org/adoption/apply/",
    faithRequired: true,
    lgbtqEligible: false,
    coversTypes: ["international"],
    requiresHomeStudy: true,
    requiresMatch: false,
    specialNeedsOnly: false,
    notes: "Dollar-for-dollar matching grant — you must raise the same amount they give. Must be a practicing Christian with a letter from your home church. Goal is traditional 2-parent Christian families. Application must be received before child is placed.",
    documents: [
      "Lifesong application",
      "Letter of support from home church",
      "Proof of completed home study",
      "Financial documentation",
    ],
    eligible: (i) =>
      i.faith === "practicing_christian" &&
      i.lgbtq !== "yes" &&
      i.familyStructure !== "single" &&
      i.homeStudyStatus === "approved" &&
      i.adoptionType === "international",
  },
];

export function getQualifyingGrants(intake: GrantIntake): GrantMeta[] {
  return GRANTS.filter((g) => g.eligible(intake));
}

export function buildGrantFinderPrompt(intake: GrantIntake, grants: GrantMeta[]): string {
  const grantList = grants
    .map(
      (g) => `Grant ID: ${g.id}
Grant name: ${g.name}
Award: ${g.award}
What this grant looks for: ${g.notes}`
    )
    .join("\n\n");

  return `You are helping a prospective adoptive parent apply for adoption grants. Your job is to write a personal statement and a brief cover letter opener for each qualifying grant listed below. The statements should be honest, specific to this person's situation, and match what each grant looks for.

CRITICAL VOICE RULES:
- Plain, direct language — no sentimentality, no clichés
- No phrases like "beautiful journey", "incredible experience", "we feel called", "our hearts"
- No em-dashes
- No AI-sounding parallel structures
- Write in first person as the applicant
- Be specific to their situation, not generic
- Contractions are fine

APPLICANT SITUATION:
Name: ${intake.name}
Family structure: ${intake.familyStructure === "single" ? "Single person adopting" : intake.familyStructure === "married" ? "Married couple" : "Unmarried couple"}
Faith: ${intake.faith === "practicing_christian" ? "Practicing Christian" : intake.faith === "other_faith" ? "Other faith background" : "No religious affiliation"}
Adoption type: ${intake.adoptionType === "domestic_infant" ? "Domestic infant adoption" : intake.adoptionType === "foster" ? "Foster-to-adopt" : "International adoption"}
Home study status: ${intake.homeStudyStatus === "approved" ? "Home study approved" : "Home study in progress"}
Special needs: ${intake.specialNeeds === "yes" ? "Open to or pursuing a child with special needs" : intake.specialNeeds === "not_sure" ? "Open to discussing special needs" : "Not specifically pursuing special needs"}
Approximate household income: ${intake.income.replace(/_/g, " ")}
Children in home currently: ${intake.existingChildren === "none" ? "None" : "One or more"}
Why they are adopting (in their words): "${intake.whyAdopting}"

QUALIFYING GRANTS:
${grantList}

For each grant, produce:
1. personalStatement: A 200–250 word personal statement specifically written for that grant. It should address what that grant looks for, use specific details from the applicant's situation, and be ready to submit with minimal editing.
2. coverLetterOpener: 2–3 sentences that open a cover letter to that specific grant organization. Should feel personal and direct, not templated.

Return results for all ${grants.length} grants using the qualifying grant IDs exactly as provided.`;
}
