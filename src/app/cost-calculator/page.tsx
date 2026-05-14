import type { Metadata } from "next";
import Link from "next/link";
import { CostCalculator } from "@/components/CostCalculator";

export const metadata: Metadata = {
  title: "Adoption Cost Calculator",
  description:
    "Estimate the real cost of adoption by path — foster-to-adopt, domestic infant, or international — including your net cost after the federal tax credit and employer benefit.",
};

export default function CostCalculatorPage() {
  return (
    <>
      <div className="border-b border-warm-300/40 bg-cream-100 px-6 py-10">
        <div className="mx-auto max-w-xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Cost Calculator</span>
          </nav>
          <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Adoption cost calculator
          </h1>
          <p className="mt-4 text-lg text-warm-700">
            Select your path and answer a few questions. You get a line-by-line
            cost estimate and your net cost after the federal tax credit.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-xl px-6 py-12 sm:py-16">
        <CostCalculator />
      </div>
    </>
  );
}
