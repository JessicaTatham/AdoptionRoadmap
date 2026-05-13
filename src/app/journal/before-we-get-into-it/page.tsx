import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Before we get into it",
  description: "Why I'm writing this down.",
};

export default function BeforeWeGetIntoItPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <nav className="text-sm text-warm-500">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/journal" className="hover:text-ink">
          Journal
        </Link>
      </nav>

      <article className="mt-12">
        <p className="font-serif italic text-warm-500">
          May 13, 2026 &mdash; Entry 1
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
          Before we get into it
        </h1>

        <div className="mt-10 space-y-6 text-lg leading-relaxed text-warm-700">
          <p>
            I built this site because when I started researching adoption I
            couldn&rsquo;t find anything that gave me the whole picture in one
            place. It was scattered across a hundred different sites. Agency
            websites charging $50k to match you with a child. So you think:
            fine, I&rsquo;ll just go to the government websites and figure it
            out myself. Then you&rsquo;re five pages deep into uscis.gov and
            your brain is melting.
          </p>
          <p>
            I started looking into it in the US. I&rsquo;d been a foster parent
            and was exploring foster-to-adopt. Then I looked at private agencies
            and most of them were heavily religious and expensive. Then
            international programs, where being a single woman rules you out of
            a lot of them outright.
          </p>
          <p>
            I&rsquo;m a dual citizen, South African and American, so adopting in
            South Africa was an option I had that most people don&rsquo;t. I
            don&rsquo;t know yet if it&rsquo;s the right one. I don&rsquo;t
            know how this whole thing is going to go. But I&rsquo;m doing it,
            and I figured I&rsquo;d do it publicly.
          </p>
          <p>
            I&rsquo;m writing it down as I go. Maybe it&rsquo;s useful to
            someone else. Maybe it&rsquo;s just useful to have it somewhere.
          </p>
          <p>The site is the guide. The journal is the author panicking.</p>
          <p>First entry: I just got back from orientation.</p>
        </div>

        <div className="mt-16 flex items-center justify-end border-t border-warm-300/40 pt-8">
          <Link
            href="/journal/orientation"
            className="group font-serif italic text-warm-500 transition hover:text-ink"
          >
            Entry 2 →
          </Link>
        </div>
      </article>
    </div>
  );
}
