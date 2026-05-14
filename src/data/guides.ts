export type GuideMeta = {
  slug: string;
  title: string;
  blurb: string;
  category: "money" | "process" | "paths" | "deeper";
  image?: string;
  imageAlt?: string;
  imageFocus?: string; // CSS object-position value e.g. "center 70%"
};

export const guides: GuideMeta[] = [
  // Money
  {
    slug: "how-much-does-adoption-cost",
    title: "Adoption costs",
    blurb: "Every path's real cost, broken down by line item. What the agency brochures leave out.",
    category: "money",
    image: "/images/mathieu-stern-1fzyz-bmKBw-unsplash.jpg",
    imageAlt: "Miniature figures standing on a pile of coins",
  },
  {
    slug: "adoption-tax-credit",
    title: "The adoption tax credit",
    blurb: "How much you get back, what qualifies, and what changed in 2025 — including the new partial refundability.",
    category: "money",
    image: "/images/romain-dancre-doplSDELX7E-unsplash.jpg",
    imageAlt: "Person signing official documents",
  },
  {
    slug: "adoption-grants",
    title: "Adoption grants",
    blurb: "Every major grant — eligibility, award amounts, application deadlines, and direct links to apply.",
    category: "money",
    image: "/images/kelly-sikkema-XX2WTbLr3r8-unsplash.jpg",
    imageAlt: "One hand giving a paper heart to another",
  },
  // Process
  {
    slug: "adoption-timelines",
    title: "Adoption timelines",
    blurb: "Stage-by-stage timelines for every path. How agencies count their averages, and why those numbers can mislead.",
    category: "process",
    image: "/images/jon-tyson-dm9EHhIZm-k-unsplash.jpg",
    imageAlt: "Wall of different clocks showing various times",
  },
  {
    slug: "home-study",
    title: "The home study",
    blurb: "What it involves, what you will be asked, what the social worker is looking for, and what disqualifies people.",
    category: "process",
    image: "/images/vitaly-gariev-9NbhgqOUjnc-unsplash.jpg",
    imageAlt: "Couple meeting with a social worker in their home",
  },
  {
    slug: "how-foster-to-adopt-works",
    title: "How foster-to-adopt works",
    blurb: "The full process from first contact through finalization — what happens at each stage and what to expect.",
    category: "process",
    image: "/images/vidar-nordli-mathisen-Kuu5mmxkwW4-unsplash.jpg",
    imageAlt: "Open road stretching to the horizon through golden fields",
  },
  // Paths
  {
    slug: "foster-to-adopt-vs-domestic-infant",
    title: "Foster-to-adopt vs. domestic infant",
    blurb: "The children, the process, the money, and the emotional reality of each path — side by side.",
    category: "paths",
    image: "/images/charlein-gracia--Ux5mdMJNEA-unsplash.jpg",
    imageAlt: "Three children sitting together with backs turned",
    imageFocus: "center 65%",
  },
  {
    slug: "single-parent-adoption",
    title: "Single parent adoption",
    blurb: "Every path, every legal requirement, the home study specifics, and the financial reality of adopting on one income.",
    category: "paths",
    image: "/images/dvir-adler-uSj_ce8vtyE-unsplash.jpg",
    imageAlt: "Parent and child silhouette at beach sunset",
    imageFocus: "center 70%",
  },
  {
    slug: "how-international-adoption-works",
    title: "How international adoption works",
    blurb: "Country timelines, the dossier, USCIS filings, re-adoption, post-adoption reporting, and what to prepare for medically.",
    category: "paths",
    image: "/images/kabita-darlami-dhHG-maSW9o-unsplash.jpg",
    imageAlt: "Family walking together from behind on a path",
    imageFocus: "center 80%",
  },
  {
    slug: "international-adoption-agencies",
    title: "International adoption agencies",
    blurb: "Every active Hague-accredited agency by country, with first steps, published fees, LGBTQ+ status, and red flags.",
    category: "paths",
    image: "/images/luemen-rutkowski-ZWbBxZ6zTwM-unsplash.jpg",
    imageAlt: "Parent holding baby in mountain meadow",
  },
  // Deeper
  {
    slug: "international-adoption-special-needs",
    title: "Special needs adoption internationally",
    blurb: "What the term means, which conditions are common by country, how to find waiting children, and the preadoption medical review.",
    category: "deeper",
    image: "/images/brina-blum-d-RwmHvHPPg-unsplash.jpg",
    imageAlt: "Toddler with back turned among plants and books",
  },
  {
    slug: "open-adoption",
    title: "Open adoption",
    blurb: "What it looks like in practice, what the research shows, and what families wish they had understood before committing.",
    category: "deeper",
    image: "/images/aditi-gautam-6E0k2yNuk8c-unsplash.jpg",
    imageAlt: "Two hands reaching toward each other with shadows",
  },
  {
    slug: "transracial-adoption",
    title: "Transracial adoption",
    blurb: "Specific, practical guidance on hair care, building real community, racial identity work, and what adult transracial adoptees say mattered.",
    category: "deeper",
    image: "/images/sai-de-silva-httxBNGKapo-unsplash.jpg",
    imageAlt: "Mother and child on a city street",
  },
  {
    slug: "adoption-reading-list",
    title: "What to read",
    blurb: "An annotated reading list centered on adoptee perspectives — memoirs, research, children's books, and communities.",
    category: "deeper",
    image: "/images/annika-marek-barta-fkrHmwlutwY-unsplash.jpg",
    imageAlt: "Hands holding books that say spirit of adoption",
  },
];

export const guidesByCategory = {
  money:   guides.filter(g => g.category === "money"),
  process: guides.filter(g => g.category === "process"),
  paths:   guides.filter(g => g.category === "paths"),
  deeper:  guides.filter(g => g.category === "deeper"),
};

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return guides.find((g) => g.slug === slug);
}
