import type { Metadata } from "next";
import Link from "next/link";
import { USMap } from "@/components/USMap";

export const metadata: Metadata = {
  title: "Adoption by state",
  description:
    "State-specific adoption laws, costs, and resources. What applies where you live.",
};

const featuredStates = [
  "California", "Texas", "Florida", "New York",
  "Illinois", "Pennsylvania", "Ohio", "Georgia",
];

export default function StatesPage() {
  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">States</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Adoption by state.
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            Laws, costs, and resources vary significantly. Click your state to
            find what applies where you live.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        {/* Interactive map */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-cream-50 p-4 sm:p-8">
          <USMap />
        </div>

        {/* Text grid fallback / popular states */}
        <div className="mt-10">
          <p className="text-sm font-medium text-warm-500 uppercase tracking-wide">
            Most visited
          </p>
          <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-stone-400/30 sm:grid-cols-4">
            {featuredStates.map((name) => (
              <Link
                key={name}
                href={`/states/${name.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-cream-50 px-5 py-4 text-base text-ink transition hover:bg-white hover:text-teal-700"
              >
                {name} →
              </Link>
            ))}
          </div>
        </div>

        {/* All states */}
        <div className="mt-10">
          <p className="text-sm font-medium text-warm-500 uppercase tracking-wide">
            All states
          </p>
          <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-stone-400/20 sm:grid-cols-3 lg:grid-cols-4">
            {[
              "Alabama","Alaska","Arizona","Arkansas","California","Colorado",
              "Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho",
              "Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana",
              "Maine","Maryland","Massachusetts","Michigan","Minnesota",
              "Mississippi","Missouri","Montana","Nebraska","Nevada",
              "New Hampshire","New Jersey","New Mexico","New York",
              "North Carolina","North Dakota","Ohio","Oklahoma","Oregon",
              "Pennsylvania","Rhode Island","South Carolina","South Dakota",
              "Tennessee","Texas","Utah","Vermont","Virginia","Washington",
              "West Virginia","Wisconsin","Wyoming",
            ].map((name) => (
              <Link
                key={name}
                href={`/states/${name.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-white/60 px-4 py-3 text-sm text-ink transition hover:bg-white hover:text-teal-700"
              >
                {name}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-warm-500">
          Individual state pages are being built out. Check back regularly.
        </p>
      </div>
    </>
  );
}
