import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-warm-300/40 bg-cream-100">
      <div className="mx-auto flex max-w-5xl flex-wrap items-start justify-between gap-8 px-6 py-12 text-sm text-warm-700">
        <div className="max-w-sm">
          <p className="font-serif text-lg text-ink">Adoption Roadmap</p>
          <p className="mt-2">
            A clear path through one of the most overwhelming research projects
            of your life.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/about" className="hover:text-ink">
            About
          </Link>
          <Link href="/contact" className="hover:text-ink">
            Contact
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 pb-8 text-xs text-warm-500">
        © {new Date().getFullYear()} Adoption Roadmap
      </div>
    </footer>
  );
}
