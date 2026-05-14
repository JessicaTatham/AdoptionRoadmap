import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for Adoption Roadmap.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <nav className="text-sm text-warm-500">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="px-2">/</span>
        <span className="text-ink">Terms</span>
      </nav>

      <h1 className="mt-10 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        Terms of use
      </h1>
      <p className="mt-4 text-sm text-warm-500">Last updated May 2026</p>

      <div className="mt-10 space-y-8 text-warm-700">
        <section>
          <h2 className="font-serif text-xl text-ink">This is not legal advice</h2>
          <p className="mt-3 leading-relaxed">
            Nothing on this site is legal, financial, or professional adoption
            advice. The guides and tools are for informational purposes only.
            Adoption law varies by state and country and changes frequently.
            Always verify information with a licensed adoption professional,
            attorney, or agency before making decisions.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Accuracy</h2>
          <p className="mt-3 leading-relaxed">
            We work to keep the information on this site accurate and current,
            but we cannot guarantee it is complete or up to date. Laws,
            regulations, agency fees, and country programs change. Verify
            anything important directly with the relevant agency, court, or
            government body before relying on it.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Third-party links</h2>
          <p className="mt-3 leading-relaxed">
            This site links to external agencies, organizations, and resources.
            We do not endorse any specific agency or service, and we are not
            responsible for the content or practices of external sites.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">The tools</h2>
          <p className="mt-3 leading-relaxed">
            The Pathway Finder, Grant Finder, and Profile Book Builder are tools
            to help you think through decisions — not substitutes for
            professional guidance. The Grant Finder generates application drafts
            using AI; review and edit them before submitting to any organization.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Content use</h2>
          <p className="mt-3 leading-relaxed">
            The guides and content on this site are written for personal use.
            You may share links freely. Please don&rsquo;t reproduce the
            content wholesale elsewhere without permission.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Contact</h2>
          <p className="mt-3 leading-relaxed">
            Questions about these terms:{" "}
            <a href="mailto:jectatham@gmail.com" className="font-medium text-teal-600 hover:text-teal-700">
              jectatham@gmail.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
