import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Plain-language guides to the questions everyone asks first. And the ones nobody warns you about.",
};

export default function GuidesIndexPage() {
  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <span className="text-ink">Guides</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            The guides.
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-warm-700">
            Plain-language guides to the questions everyone asks first. And the
            ones nobody warns you about.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <ul className="space-y-12">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-t border-ink/80 pt-6">
              <Link href={`/guides/${guide.slug}`} className="group block">
                <h2 className="font-serif text-2xl leading-tight text-ink transition group-hover:text-teal-700 sm:text-3xl">
                  {guide.title}
                </h2>
                <p className="mt-4 text-warm-700">{guide.blurb}</p>
                <p className="mt-4 text-sm text-warm-500">
                  {guide.readTime} · Last updated {guide.lastUpdated}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-teal-600 group-hover:text-teal-700">
                  Read guide →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-16 text-warm-500">
          More guides in progress: foster-to-adopt vs. private, the adoption
          tax credit, realistic timelines, employer adoption benefits, single
          parent adoption, LGBTQ adoption, adoption after infertility, and
          state-by-state walkthroughs.
        </p>
      </div>
    </>
  );
}
