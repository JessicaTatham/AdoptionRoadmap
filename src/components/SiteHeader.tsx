import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-warm-300/40 bg-cream-50/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition hover:opacity-80"
        >
          <Image
            src="/logo-icon.png"
            alt="Adoption Roadmap"
            width={32}
            height={32}
            className="h-8 w-auto"
          />
          <span className="font-serif text-lg tracking-tight text-ink">
            Adoption Roadmap
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/guides"
            className="rounded-full px-4 py-2 text-sm text-warm-700 transition hover:bg-cream-200 hover:text-ink"
          >
            Guides
          </Link>
          <Link
            href="/profile-book"
            className="rounded-full px-4 py-2 text-sm text-warm-700 transition hover:bg-cream-200 hover:text-ink"
          >
            Profile Book
          </Link>
          <Link
            href="/journal"
            className="rounded-full px-4 py-2 text-sm text-warm-700 transition hover:bg-cream-200 hover:text-ink"
          >
            Journal
          </Link>
          <Link
            href="/about"
            className="rounded-full px-4 py-2 text-sm text-warm-700 transition hover:bg-cream-200 hover:text-ink"
          >
            About
          </Link>
          <Link
            href="/start"
            className="ml-2 rounded-full bg-terracotta-500 px-5 py-2 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
          >
            Find your path
          </Link>
        </div>
      </nav>
    </header>
  );
}
