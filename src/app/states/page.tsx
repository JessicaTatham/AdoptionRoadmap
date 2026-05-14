import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adoption by state",
  description:
    "State-specific adoption laws, costs, and resources. What applies where you live.",
};

const states = [
  { name: "Alabama", slug: "alabama" },
  { name: "Alaska", slug: "alaska" },
  { name: "Arizona", slug: "arizona" },
  { name: "Arkansas", slug: "arkansas" },
  { name: "California", slug: "california" },
  { name: "Colorado", slug: "colorado" },
  { name: "Connecticut", slug: "connecticut" },
  { name: "Delaware", slug: "delaware" },
  { name: "Florida", slug: "florida" },
  { name: "Georgia", slug: "georgia" },
  { name: "Hawaii", slug: "hawaii" },
  { name: "Idaho", slug: "idaho" },
  { name: "Illinois", slug: "illinois" },
  { name: "Indiana", slug: "indiana" },
  { name: "Iowa", slug: "iowa" },
  { name: "Kansas", slug: "kansas" },
  { name: "Kentucky", slug: "kentucky" },
  { name: "Louisiana", slug: "louisiana" },
  { name: "Maine", slug: "maine" },
  { name: "Maryland", slug: "maryland" },
  { name: "Massachusetts", slug: "massachusetts" },
  { name: "Michigan", slug: "michigan" },
  { name: "Minnesota", slug: "minnesota" },
  { name: "Mississippi", slug: "mississippi" },
  { name: "Missouri", slug: "missouri" },
  { name: "Montana", slug: "montana" },
  { name: "Nebraska", slug: "nebraska" },
  { name: "Nevada", slug: "nevada" },
  { name: "New Hampshire", slug: "new-hampshire" },
  { name: "New Jersey", slug: "new-jersey" },
  { name: "New Mexico", slug: "new-mexico" },
  { name: "New York", slug: "new-york" },
  { name: "North Carolina", slug: "north-carolina" },
  { name: "North Dakota", slug: "north-dakota" },
  { name: "Ohio", slug: "ohio" },
  { name: "Oklahoma", slug: "oklahoma" },
  { name: "Oregon", slug: "oregon" },
  { name: "Pennsylvania", slug: "pennsylvania" },
  { name: "Rhode Island", slug: "rhode-island" },
  { name: "South Carolina", slug: "south-carolina" },
  { name: "South Dakota", slug: "south-dakota" },
  { name: "Tennessee", slug: "tennessee" },
  { name: "Texas", slug: "texas" },
  { name: "Utah", slug: "utah" },
  { name: "Vermont", slug: "vermont" },
  { name: "Virginia", slug: "virginia" },
  { name: "Washington", slug: "washington" },
  { name: "West Virginia", slug: "west-virginia" },
  { name: "Wisconsin", slug: "wisconsin" },
  { name: "Wyoming", slug: "wyoming" },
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
            Laws, costs, and resources vary significantly from state to state.
            Find what applies where you live.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-stone-400/30 sm:grid-cols-3 lg:grid-cols-4">
          {states.map((state) => (
            <Link
              key={state.slug}
              href={`/states/${state.slug}`}
              className="bg-cream-50 px-5 py-4 text-base text-ink transition hover:bg-white hover:text-teal-700"
            >
              {state.name} →
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-warm-500">
          State pages are being built out. Check back regularly.
        </p>
      </div>
    </>
  );
}
