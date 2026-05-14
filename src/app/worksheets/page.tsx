import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cost worksheets",
  description: "Spreadsheets for budgeting and comparing the cost of each adoption path.",
};

export default function WorksheetsPage() {
  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Cost worksheets</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Cost worksheets
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            Spreadsheets for budgeting each path and comparing your options side by side.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="rounded-xl border border-stone-400/40 bg-cream-50 px-6 py-10 text-center">
          <p className="font-serif text-2xl text-ink">Coming soon.</p>
          <p className="mt-3 text-warm-700">
            Downloadable spreadsheets are in progress. In the meantime, the cost guide has
            detailed line-item breakdowns for every path.
          </p>
          <div className="mt-6">
            <Link href="/guides/how-much-does-adoption-cost"
              className="inline-block rounded-full bg-terracotta-500 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600">
              Read the cost guide →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
