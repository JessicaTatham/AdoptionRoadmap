import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adoption glossary",
  description: "Plain definitions for every term you'll run into during the adoption process.",
};

const terms: { term: string; definition: string }[] = [
  { term: "Adoption assistance", definition: "Ongoing financial support — including monthly payments and Medicaid — provided to families who adopt children from foster care. Based on the child's characteristics, not the family's income." },
  { term: "Adoption Taxpayer Identification Number (ATIN)", definition: "A temporary ID number issued by the IRS for a child whose adoption is not yet finalized and who doesn't have a Social Security number. Valid for two years." },
  { term: "Adoptive placement", definition: "Placement of a child specifically for the purpose of adoption, as distinct from a foster placement." },
  { term: "Article 5 letter", definition: "A letter from the US Embassy or Consulate in the receiving country, confirming that a family is approved to adopt and that a specific child is approved to immigrate. Required in Hague Convention adoptions before a child can be placed." },
  { term: "Birth parent", definition: "The biological parent of a child. In domestic adoption, birth parents may retain certain contact rights depending on the open adoption agreement." },
  { term: "CARA", definition: "Central Adoption Resource Authority — India's government body that oversees all domestic and intercountry adoptions from India." },
  { term: "CCAA / CCCWA", definition: "China Center for Children's Welfare and Adoption — the Chinese government authority that oversaw international adoptions from China. China's international adoption program closed in August 2024." },
  { term: "Child Citizenship Act of 2000", definition: "Federal law under which internationally adopted children who enter the US on an IR-3 or IH-3 immigrant visa automatically acquire US citizenship upon entry." },
  { term: "Concurrent planning", definition: "The practice of simultaneously pursuing reunification with the birth family and an alternative permanency plan (usually adoption) in foster care cases." },
  { term: "Consent", definition: "Formal legal agreement by a birth parent to terminate parental rights and allow adoption. Governed by state law; revocation periods vary by state." },
  { term: "Disruption", definition: "When an adoption match or placement ends before finalization — typically when a birth parent changes their mind, or when a family and child are unable to form a bond." },
  { term: "Dissolution", definition: "When an adoption ends after it has been legally finalized. Rare, but it happens. The child re-enters the foster care system." },
  { term: "Dossier", definition: "The compiled set of authenticated documents submitted to a foreign country's central authority as part of an international adoption application. Typically includes the home study, financial documents, medical exams, background checks, and personal statements — all notarized, apostilled, and translated." },
  { term: "Ethical agency", definition: "An adoption agency that operates transparently, does not charge excessive fees, does not coerce birth parents, and places children's interests above its own financial interests." },
  { term: "Finalization", definition: "The court hearing at which an adoption becomes legally complete. After finalization, the adoptive parents have full legal parental rights and the birth parents' rights are permanently extinguished." },
  { term: "Foster care", definition: "Temporary care provided by licensed families for children who have been removed from their birth families by the state. The primary goal is reunification with the birth family." },
  { term: "Guardian ad litem (GAL)", definition: "A person appointed by the court to represent the best interests of a child in legal proceedings. Sometimes called a CASA (Court Appointed Special Advocate) when filled by a trained volunteer." },
  { term: "Hague Convention", definition: "The international treaty governing intercountry adoption between member countries. Countries that are Hague signatories must follow a standardized process designed to prevent child trafficking and ensure ethical practices." },
  { term: "Home study", definition: "A formal assessment of prospective adoptive parents conducted by a licensed social worker. Includes background checks, interviews, home visits, and a written report. Required for all adoptions." },
  { term: "ICPC", definition: "Interstate Compact on the Placement of Children — a legal agreement between all US states requiring approval from both the sending and receiving state before a child can cross state lines for adoption." },
  { term: "I-800A", definition: "The USCIS form filed before a specific child is identified in a Hague Convention country adoption. Asks: is this family suitable to adopt internationally? Approval is valid 15 months." },
  { term: "I-800", definition: "The USCIS form filed after a specific child is matched in a Hague Convention country adoption. Asks: is this specific child eligible to immigrate as an adoptee?" },
  { term: "ICBF", definition: "Instituto Colombiano de Bienestar Familiar — Colombia's government authority overseeing intercountry adoption." },
  { term: "Kinship adoption", definition: "Adoption of a child by a relative — grandparent, aunt, uncle, sibling, or other family member. Typically lower cost and sometimes has modified home study requirements." },
  { term: "Legal risk placement", definition: "A placement in which a child is placed with a family with the intent to adopt, but parental rights have not yet been fully and finally terminated. The 'legal risk' is the family's — if TPR fails, the child may not be available for adoption." },
  { term: "LGBTQ+ adoption", definition: "Adoption by LGBTQ+ individuals or couples. Legal in all 50 states, but some private agencies with religious affiliations may refuse to serve LGBTQ+ families." },
  { term: "Matching", definition: "The process by which a prospective adoptive family is connected with a specific child. In domestic infant adoption, birth parents typically select the adoptive family. In foster care, a caseworker makes the match." },
  { term: "Non-recurring adoption expenses", definition: "One-time costs associated with completing an adoption, such as court fees, attorney fees, and home study costs. Reimbursable by many states (up to $2,000 federally) for foster care adoptions." },
  { term: "Open adoption", definition: "An adoption arrangement in which the adoptive family and birth family maintain some form of contact after placement — ranging from periodic letters and photos to in-person visits." },
  { term: "Orphan", definition: "A child whose parents have died or are unable to care for them. In international adoption, the legal definition under US immigration law is more specific and does not simply mean 'no living parents.'" },
  { term: "PACA", definition: "Post-Adoption Contact Agreement — a formal written agreement between adoptive and birth families specifying the nature and frequency of contact after adoption. Legally enforceable in roughly half of US states." },
  { term: "Permanency plan", definition: "The long-term plan for a child in foster care — typically reunification, adoption, guardianship, or another planned permanent living arrangement." },
  { term: "Post-placement supervision", definition: "Mandatory visits from a social worker after a child is placed with adoptive parents and before finalization. Typically required for six months; the worker prepares a report for the court recommending finalization." },
  { term: "PRIDE training", definition: "Parent Resources for Information, Development, and Education — the most widely used pre-service training curriculum for prospective foster and adoptive parents. Typically 27 hours." },
  { term: "Qualified adoption expenses", definition: "Adoption-related costs that qualify for the federal adoption tax credit. Includes attorney fees, court costs, home study fees, and travel. Does not include birth mother living expenses (gray area) or stepchild adoptions." },
  { term: "Relinquishment", definition: "The act by which a birth parent voluntarily gives up parental rights, typically as part of a voluntary surrender in a domestic infant adoption." },
  { term: "Reunification", definition: "Return of a child in foster care to their birth family. This is the primary goal of the foster care system; approximately 45% of children who exit foster care do so through reunification." },
  { term: "Special needs", definition: "In adoption contexts, this term has two different meanings. (1) For the federal adoption tax credit: a government determination that a child would not be adopted without assistance — based on age, race, or prior history, not necessarily a disability. (2) In international adoption: a medical or developmental condition, older age, or sibling group status that makes a child harder to place." },
  { term: "Surrender", definition: "See relinquishment." },
  { term: "Termination of parental rights (TPR)", definition: "The legal process by which a parent's rights and responsibilities regarding their child are permanently ended by a court. A prerequisite to adoption in almost all cases. Can be voluntary (surrender) or involuntary (court-ordered)." },
  { term: "Title IV-E", definition: "The federal funding stream that pays for foster care maintenance and adoption assistance for eligible children. Children who qualify for Title IV-E adoption assistance receive monthly payments and Medicaid after adoption, regardless of the adoptive family's income." },
  { term: "Transracial adoption", definition: "Adoption of a child of a different race or ethnicity than the adoptive parents. The most common form in the US is white families adopting Black, Latino, or Asian children." },
  { term: "USCIS", definition: "US Citizenship and Immigration Services — the federal agency that processes immigration petitions for internationally adopted children, including I-800A and I-800 applications." },
  { term: "Waiting child", definition: "A child who is legally free for adoption and available for placement, typically listed on a photolisting such as AdoptUSKids or Reece's Rainbow." },
];

export default function GlossaryPage() {
  const grouped = terms.reduce<Record<string, typeof terms>>((acc, term) => {
    const letter = term.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(term);
    return acc;
  }, {});

  const letters = Object.keys(grouped).sort();

  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Glossary</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Glossary
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            Plain definitions for the terms you&rsquo;ll run into during the adoption process.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {letters.map((letter) => (
              <a key={letter} href={`#${letter}`}
                className="rounded px-2 py-1 text-sm font-medium text-warm-600 hover:bg-cream-200 hover:text-ink">
                {letter}
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-12">
          {letters.map((letter) => (
            <div key={letter} id={letter} className="scroll-mt-8">
              <h2 className="font-serif text-2xl text-ink">{letter}</h2>
              <div className="mt-4 space-y-5 border-t border-warm-300/40 pt-5">
                {grouped[letter].map(({ term, definition }) => (
                  <div key={term}>
                    <dt className="font-medium text-ink">{term}</dt>
                    <dd className="mt-1 text-warm-700">{definition}</dd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
