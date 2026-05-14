import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { guidesByCategory } from "@/data/guides";
import type { GuideMeta } from "@/data/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Every major question about adoption, researched and written without an agenda.",
};

const categories = [
  {
    id: "money",
    label: "Money",
    description: "What adoption costs, what you get back, and where to find help paying for it.",
    guides: guidesByCategory.money,
  },
  {
    id: "process",
    label: "Process",
    description: "How the machinery of adoption works, step by step.",
    guides: guidesByCategory.process,
  },
  {
    id: "paths",
    label: "Paths",
    description: "The differences between the three paths, and what each one looks like in practice.",
    guides: guidesByCategory.paths,
  },
  {
    id: "deeper",
    label: "Going deeper",
    description: "The harder questions that most adoption resources don't get into.",
    guides: guidesByCategory.deeper,
  },
];

function GuideCard({ guide }: { guide: GuideMeta }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      {guide.image && (
        <div className="relative h-36 overflow-hidden">
          <Image
            src={guide.image}
            alt={guide.imageAlt ?? ""}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
            style={{ objectPosition: guide.imageFocus ?? "center" }}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl leading-tight text-ink">
          {guide.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-600">
          {guide.blurb}
        </p>
        <span className="mt-4 text-xs font-medium text-teal-600 transition group-hover:text-teal-700">
          Read →
        </span>
      </div>
    </Link>
  );
}

export default function GuidesIndexPage() {
  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Guides</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            The guides.
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            Every major question about adoption, researched and written without an agenda.
            Organized by what you need to know and when.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="space-y-16">
          {categories.map((cat) => (
            <section key={cat.id}>
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-warm-300/40 pb-5">
                <div>
                  <h2 className="font-serif text-3xl tracking-tight text-ink">
                    {cat.label}
                  </h2>
                  <p className="mt-2 text-warm-600">{cat.description}</p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cat.guides.map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
