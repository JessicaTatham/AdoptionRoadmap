import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const featuredGuides = [
  {
    href: "/guides/how-much-does-adoption-cost",
    title: "How much does adoption cost in 2026?",
    blurb: "A complete breakdown by path — what's real, what's misleading.",
  },
  {
    href: "/guides/foster-vs-private-adoption",
    title: "Foster-to-adopt vs. private adoption",
    blurb: "How they actually compare on cost, timeline, and what to expect.",
  },
  {
    href: "/guides/adoption-tax-credit",
    title: "The adoption tax credit, explained",
    blurb: "How much you can actually get back, and what counts as a qualifying expense.",
  },
  {
    href: "/guides/adoption-timelines",
    title: "How long does adoption take?",
    blurb: "Realistic timelines for every path — not the marketing version.",
  },
];

const promises = [
  {
    title: "Your top adoption paths, ranked by fit",
    body: "We compare every path against your situation — eligibility, finances, openness — and tell you which are realistic.",
  },
  {
    title: "Real costs and timelines for each",
    body: "Numbers based on actual families and state-level data, not agency brochures.",
  },
  {
    title: "Specific next steps for your situation",
    body: "Three concrete things to do this week. Not a 30-item checklist that paralyzes you.",
  },
  {
    title: "Curated resources for your state",
    body: "The agencies, support groups, and legal resources that matter where you live.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <section className="px-6 pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Find your path to adoption.
            </h1>
            <p className="mt-6 text-xl text-warm-700 sm:text-2xl">
              Personalized to your situation. Free to start.
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-warm-700">
              Adoption is one of the most overwhelming research projects of
              your life. We made it shorter.
            </p>

            <div className="mt-10">
              <Link
                href="/start"
                className="inline-flex h-14 items-center rounded-full bg-teal-600 px-8 text-base font-medium text-cream-50 transition hover:bg-teal-700"
              >
                Start the Pathway Finder
              </Link>
            </div>

            <p className="mt-5 text-sm text-warm-500">
              Free. Takes about 15 minutes. We don&rsquo;t sell your
              information.
            </p>

            <p className="mt-6 text-sm text-warm-700">
              Not ready?{" "}
              <Link
                href="/guides"
                className="underline decoration-stone-400 underline-offset-4 hover:text-teal-600 hover:decoration-teal-600"
              >
                Browse the guides first
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="border-y border-warm-300/40 bg-cream-100 px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              What you&rsquo;ll get
            </h2>
            <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {promises.map((item) => (
                <div key={item.title}>
                  <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-warm-700">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs uppercase tracking-[0.18em] text-terracotta-600">
              About
            </p>
            <div className="mt-4 grid gap-10 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-12">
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
          <div className="mx-auto max-w-5xl">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Featured guides
              </h2>
              <Link
                href="/guides"
                className="hidden text-sm font-medium text-teal-600 hover:text-teal-700 sm:inline"
              >
                All guides →
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex h-full flex-col rounded-lg border border-warm-300/50 bg-cream-50 p-6 transition hover:border-teal-600/40 hover:shadow-sm"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-terracotta-600">
                    Guide
                  </p>
                  <h3 className="mt-3 font-serif text-lg leading-snug text-ink">
                    {guide.title}
                  </h3>
                  <p className="mt-3 text-sm text-warm-700">{guide.blurb}</p>
                  <span className="mt-auto pt-5 text-sm font-medium text-teal-600 group-hover:text-teal-700">
                    Read guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-teal-600 px-6 py-20 text-cream-50">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">
              Not ready to start?
            </h2>
            <p className="mt-4 text-lg text-cream-100">
              Get our free guide to the four adoption paths. One email, no spam.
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
                className="h-12 w-full rounded-full bg-cream-50 px-5 text-ink placeholder:text-warm-500 focus:outline-none focus:ring-2 focus:ring-cream-200 sm:w-80"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-terracotta-500 px-6 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
              >
                Send it
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
