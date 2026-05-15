import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adoptionroadmap.com";

const guideslugs = [
  "how-much-does-adoption-cost",
  "adoption-tax-credit",
  "adoption-grants",
  "adoption-timelines",
  "home-study",
  "how-foster-to-adopt-works",
  "foster-to-adopt-vs-domestic-infant",
  "single-parent-adoption",
  "how-international-adoption-works",
  "international-adoption-agencies",
  "international-adoption-special-needs",
  "open-adoption",
  "transracial-adoption",
  "adoption-reading-list",
];

const stateSlugs = [
  "alabama","alaska","arizona","arkansas","california","colorado",
  "connecticut","delaware","florida","georgia","hawaii","idaho",
  "illinois","indiana","iowa","kansas","kentucky","louisiana",
  "maine","maryland","massachusetts","michigan","minnesota",
  "mississippi","missouri","montana","nebraska","nevada",
  "new-hampshire","new-jersey","new-mexico","new-york",
  "north-carolina","north-dakota","ohio","oklahoma","oregon",
  "pennsylvania","rhode-island","south-carolina","south-dakota",
  "tennessee","texas","utah","vermont","virginia","washington",
  "west-virginia","wisconsin","wyoming",
];

const journalSlugs = [
  "before-we-get-into-it",
  "orientation",
];

const pathSlugs = ["foster-to-adopt", "domestic-infant", "international"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core = [
    { url: `${SITE_URL}/`,                priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/guides`,          priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/start`,            priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/cost-calculator`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/grant-finder`,    priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/profile-book`,    priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/journal`,         priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${SITE_URL}/states`,          priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/glossary`,        priority: 0.6, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/checklists`,      priority: 0.6, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/questions-to-ask`,priority: 0.6, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/worksheets`,      priority: 0.5, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/about`,           priority: 0.5, changeFrequency: "monthly" as const },
    { url: `${SITE_URL}/contact`,         priority: 0.4, changeFrequency: "yearly" as const },
    { url: `${SITE_URL}/privacy`,         priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${SITE_URL}/terms`,           priority: 0.3, changeFrequency: "yearly" as const },
  ].map((entry) => ({ ...entry, lastModified: now }));

  const guides = guideslugs.map((slug) => ({
    url: `${SITE_URL}/guides/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const paths = pathSlugs.map((slug) => ({
    url: `${SITE_URL}/paths/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const journal = journalSlugs.map((slug) => ({
    url: `${SITE_URL}/journal/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const states = stateSlugs.map((slug) => ({
    url: `${SITE_URL}/states/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...core, ...guides, ...paths, ...journal, ...states];
}
