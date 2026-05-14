export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adoptionroadmap.com";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Adoption Roadmap",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  description:
    "Adoption Roadmap provides comprehensive, research-based guides and tools for people navigating the adoption process in the United States.",
  foundingDate: "2026",
  sameAs: [],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Adoption Roadmap",
  url: SITE_URL,
  description:
    "Every major question about adoption — costs, timelines, paths, grants, the home study, open adoption — answered in one place.",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/guides` },
    "query-input": "required name=search_term_string",
  },
};

export function articleSchema({
  title,
  description,
  slug,
  section,
}: {
  title: string;
  description: string;
  slug: string;
  section: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}/guides/${slug}`,
    author: {
      "@type": "Person",
      name: "Jess",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "Adoption Roadmap",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-full.png` },
    },
    dateModified: new Date().toISOString().split("T")[0],
    articleSection: section,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: "Adoption Roadmap",
      url: SITE_URL,
    },
  };
}

export function breadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function faqSchema(questions: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
