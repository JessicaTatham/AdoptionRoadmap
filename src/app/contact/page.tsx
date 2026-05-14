import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Adoption Roadmap.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <nav className="text-sm text-warm-500">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="px-2">/</span>
        <span className="text-ink">Contact</span>
      </nav>

      <h1 className="mt-10 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        Get in touch.
      </h1>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-warm-700">
        <p>
          Questions about the site, suggestions for guides, corrections to
          something we got wrong, or just want to share where you are in the
          process — reach out.
        </p>
        <p>
          Email is the best way:{" "}
          <a
            href="mailto:jectatham@gmail.com"
            className="font-medium text-teal-600 underline decoration-teal-300 underline-offset-4 hover:text-teal-700"
          >
            jectatham@gmail.com
          </a>
        </p>
        <p className="text-base text-warm-500">
          This site is built by one person, so responses may take a few days.
          For urgent adoption questions, reach out to a licensed adoption
          professional or attorney in your state — nothing here is legal advice.
        </p>
      </div>
    </div>
  );
}
