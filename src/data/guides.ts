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
];

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return guides.find((g) => g.slug === slug);
}
