import type { Metadata } from "next";
import { GrantFinder } from "@/components/GrantFinder";

export const metadata: Metadata = {
  title: "Grant Finder",
  description:
    "Answer a few questions. Find every adoption grant you qualify for and get pre-written application templates.",
};

export default function GrantFinderPage() {
  return (
    <>
      <div className="border-b border-warm-300/40 bg-cream-100 px-6 py-12">
        <div className="mx-auto max-w-xl">
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Grant finder
          </h1>
          <p className="mt-4 text-lg text-warm-700">
            Answer a few questions. We&rsquo;ll find every adoption grant you
            qualify for and generate a personal statement draft for each one.
          </p>
          <p className="mt-3 text-sm text-warm-500">
            Takes about 5 minutes. Free. No account needed.
          </p>
        </div>
      </div>
      <GrantFinder />
    </>
  );
}
