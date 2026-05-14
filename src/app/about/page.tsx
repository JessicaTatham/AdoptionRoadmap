import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why this site exists, and who built it.",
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
          you think you can figure it out yourself — and then you&rsquo;re five
          pages deep into uscis.gov and your brain is melting.
        </p>
        <p>
          I looked at foster-to-adopt. I looked at private agencies, most of
          them heavily religious and expensive. I looked at international
          programs, where being a single woman rules you out of a lot of them
          outright.
        </p>
        <p>
          I&rsquo;m a dual citizen — South African and American — which opened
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
          I&rsquo;m writing it in real time — the guides are what I research,
          the journal is what I live. I hope it helps.
        </p>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-warm-200">
          <span className="select-none font-serif text-3xl italic leading-none text-terracotta-500" style={{ transform: "translateY(2px)" }}>
            J
          </span>
        </div>
        <div>
          <p className="font-serif text-lg italic text-warm-700">Jess</p>
          <p className="text-sm text-warm-500">Founder, Adoption Roadmap</p>
        </div>
      </div>

      <div className="mt-12 border-t border-warm-300/40 pt-8">
        <Link
          href="/journal"
          className="text-sm font-medium text-teal-600 hover:text-teal-700"
        >
          Read the journal — what adoption feels like from the inside →
        </Link>
      </div>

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
