import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "I took the first step. They spent 90 minutes trying to talk me out of it.",
  description: "What orientation actually felt like.",
};

export default function OrientationPage() {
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
          May 13, 2026 &mdash; Entry 2
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
          I took the first step. They spent 90 minutes trying to talk me out of
          it.
        </h1>

        <div className="mt-10 space-y-6 text-lg leading-relaxed text-warm-700">
          <p>
            I went to my adoption orientation last week. Ninety minutes, a
            social worker walking me and my mom through what the process looks
            like start to finish: the paperwork, the waiting periods, what
            happens after a match, what happens in court. I came home with a
            folder full of documents and a feeling I didn&rsquo;t expect: like I
            was the bad guy.
          </p>
          <p>
            About 40 of those 90 minutes were spent on trauma. How every time a
            child moves placement in their first year it causes trauma. How
            adoption itself is a trauma. How the child&rsquo;s background
            isn&rsquo;t my story to share with anyone, ever. I understand why
            they cover it. The social workers are doing their job, and their job
            includes making sure people know what they&rsquo;re signing up for.
            But somewhere in that room I stopped feeling like someone trying to
            do something good and started feeling like someone being warned that
            wanting a child was the problem to begin with.
          </p>
          <p>
            I sat there thinking: I just want to give a baby a home. And I felt
            greedy for it.
          </p>
          <p>
            I&rsquo;m not looking for anyone to tell me I&rsquo;m doing
            something wonderful. I just didn&rsquo;t want to leave feeling like
            I was doing something wrong.
          </p>
          <p>
            I&rsquo;ve been in that room before. Foster care training was the
            same. Week after week of &ldquo;this will be the hardest thing
            you&rsquo;ve ever done.&rdquo; And they weren&rsquo;t wrong.
            Fostering was hard. But I spent the whole time watching good people
            doubt themselves into leaving, thinking: those are exactly who you
            want in those seats. The ones who sail through without blinking are
            who you&rsquo;d want to look at more closely. I don&rsquo;t know
            how you fix that. I just wish someone had also said: there are
            children who need homes, and we&rsquo;re glad you&rsquo;re here.
          </p>
          <p>
            Tell someone you&rsquo;re making a big life decision and watch what
            happens. Have you really thought about this? What will you do if
            something is seriously wrong with the child? And then the look on
            someone&rsquo;s face when you say you&rsquo;re open to a baby of
            any race, like that&rsquo;s the part that needs explaining.
          </p>
          <p>
            I don&rsquo;t think people mean harm. It just adds up on top of the
            90 minutes you spent being told you might be doing damage.
          </p>
          <p>I&rsquo;m doing it anyway. This is entry one.</p>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-warm-300/40 pt-8">
          <Link
            href="/journal/before-we-get-into-it"
            className="font-serif italic text-warm-500 transition hover:text-ink"
          >
            ← Entry 1
          </Link>
        </div>
      </article>
    </div>
  );
}
