import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Adoption Roadmap handles your data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <nav className="text-sm text-warm-500">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="px-2">/</span>
        <span className="text-ink">Privacy</span>
      </nav>

      <h1 className="mt-10 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        Privacy
      </h1>
      <p className="mt-4 text-sm text-warm-500">Last updated May 2026</p>

      <div className="mt-10 space-y-8 text-warm-700">
        <section>
          <h2 className="font-serif text-xl text-ink">What we collect</h2>
          <p className="mt-3 leading-relaxed">
            The only personal information we collect is your email address, and
            only when you voluntarily subscribe to our newsletter or use one of
            the site&rsquo;s tools (the Pathway Finder or Grant Finder). We do
            not collect your name unless you provide it.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">How we use it</h2>
          <p className="mt-3 leading-relaxed">
            Email addresses are used only to send the newsletter you signed up
            for. We do not sell, share, or rent your email address to anyone.
            We do not send marketing emails from third parties. We use Loops to
            manage email delivery.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">The profile book builder</h2>
          <p className="mt-3 leading-relaxed">
            The profile book builder runs entirely in your browser. Your photos
            and text are never uploaded to our servers. Nothing you enter in
            the profile book builder is stored, transmitted, or accessible to
            anyone other than you.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Analytics and cookies</h2>
          <p className="mt-3 leading-relaxed">
            We do not currently use tracking cookies or third-party analytics.
            If this changes, this policy will be updated.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Unsubscribing</h2>
          <p className="mt-3 leading-relaxed">
            Every newsletter email includes an unsubscribe link. You can also
            email{" "}
            <a href="mailto:[contact via newsletter reply]" className="font-medium text-teal-600 hover:text-teal-700">
              [contact via newsletter reply]
            </a>{" "}
            to be removed at any time.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl text-ink">Questions</h2>
          <p className="mt-3 leading-relaxed">
            Questions about how your data is handled:{" "}
            <a href="mailto:[contact via newsletter reply]" className="font-medium text-teal-600 hover:text-teal-700">
              [contact via newsletter reply]
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
