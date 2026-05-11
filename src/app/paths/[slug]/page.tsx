import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPathSlugs, getPathBySlug } from "@/data/paths";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPathSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = getPathBySlug(slug);
  if (!path) return {};
  return {
    title: path.name,
    description: path.tagline,
  };
}

export default async function PathPage({ params }: PageProps) {
  const { slug } = await params;
  const path = getPathBySlug(slug);
  if (!path) notFound();

  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <span>Paths</span>
            <span className="px-2">/</span>
            <span className="text-ink">{path.name}</span>
          </nav>

          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">
            Path
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {path.name}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-warm-700">
            {path.tagline}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-stone-400/40">
            <div className="bg-cream-50 px-5 py-4">
              <dt className="text-xs uppercase tracking-[0.14em] text-warm-500">
                Cost
              </dt>
              <dd className="mt-1 font-serif text-2xl text-ink">
                {path.quickCost}
              </dd>
            </div>
            <div className="bg-cream-50 px-5 py-4">
              <dt className="text-xs uppercase tracking-[0.14em] text-warm-500">
                Timeline
              </dt>
              <dd className="mt-1 font-serif text-2xl text-ink">
                {path.quickTimeline}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <p className="text-lg leading-relaxed text-warm-700">{path.intro}</p>

        <section className="mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            How it works
          </h2>
          <ol className="mt-6 space-y-5 text-warm-700">
            {path.howItWorks.map((step, i) => (
              <li key={i} className="flex gap-5">
                <span className="font-serif text-2xl text-stone-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            Who this is for
          </h2>
          <p className="mt-5 leading-relaxed text-warm-700">{path.whoItsFor}</p>
          <h3 className="mt-8 font-serif text-xl text-ink">
            Who it&rsquo;s probably not for
          </h3>
          <p className="mt-3 leading-relaxed text-warm-700">
            {path.whoItsNotFor}
          </p>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            The real costs
          </h2>
          <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
            <dl>
              {path.costs.map((line, i) => (
                <div
                  key={line.label}
                  className={`grid gap-1 px-5 py-4 sm:grid-cols-[2fr_1fr] sm:items-baseline sm:gap-6 ${
                    i !== path.costs.length - 1
                      ? "border-b border-stone-400/40"
                      : ""
                  }`}
                >
                  <div>
                    <dt className="text-ink">{line.label}</dt>
                    {line.note ? (
                      <p className="mt-1 text-sm text-warm-500">{line.note}</p>
                    ) : null}
                  </div>
                  <dd className="font-medium text-ink sm:text-right">
                    {line.amount}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-5 text-warm-700">{path.costNote}</p>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            The real timeline
          </h2>
          <ol className="mt-6 space-y-6">
            {path.timeline.map((stage) => (
              <li key={stage.label} className="border-l-2 border-stone-400 pl-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-lg text-ink">{stage.label}</p>
                  <p className="text-sm text-warm-500">{stage.duration}</p>
                </div>
                {stage.detail ? (
                  <p className="mt-2 text-warm-700">{stage.detail}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            The real tradeoffs
          </h2>
          <p className="mt-5 leading-relaxed text-warm-700">
            {path.realTradeoffs}
          </p>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-ink">
            Where to start
          </h2>
          <ol className="mt-6 space-y-4 text-warm-700">
            {path.nextSteps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-serif text-warm-500">{i + 1}.</span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Not sure if this is the right path for you?
          </h2>
          <p className="mt-3 text-warm-700">
            The Pathway Finder takes about 15 minutes. It looks at your
            situation and ranks the paths for you.
          </p>
          <Link
            href="/start"
            className="mt-6 inline-flex h-12 items-center rounded-full bg-terracotta-500 px-6 text-base font-medium text-cream-50 transition hover:bg-terracotta-600"
          >
            Take the finder
          </Link>
        </div>
      </section>
    </article>
  );
}
