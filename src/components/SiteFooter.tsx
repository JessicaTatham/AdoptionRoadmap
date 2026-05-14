import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-warm-300/40 bg-cream-100">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <Image src="/logo-icon.png" alt="" width={28} height={28} className="h-7 w-auto" />
              <p className="font-serif text-lg text-ink">Adoption Roadmap</p>
            </div>
            <p className="mt-2 text-sm text-warm-600">
              Costs, timelines, the actual process, and everything the agency
              brochures leave out.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div className="space-y-2">
              <p className="font-medium text-ink">Guides</p>
              <div className="space-y-1.5">
                <Link href="/guides" className="block text-warm-600 hover:text-ink">All guides</Link>
                <Link href="/guides/how-much-does-adoption-cost" className="block text-warm-600 hover:text-ink">Adoption costs</Link>
                <Link href="/guides/adoption-timelines" className="block text-warm-600 hover:text-ink">Timelines</Link>
                <Link href="/guides/home-study" className="block text-warm-600 hover:text-ink">The home study</Link>
                <Link href="/guides/adoption-grants" className="block text-warm-600 hover:text-ink">Grants</Link>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-medium text-ink">Tools</p>
              <div className="space-y-1.5">
                <Link href="/start" className="block text-warm-600 hover:text-ink">Pathway finder</Link>
                <Link href="/cost-calculator" className="block text-warm-600 hover:text-ink">Cost calculator</Link>
                <Link href="/grant-finder" className="block text-warm-600 hover:text-ink">Grant finder</Link>
                <Link href="/profile-book" className="block text-warm-600 hover:text-ink">Profile book builder</Link>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-medium text-ink">Reference</p>
              <div className="space-y-1.5">
                <Link href="/glossary" className="block text-warm-600 hover:text-ink">Glossary</Link>
                <Link href="/checklists" className="block text-warm-600 hover:text-ink">Checklists</Link>
                <Link href="/questions-to-ask" className="block text-warm-600 hover:text-ink">Questions to ask</Link>
                <Link href="/worksheets" className="block text-warm-600 hover:text-ink">Cost worksheets</Link>
                <Link href="/states" className="block text-warm-600 hover:text-ink">By state</Link>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-medium text-ink">Site</p>
              <div className="space-y-1.5">
                <Link href="/about" className="block text-warm-600 hover:text-ink">About</Link>
                <Link href="/journal" className="block text-warm-600 hover:text-ink">Journal</Link>
                <Link href="/contact" className="block text-warm-600 hover:text-ink">Contact</Link>
                <Link href="/privacy" className="block text-warm-600 hover:text-ink">Privacy</Link>
                <Link href="/terms" className="block text-warm-600 hover:text-ink">Terms</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-warm-300/40 pt-6 text-xs text-warm-400">
          © {new Date().getFullYear()} Adoption Roadmap. Nothing here is legal advice.
        </div>
      </div>
    </footer>
  );
}
