import type { Metadata } from "next";
import Link from "next/link";
import { journalEntries } from "@/data/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "A personal journal of going through adoption in real time.",
};

export default function JournalIndexPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <nav className="text-sm text-warm-500">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink">Journal</span>
      </nav>

      <div className="mt-12 border-b border-ink pb-10">
        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Journal
        </h1>
        <p className="mt-5 text-lg text-warm-700">
          I wrote a whole site about how adoption works. Currently finding out
          how much of it I got right.
        </p>
      </div>

      <ul className="mt-10 space-y-10">
        {journalEntries.map((entry, i) => (
          <li key={entry.slug}>
            <Link href={`/journal/${entry.slug}`} className="group block">
              <p className="font-serif italic text-warm-500">
                {entry.date} &mdash; Entry {i + 1}
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug text-ink transition group-hover:text-teal-700">
                {entry.title}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
