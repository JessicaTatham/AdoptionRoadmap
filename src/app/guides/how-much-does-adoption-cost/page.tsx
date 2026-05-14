import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { CostGuideTabs } from "@/components/CostGuideTabs";
import { getGuideBySlug } from "@/data/guides";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


const SLUG = "how-much-does-adoption-cost";


export async function generateMetadata(): Promise<Metadata> {
  const guide = getGuideBySlug(SLUG);
  return {
    title: guide?.title,
    description: guide?.blurb,
  };
}

export default function HowMuchGuide() {
  const guide = getGuideBySlug(SLUG);
  if (!guide) return null;

  return (
    <article>
      <JsonLd data={articleSchema({ slug: "how-much-does-adoption-cost", title: "Adoption costs", description: guide?.blurb ?? "", section: "Money" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Adoption costs", url: "https://adoptionroadmap.com/guides/how-much-does-adoption-cost" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">
              Guides
            </Link>
          </nav>

          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">
            Guide
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            {guide.title}
          </h1>
          <p className="mt-6 text-sm text-warm-500">
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <div className="mb-12 max-w-3xl space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            Most cost guides on adoption are written by agencies. They quote a
            range, skip the parts that explain why the range is so wide, and
            end with something about how every adoption is unique. This one
            pulls from agency fee schedules, federal data, independent surveys,
            and current USCIS filings. Numbers are current to 2025&ndash;2026.
          </p>
          <p>
            Use the tabs below to dig into whichever path you&rsquo;re
            considering. The overview table at the top shows how costs compare
            across all three.
          </p>
        </div>

        <CostGuideTabs />
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No
            spam.
          </p>
          <NewsletterForm formId="guide-cost-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
