import type { Metadata } from "next";
import Link from "next/link";
import { getGuideBySlug } from "@/data/guides";

const SLUG = "how-much-does-adoption-cost";

export async function generateMetadata(): Promise<Metadata> {
  const guide = getGuideBySlug(SLUG);
  return {
    title: guide?.title,
    description: guide?.blurb,
  };
}

export default function HowMuchGuide() {
  const guide = getGuideBySlug(SLUG);
  if (!guide) return null;

  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">
              Guides
            </Link>
          </nav>

          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">
            Guide
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            {guide.title}
          </h1>
          <p className="mt-6 text-sm text-warm-500">
            {guide.readTime} · Last updated {guide.lastUpdated}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="prose-adoption space-y-6 text-lg leading-relaxed text-warm-700">
          <p>
            Most articles about adoption costs are written by agencies. They
            quote a range, leave out the parts that make the range true, and
            close with something about every adoption being unique. This one is
            different. The numbers below are drawn from federal data,
            agency-published fee schedules, and the most recent intercountry
            adoption reports. They reflect the U.S. in 2026.
          </p>
        </div>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          The short answer
        </h2>
        <p className="mt-5 text-warm-700">
          There are three paths to adoption in the United States, and their
          costs are nothing like each other.
        </p>

        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-sm text-warm-500">
              <tr>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">
                  Path
                </th>
                <th className="px-5 py-3 font-medium uppercase tracking-[0.12em]">
                  Typical out-of-pocket
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-stone-400/40">
                <td className="px-5 py-4 text-ink">Foster-to-adopt</td>
                <td className="px-5 py-4 text-ink">$0 – $5,000</td>
              </tr>
              <tr className="border-t border-stone-400/40">
                <td className="px-5 py-4 text-ink">Domestic infant</td>
                <td className="px-5 py-4 text-ink">$30,000 – $60,000</td>
              </tr>
              <tr className="border-t border-stone-400/40">
                <td className="px-5 py-4 text-ink">International</td>
                <td className="px-5 py-4 text-ink">$30,000 – $80,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-warm-700">
          Most families don&rsquo;t realize the difference is roughly fifty
          times, not five times. If money is a constraint, the path you pick is
          the single biggest financial decision in this process.
        </p>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Why the ranges are so wide
        </h2>
        <ul className="mt-6 space-y-4 text-warm-700">
          <li>
            <strong className="text-ink">Who covers the legal cost.</strong>{" "}
            In foster-to-adopt the state pays the attorneys and the courts
            because the children are already in state custody. In private and
            international, you pay everyone. That alone explains most of the
            gap.
          </li>
          <li>
            <strong className="text-ink">Agency model.</strong> Some agencies
            are nonprofits with sliding-scale fees. Others are for-profit and
            charge uniform pricing. Within domestic infant, agencies can
            charge anywhere from $15,000 to $50,000 for the same matching
            service.
          </li>
          <li>
            <strong className="text-ink">Birth mother support.</strong> In
            domestic infant adoption, you typically cover the expectant
            mother&rsquo;s medical care, counseling, and a portion of her
            living expenses. State law limits what&rsquo;s allowed, but the
            amount varies considerably by state and situation.
          </li>
          <li>
            <strong className="text-ink">Travel.</strong> International
            adoption usually requires one to three trips abroad. Some
            countries require both parents to travel and stay in-country for
            two to six weeks. That&rsquo;s the line item that surprises
            people.
          </li>
          <li>
            <strong className="text-ink">Match attempts that fall through.</strong>{" "}
            In domestic infant adoption, expectant mothers can change their
            minds at any point before legal consent. Many do. Each failed
            match costs money already spent.
          </li>
        </ul>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Foster-to-adopt: the actual cost
        </h2>
        <p className="mt-5 text-warm-700">
          Most families adopting through the state foster system pay between
          zero and a few thousand dollars out of pocket. Here&rsquo;s where the
          money goes:
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Home study", "$0 – $2,000"],
                ["Foster certification training", "$0"],
                ["Legal fees for finalization", "$0 – $1,500"],
                ["Background checks and fingerprinting", "$100 – $500"],
                ["Required home updates", "$100 – $1,000"],
                ["Travel to visits and court", "Varies"],
              ].map(([label, amount], i, arr) => (
                <tr
                  key={label}
                  className={i !== arr.length - 1 ? "border-b border-stone-400/40" : ""}
                >
                  <td className="px-5 py-3 text-ink">{label}</td>
                  <td className="px-5 py-3 text-ink">{amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-warm-700">
          Most families pay nothing for the home study when working directly
          with the state. Private foster-adopt agencies that subcontract with
          the state often charge $1,500 to $2,000 but provide more support.
        </p>
        <p className="mt-4 text-warm-700">
          After placement, federal adoption assistance pays a monthly subsidy
          for almost every child adopted from foster care under the Special
          Needs classification. That classification is much broader than it
          sounds and includes age, race, sibling group status, and any medical
          or behavioral history. The subsidy continues until the child turns
          18 in most states, plus Medicaid coverage. For many families, the
          lifetime financial picture is net positive.
        </p>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Domestic infant: the actual cost
        </h2>
        <p className="mt-5 text-warm-700">
          A typical agency adoption looks like this:
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Home study", "$1,500 – $3,500"],
                ["Agency fees", "$15,000 – $40,000"],
                ["Attorney fees", "$2,500 – $8,000"],
                ["Birth mother expenses", "$3,000 – $15,000"],
                ["Travel and lodging", "$1,000 – $5,000"],
                ["Post-placement supervision", "$500 – $2,000"],
                ["Court finalization", "$500 – $2,500"],
              ].map(([label, amount], i, arr) => (
                <tr
                  key={label}
                  className={i !== arr.length - 1 ? "border-b border-stone-400/40" : ""}
                >
                  <td className="px-5 py-3 text-ink">{label}</td>
                  <td className="px-5 py-3 text-ink">{amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-warm-700">
          Totals usually land between $25,000 on the low end and $75,000 on
          the high end. Most families spend $40,000 to $55,000.
        </p>
        <p className="mt-4 text-warm-700">
          Three things are easy to underestimate. First, you may pay for more
          than one match because matches fall through, and each failed match
          can cost thousands in birth mother expenses already paid out.
          Second, the agency&rsquo;s flat fee usually doesn&rsquo;t include
          the attorney work to finalize, so add that. Third, the Interstate
          Compact for the Placement of Children (ICPC) requires you to stay
          in the birth state until paperwork clears, which can mean one to
          four weeks in a hotel.
        </p>
        <p className="mt-4 text-warm-700">
          Some families work with attorneys instead of agencies.
          Attorney-led adoptions can come in cheaper, $15,000 to $40,000
          total, but you do more of the matching work yourself.
        </p>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          International: the actual cost
        </h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <tbody>
              {[
                ["Home study", "$2,500 – $5,000"],
                ["U.S. agency fees", "$10,000 – $25,000"],
                ["Foreign country fees", "$5,000 – $20,000"],
                ["USCIS filing fees", "$1,500 – $2,500"],
                ["Travel (multiple trips)", "$8,000 – $20,000"],
                ["Medical evaluations and translation", "$1,000 – $3,000"],
                ["Post-adoption reporting", "$1,000 – $3,000"],
              ].map(([label, amount], i, arr) => (
                <tr
                  key={label}
                  className={i !== arr.length - 1 ? "border-b border-stone-400/40" : ""}
                >
                  <td className="px-5 py-3 text-ink">{label}</td>
                  <td className="px-5 py-3 text-ink">{amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-warm-700">
          International totals run $30,000 to $80,000. The travel line is
          where most underestimates live. Colombia requires two trips totaling
          four to eight weeks. India requires multiple in-country stays.
          Currency fluctuations during a multi-year process can add several
          thousand dollars on their own.
        </p>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Hidden costs nobody mentions
        </h2>
        <p className="mt-5 text-warm-700">
          These don&rsquo;t appear on any agency fee sheet:
        </p>
        <ul className="mt-5 space-y-4 text-warm-700">
          <li>
            <strong className="text-ink">Time off work.</strong> Most
            workplaces don&rsquo;t have paid leave for matching, travel, or
            placement transition. Plan for at least two weeks of unpaid leave.
            For international, plan for more.
          </li>
          <li>
            <strong className="text-ink">Post-adoption therapy.</strong>{" "}
            Most adopted children benefit from adoption-competent therapy at
            some point. Sessions run $150 to $250 an hour and are not always
            covered by insurance.
          </li>
          <li>
            <strong className="text-ink">Profile materials.</strong> For
            domestic infant adoption, you&rsquo;ll likely pay $500 to $2,000
            to produce the profile book and supporting materials.
          </li>
          <li>
            <strong className="text-ink">Adoption-competent parenting training.</strong>{" "}
            Programs like TBRI (Trust-Based Relational Intervention) run $0 to
            $500. Skipping it is a real mistake.
          </li>
          <li>
            <strong className="text-ink">Re-adoption fees.</strong>{" "}
            Internationally adopted children often need to be re-adopted in
            your home state to firm up legal standing, which runs $500 to
            $2,000.
          </li>
        </ul>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          How to actually lower the cost
        </h2>
        <p className="mt-5 text-warm-700">In order of impact:</p>
        <ol className="mt-5 space-y-4 text-warm-700">
          <li>
            <strong className="text-ink">
              1. The federal adoption tax credit.
            </strong>{" "}
            For 2024 the credit was $16,810 per child, indexed annually for
            inflation. It&rsquo;s a credit, not a deduction, which means it
            reduces your tax bill dollar for dollar.
          </li>
          <li>
            <strong className="text-ink">
              2. Employer adoption benefits.
            </strong>{" "}
            About half of Fortune 500 companies offer between $5,000 and
            $25,000 in adoption benefits. Many smaller employers do too. Ask
            HR directly. Some employers won&rsquo;t offer until asked.
          </li>
          <li>
            <strong className="text-ink">3. Adoption grants.</strong> Show
            Hope, Gift of Adoption, Lifesong for Orphans, and the National
            Adoption Foundation award $1,000 to $15,000 per family per cycle.
            Apply to several.
          </li>
          <li>
            <strong className="text-ink">4. Community fundraising.</strong>{" "}
            Direct fundraising, t-shirt campaigns, and crowdfunding raise an
            average of $3,000 to $10,000 per family per year.
            Tax-deductible if routed through a registered nonprofit.
          </li>
          <li>
            <strong className="text-ink">5. Adoption loans.</strong> Available
            but expensive. Typical APR is 6 to 18 percent. Treat as the last
            source, after exhausting the four above.
          </li>
        </ol>
        <p className="mt-5 text-warm-700">
          The tax credit and employer benefits together often cover $25,000 to
          $40,000 of a private adoption. That&rsquo;s the gap between
          &ldquo;impossible&rdquo; and &ldquo;stretched but workable.&rdquo;
        </p>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          What to skip
        </h2>
        <ul className="mt-5 space-y-4 text-warm-700">
          <li>
            <strong className="text-ink">
              Photolistings that charge families.
            </strong>{" "}
            Real photolistings (AdoptUSKids, state listings) are free for
            prospective families. Any service charging you to &ldquo;match&rdquo;
            with a waiting child is reselling free information.
          </li>
          <li>
            <strong className="text-ink">Unlicensed facilitators.</strong> In
            some states, unlicensed facilitators advertise matching services.
            Stick with licensed agencies and attorneys.
          </li>
          <li>
            <strong className="text-ink">Loans before grants.</strong>{" "}
            Don&rsquo;t take on a $40,000 loan without first applying to
            every grant you qualify for.
          </li>
          <li>
            <strong className="text-ink">
              Pre-paying the full fee at one agency.
            </strong>{" "}
            Reputable agencies let you pay in stages tied to milestones. If
            you&rsquo;re asked to pay everything up front, you&rsquo;re not
            protected if things change.
          </li>
        </ul>

        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Where to go next
        </h2>
        <p className="mt-5 text-warm-700">
          Take the{" "}
          <Link
            href="/start"
            className="underline decoration-stone-400 underline-offset-4 hover:text-teal-700 hover:decoration-teal-700"
          >
            15-minute Pathway Finder
          </Link>{" "}
          to see what your situation looks like across all three paths. If you
          already know the path you&rsquo;re considering, the dedicated{" "}
          <Link
            href="/paths/foster-to-adopt"
            className="underline decoration-stone-400 underline-offset-4 hover:text-teal-700 hover:decoration-teal-700"
          >
            path pages
          </Link>{" "}
          go deeper on eligibility, timelines, and what to expect.
        </p>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No
            spam.
          </p>
          <form
            action="/api/subscribe"
            method="POST"
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <label htmlFor="email-guide" className="sr-only">
              Email address
            </label>
            <input
              id="email-guide"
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
    </article>
  );
}
