import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Adoption Roadmap exists, who built it, and what makes it different from an agency website.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <nav className="text-sm text-warm-500">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="px-2">/</span>
        <span className="text-ink">About</span>
      </nav>

      <h1 className="mt-10 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        Why this exists.
      </h1>

      <div className="mt-10 space-y-6 text-lg leading-relaxed text-warm-700">
        <p>
          I&rsquo;m Jess. I started researching adoption in the United States
          and hit every wall there is. Agency websites charging $50,000 to match
          you with a child. Government sites so dense with legal language that
          you think you can figure it out yourself. Then you&rsquo;re five pages
          deep into uscis.gov and your brain is melting.
        </p>
        <p>
          I looked at foster-to-adopt. I looked at private agencies, most of
          them heavily religious and expensive. I looked at international
          programs, where being a single woman rules you out of a lot of them
          outright.
        </p>
        <p>
          I&rsquo;m a dual citizen, South African and American, which opened
          a door that most people don&rsquo;t have. I&rsquo;m doing this in
          South Africa. I don&rsquo;t know yet if it&rsquo;s the right path,
          or exactly how it&rsquo;s going to go. But I&rsquo;m doing it, and
          I&rsquo;m building this site while I do.
        </p>
        <p>
          The information was all out there, just scattered across a hundred
          different sites. This is the site I wish I&rsquo;d had. One place
          that tells you what adoption costs, how long it takes, what the
          process looks like, and what people who have been through it say they
          wish they&rsquo;d known.
        </p>
        <p>
          I&rsquo;m writing it in real time. The guides are what I research.
          The tools are what I needed and couldn&rsquo;t find. I hope it helps.
        </p>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <Image src="/logo-icon.png" alt="Adoption Roadmap" width={48} height={48} className="h-12 w-auto" />
        <div>
          <p className="font-serif text-lg italic text-warm-700">Jess</p>
          <p className="text-sm text-warm-500">Founder, Adoption Roadmap</p>
        </div>
      </div>

      {/* What makes this different */}
      <div className="mt-16 border-t border-warm-300/40 pt-10">
        <h2 className="font-serif text-2xl tracking-tight text-ink">
          What makes this different
        </h2>
        <div className="mt-6 space-y-5 text-warm-700">
          <div className="flex gap-4">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
            <p><strong className="text-ink">No agency affiliation.</strong> This site has no financial interest in which path you choose. There are no referral fees, no paid placements, no agency partnerships.</p>
          </div>
          <div className="flex gap-4">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
            <p><strong className="text-ink">Built by someone going through it.</strong> Not by a marketing team. The guides are researched from primary sources — AFCARS federal data, IRS publications, State Department reports, agency fee schedules — and written for people who are serious about understanding the process.</p>
          </div>
          <div className="flex gap-4">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
            <p><strong className="text-ink">Adoptee perspectives are centered.</strong> The reading list, the open adoption guide, the transracial adoption guide — all of them draw on adult adoptee research and testimony, not just adoptive parent experience.</p>
          </div>
          <div className="flex gap-4">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
            <p><strong className="text-ink">Free tools that don&rsquo;t exist elsewhere.</strong> A cost calculator that accounts for your actual tax liability. A grant finder that generates personal statement drafts. A profile book builder that runs entirely in your browser.</p>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-12 border-t border-warm-300/40 pt-8">
        <h2 className="font-serif text-xl tracking-tight text-ink">Start here</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { href: "/start", label: "Find your path", sub: "10-minute finder that ranks the three paths for your situation" },
            { href: "/cost-calculator", label: "Estimate your costs", sub: "Line-item breakdown with your actual net cost after the tax credit" },
            { href: "/guides", label: "Read the guides", sub: "14 deeply researched guides on every major adoption question" },
            { href: "/grant-finder", label: "Find grants", sub: "Identifies every grant you qualify for and drafts your applications" },
          ].map(({ href, label, sub }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-xl border border-stone-400/40 p-4 transition hover:border-ink hover:shadow-sm"
            >
              <p className="font-medium text-ink group-hover:text-teal-700">{label} →</p>
              <p className="mt-1 text-sm text-warm-600">{sub}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-16 border-t border-warm-300/40 pt-10">
        <h2 className="font-serif text-2xl tracking-tight text-ink">
          Get one email when something is worth your time.
        </h2>
        <p className="mt-3 text-warm-700">
          New guides, policy changes, and the occasional founder note. No spam.
        </p>
        <NewsletterForm formId="about-newsletter-email" />
      </div>
    </div>
  );
}
