import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const paths = [
  {
    href: "/paths/foster-to-adopt",
    name: "Foster-to-Adopt",
    cost: "$0 – $5K",
    timeline: "1 – 3 years",
    blurb:
      "Adopting from foster care, often older children or sibling groups. Lowest cost, highest need.",
  },
  {
    href: "/paths/domestic-infant",
    name: "Domestic Infant",
    cost: "$30K – $60K",
    timeline: "1 – 4 years",
    blurb:
      "Private adoption of a newborn through an agency or attorney. Most common path families consider first.",
  },
  {
    href: "/paths/international",
    name: "International",
    cost: "$30K – $60K",
    timeline: "2 – 5 years",
    blurb:
      "Adopting from another country. Far fewer countries are open than a decade ago.",
  },
];

const featuredGuides = [
  {
    href: "/guides/how-much-does-adoption-cost",
    title: "How much does adoption actually cost in 2026?",
    blurb:
      "A complete breakdown by path — what's real, what's misleading, and where the hidden costs live.",
  },
  {
    href: "/guides/foster-vs-private-adoption",
    title: "Foster-to-adopt vs. private adoption",
    blurb:
      "How they actually compare on cost, timeline, and what to expect from each.",
  },
  {
    href: "/guides/adoption-tax-credit",
    title: "The adoption tax credit, explained",
    blurb:
      "How much you can actually get back, and what counts as a qualifying expense.",
  },
  {
    href: "/guides/adoption-timelines",
    title: "How long does adoption take?",
    blurb:
      "Realistic timelines for every path — not the marketing version.",
  },
];

const states = [
  { href: "/states/california", name: "California" },
  { href: "/states/texas", name: "Texas" },
  { href: "/states/florida", name: "Florida" },
  { href: "/states/new-york", name: "New York" },
  { href: "/states/illinois", name: "Illinois" },
  { href: "/states/pennsylvania", name: "Pennsylvania" },
  { href: "/states/ohio", name: "Ohio" },
  { href: "/states/georgia", name: "Georgia" },
];

const referenceLinks = [
  {
    href: "/glossary",
    title: "Glossary",
    blurb: "Plain definitions for the 100+ terms you'll meet along the way.",
  },
  {
    href: "/worksheets",
    title: "Cost worksheets",
    blurb: "Spreadsheets for budgeting and comparing the cost of each path.",
  },
  {
    href: "/checklists",
    title: "Checklists",
    blurb: "What to actually do in your first 30, 60, and 90 days.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <section className="px-6 pb-14 pt-20 sm:pb-20 sm:pt-28">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-serif text-[2.75rem] leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
              Adoption is one of the most overwhelming research projects of
              your life.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-relaxed text-warm-700">
              We made one place that lays it all out. Real costs, real
              timelines, and the rules where you live — for every path. Plus a
              15-minute finder, when you&rsquo;re ready, to help you decide
              what fits.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/start"
                className="inline-flex h-13 items-center rounded-full bg-terracotta-500 px-7 py-3 text-base font-medium text-cream-50 transition hover:bg-terracotta-600"
              >
                Find your pathway — 15 min
              </Link>
              <Link
                href="/guides"
                className="text-base text-warm-700 underline decoration-stone-400 underline-offset-4 transition hover:text-ink hover:decoration-ink"
              >
                Or start with the guides
              </Link>
            </div>

            <p className="mt-5 text-sm text-warm-500">
              Free. No agency will contact you. We don&rsquo;t sell your
              information.
            </p>
          </div>
        </section>

        <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Three paths to adoption.
              </h2>
              <p className="mt-4 text-lg text-warm-700">
                They look nothing alike — in cost, in timeline, in what they
                ask of you.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paths.map((path) => (
                <Link
                  key={path.href}
                  href={path.href}
                  className="group flex h-full flex-col border-t-2 border-ink bg-cream-50 p-6 transition hover:border-teal-600 hover:bg-white"
                >
                  <h3 className="font-serif text-2xl leading-tight text-ink">
                    {path.name}
                  </h3>
                  <dl className="mt-5 space-y-2 text-sm">
                    <div className="flex justify-between border-b border-stone-400/40 pb-2">
                      <dt className="text-warm-500">Cost</dt>
                      <dd className="font-medium text-ink">{path.cost}</dd>
                    </div>
                    <div className="flex justify-between border-b border-stone-400/40 pb-2">
                      <dt className="text-warm-500">Timeline</dt>
                      <dd className="font-medium text-ink">{path.timeline}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-sm leading-relaxed text-warm-700">
                    {path.blurb}
                  </p>
                  <span className="mt-auto pt-6 text-sm font-medium text-teal-600 transition group-hover:text-teal-700">
                    Read about this path →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-50 px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
              <div>
                <p className="font-serif text-lg text-ink">
                  Not sure which one is right for you?
                </p>
                <p className="mt-1 text-warm-700">
                  The finder takes about 15 minutes. It ranks the paths for
                  your situation.
                </p>
              </div>
              <Link
                href="/start"
                className="mt-4 inline-flex h-11 items-center rounded-full border border-ink px-5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50 sm:mt-0"
              >
                Take the finder →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  Long-form, regularly updated.
                </h2>
                <p className="mt-4 text-lg text-warm-700">
                  Plain-language guides to the questions everyone asks first —
                  and the ones nobody warns you about.
                </p>
              </div>
              <Link
                href="/guides"
                className="hidden whitespace-nowrap text-sm font-medium text-teal-600 hover:text-teal-700 sm:inline"
              >
                All guides →
              </Link>
            </div>

            <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {featuredGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group block border-t border-ink/80 pt-6 transition"
                >
                  <h3 className="font-serif text-2xl leading-tight text-ink transition group-hover:text-teal-700 sm:text-3xl">
                    {guide.title}
                  </h3>
                  <p className="mt-4 text-warm-700">{guide.blurb}</p>
                  <span className="mt-5 inline-block text-sm font-medium text-teal-600 group-hover:text-teal-700">
                    Read guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-warm-300/40 bg-cream-100 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Adoption by state.
              </h2>
              <p className="mt-4 text-lg text-warm-700">
                Laws, costs, and resources vary widely. Find what applies where
                you live.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-stone-400/40 sm:grid-cols-4">
              {states.map((state) => (
                <Link
                  key={state.href}
                  href={state.href}
                  className="bg-cream-50 px-5 py-5 text-base text-ink transition hover:bg-white hover:text-teal-700"
                >
                  {state.name} →
                </Link>
              ))}
            </div>

            <p className="mt-6 text-sm text-warm-500">
              More states added regularly.{" "}
              <Link
                href="/states"
                className="underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                See all
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-10 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-12">
              <div className="flex aspect-square w-40 items-center justify-center overflow-hidden rounded-full bg-cream-200 sm:w-44">
                <span className="font-serif text-6xl text-stone-400">J</span>
              </div>
              <div>
                <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  Built by someone going through it.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-warm-700">
                  I&rsquo;m Jess. I started this because I spent six months
                  trying to figure out the adoption process and realized the
                  information was all out there, just scattered across thirty
                  different sites. This is the site I wish I&rsquo;d had.
                </p>
                <p className="mt-4 font-serif text-xl italic text-warm-700">
                  — Jess
                </p>
                <Link
                  href="/about"
                  className="mt-5 inline-block text-sm font-medium text-teal-600 hover:text-teal-700"
                >
                  Read more about why this exists →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Reference library.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-warm-700">
              For when you don&rsquo;t need to read a whole guide — just look
              something up.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {referenceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block border-t-2 border-ink/80 pt-5"
                >
                  <h3 className="font-serif text-xl text-ink transition group-hover:text-teal-700">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-warm-700">{item.blurb}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-warm-300/40 px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Get one email when something is worth your time.
            </h2>
            <p className="mt-4 text-lg text-warm-700">
              New guides, policy changes that affect adoption, and the
              occasional founder note. No spam, ever.
            </p>
            <form
              action="/api/subscribe"
              method="POST"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-12 w-full rounded-full border border-stone-400/60 bg-cream-50 px-5 text-ink placeholder:text-warm-500 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 sm:w-80"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-teal-600 px-6 text-sm font-medium text-cream-50 transition hover:bg-teal-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
