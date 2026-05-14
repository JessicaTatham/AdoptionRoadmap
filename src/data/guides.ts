export type GuideMeta = {
  slug: string;
  title: string;
  blurb: string;
  readTime: string;
  lastUpdated: string;
};

export const guides: GuideMeta[] = [
  {
    slug: "how-much-does-adoption-cost",
    title: "How much does adoption actually cost in 2026?",
    blurb:
      "Every path's real cost. Including what the agency brochures leave out.",
    readTime: "8 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "adoption-timelines",
    title: "Adoption timelines: how long each path actually takes",
    blurb:
      "Stage-by-stage timeline data for foster-to-adopt, domestic infant, and international adoption. Real numbers, not agency marketing.",
    readTime: "18 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "adoption-grants",
    title: "Adoption grants: who gives money, how much, and how to apply",
    blurb:
      "Every major adoption grant — eligibility, award amounts, deadlines, and direct application links.",
    readTime: "10 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "how-international-adoption-works",
    title: "How international adoption works",
    blurb:
      "Country timelines, the dossier, USCIS filings, re-adoption, post-adoption reporting, and what to prepare for medically.",
    readTime: "12 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "international-adoption-agencies",
    title: "International adoption agencies: who to work with and how to apply",
    blurb:
      "Every active Hague-accredited agency by country, with first steps, fees where published, LGBTQ+ status, and red flags to know.",
    readTime: "10 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "international-adoption-special-needs",
    title: "Adopting a child with special needs internationally",
    blurb:
      "What 'special needs' actually means, which conditions are common in which countries, how to find waiting children, and the preadoption medical review.",
    readTime: "8 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "adoption-tax-credit",
    title: "The adoption tax credit, explained",
    blurb: "How much you can actually get back, what counts as a qualifying expense, how to claim it correctly, and what changed in 2025.",
    readTime: "15 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "home-study",
    title: "The adoption home study: what actually happens",
    blurb: "What the home study involves, what you'll be asked, what they're looking for in your home, what disqualifies people, and how to be genuinely prepared.",
    readTime: "18 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "single-parent-adoption",
    title: "Single parent adoption: the complete guide",
    blurb:
      "Every path, every legal requirement, the home study differences, the financial reality, and the emotional truth that other guides skip — written for someone doing this alone.",
    readTime: "25 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "foster-to-adopt-vs-domestic-infant",
    title: "Foster-to-adopt vs. domestic infant adoption: a complete comparison",
    blurb:
      "Every meaningful difference between the two paths — the children, the process, the money, the emotional reality, and what families wish they'd known.",
    readTime: "20 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "how-foster-to-adopt-works",
    title: "How foster-to-adopt actually works",
    blurb: "The full process, step by step — from first contact with an agency through finalization in court. What actually happens at each stage, and what to expect.",
    readTime: "20 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "open-adoption",
    title: "Open adoption: what it actually means",
    blurb:
      "Most domestic infant adoptions are now open — but most families don't understand what they're committing to. Research on outcomes, the legal reality of agreements, what contact looks like at year 1 vs. year 10, what children need, and what to do when it gets complicated.",
    readTime: "25 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "transracial-adoption",
    title: "Transracial adoption: what families actually need to do",
    blurb: "Not just an acknowledgment of responsibility — specific, practical guidance on hair care, building real community, racial identity work, and what adult transracial adoptees say mattered.",
    readTime: "22 min read",
    lastUpdated: "May 2026",
  },
  {
    slug: "adoption-reading-list",
    title: "What to read before and after you adopt",
    blurb: "An annotated reading list that centers adoptee perspectives -- memoirs, research, children's books, podcasts, and communities. Curated and honest, not exhaustive.",
    readTime: "12 min read",
    lastUpdated: "May 2026",
  },
];

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return guides.find((g) => g.slug === slug);
}
