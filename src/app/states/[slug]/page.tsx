import type { Metadata } from "next";
import Link from "next/link";

const stateNames: Record<string, string> = {
  "alabama": "Alabama", "alaska": "Alaska", "arizona": "Arizona",
  "arkansas": "Arkansas", "california": "California", "colorado": "Colorado",
  "connecticut": "Connecticut", "delaware": "Delaware", "florida": "Florida",
  "georgia": "Georgia", "hawaii": "Hawaii", "idaho": "Idaho",
  "illinois": "Illinois", "indiana": "Indiana", "iowa": "Iowa",
  "kansas": "Kansas", "kentucky": "Kentucky", "louisiana": "Louisiana",
  "maine": "Maine", "maryland": "Maryland", "massachusetts": "Massachusetts",
  "michigan": "Michigan", "minnesota": "Minnesota", "mississippi": "Mississippi",
  "missouri": "Missouri", "montana": "Montana", "nebraska": "Nebraska",
  "nevada": "Nevada", "new-hampshire": "New Hampshire", "new-jersey": "New Jersey",
  "new-mexico": "New Mexico", "new-york": "New York", "north-carolina": "North Carolina",
  "north-dakota": "North Dakota", "ohio": "Ohio", "oklahoma": "Oklahoma",
  "oregon": "Oregon", "pennsylvania": "Pennsylvania", "rhode-island": "Rhode Island",
  "south-carolina": "South Carolina", "south-dakota": "South Dakota",
  "tennessee": "Tennessee", "texas": "Texas", "utah": "Utah",
  "vermont": "Vermont", "virginia": "Virginia", "washington": "Washington",
  "west-virginia": "West Virginia", "wisconsin": "Wisconsin", "wyoming": "Wyoming",
};

export async function generateStaticParams() {
  return Object.keys(stateNames).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = stateNames[slug] ?? "State";
  return {
    title: `Adoption in ${name}`,
    description: `Adoption laws, costs, agencies, and resources specific to ${name}.`,
  };
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = stateNames[slug] ?? "This state";

  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/states" className="hover:text-ink">States</Link>
            <span className="px-2">/</span>
            <span className="text-ink">{name}</span>
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Adoption in {name}
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            State-specific laws, costs, agencies, and resources for {name}.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="rounded-xl border border-stone-400/40 bg-cream-50 px-6 py-8 text-center">
          <p className="font-serif text-2xl text-ink">This page is being built.</p>
          <p className="mt-3 text-warm-700">
            {name}-specific adoption information is in progress. In the meantime,
            the guides below cover what you need to know regardless of state.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/guides/how-much-does-adoption-cost" className="font-medium text-teal-600 hover:text-teal-700">
              Adoption costs →
            </Link>
            <Link href="/guides/adoption-timelines" className="font-medium text-teal-600 hover:text-teal-700">
              Adoption timelines →
            </Link>
            <Link href="/guides/home-study" className="font-medium text-teal-600 hover:text-teal-700">
              The home study →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
