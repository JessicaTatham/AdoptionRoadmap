import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-warm-300/40">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-serif text-xl tracking-tight text-ink">
          Adoption Roadmap
        </Link>
        <div className="flex items-center gap-7 text-sm text-warm-700">
          <Link href="/start" className="hover:text-ink">
            Start
          </Link>
          <Link href="/guides" className="hover:text-ink">
            Guides
          </Link>
          <Link href="/journal" className="hover:text-ink">
            Journal
          </Link>
          <Link href="/about" className="hover:text-ink">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
