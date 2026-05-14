import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Adoption Roadmap — Adoption doesn't come with a map. We made one.",
  description:
    "Every path to adoption explained — foster-to-adopt, domestic infant, and international. Real costs, timelines, grants, the home study, and everything agencies leave out.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Adoption Roadmap",
    description: "Every path to adoption explained. Real costs, timelines, grants, the home study, and everything agencies leave out.",
    url: "/",
    type: "website",
  },
};

const homepageFaq = faqSchema([
  {
    q: "How much does adoption cost?",
    a: "Foster-to-adopt through the state costs $0 to $2,500 for most families. Domestic infant adoption through an agency costs $25,000 to $85,000. International adoption costs $21,000 to $60,000 depending on the country, not including travel.",
  },
  {
    q: "How long does adoption take?",
    a: "Foster-to-adopt typically takes 1 to 3 years from application through finalization. Domestic infant adoption takes 1 to 4 years depending on your agency and openness profile. International adoption takes 2 to 5 years.",
  },
  {
    q: "What is the adoption tax credit in 2025?",
    a: "The federal adoption tax credit is $17,280 per child in 2025. For the first time, up to $5,000 of it is refundable — meaning families who owe less than $5,000 in taxes receive the difference as a cash refund.",
  },
  {
    q: "Can single people adopt?",
    a: "Yes. Single people can adopt in all 50 states through every path — foster care, domestic infant, and many international programs. Some international programs, including India, Colombia, and South Africa, specifically accept single applicants.",
  },
  {
    q: "What is a home study for adoption?",
    a: "A home study is a formal assessment of prospective adoptive parents conducted by a licensed social worker. It includes background checks, interviews, a home visit, and a written report. It's required for all adoptions and typically takes 3 to 6 months.",
  },
  {
    q: "What adoption grants are available?",
    a: "Major adoption grants include Gift of Adoption (up to $15,000), Help Us Adopt (up to $30,000), A Child Waits Foundation (up to $8,000), and Show Hope ($8,000 to $12,000 for Christian families). The Grant Finder tool on this site identifies which grants you qualify for and generates application drafts.",
  },
]);

const paths = [
  {
    href: "/paths/foster-to-adopt",
    name: "Foster-to-Adopt",
    cost: "$0 – $5K",
    timeline: "1 – 3 years",
    blurb:
      "Adopting from foster care, often older children or sibling groups. Lowest cost, highest need.",
    image: "/images/daiga-ellaby-7edWO30e32k-unsplash.jpg",
    imageAlt: "Parent and child walking together",
  },
  {
    href: "/paths/domestic-infant",
    name: "Domestic Infant",
    cost: "$30K – $60K",
    timeline: "1 – 4 years",
    blurb:
      "Private adoption of a newborn through an agency or attorney. The path most people picture when they think about adoption.",
    image: "/images/aditya-romansa-5zp0jym2w9M-unsplash.jpg",
    imageAlt: "Newborn hand held by parent",
  },
  {
    href: "/paths/international",
    name: "International",
    cost: "$30K – $60K",
    timeline: "2 – 5 years",
    blurb:
      "Adopting from another country. Far fewer countries are open than a decade ago.",
    image: "/images/luemen-rutkowski-ZWbBxZ6zTwM-unsplash.jpg",
    imageAlt: "Parent holding child in mountain meadow",
  },
];

const featuredGuides = [
  {
    href: "/guides/how-much-does-adoption-cost",
    title: "How much does adoption actually cost in 2026?",
    blurb:
      "Every path's real cost. Including what the agency brochures leave out.",
  },
  {
    href: "/guides/foster-to-adopt-vs-domestic-infant",
    title: "Foster-to-adopt vs. private adoption",
    blurb:
      "Side by side on the things that actually matter. They are not interchangeable choices.",
  },
  {
    href: "/guides/adoption-tax-credit",
    title: "The adoption tax credit, explained",
    blurb:
      "How much you can actually get back, and what counts as a qualifying expense.",
  },
  {
    href: "/guides/adoption-timelines",
    title: "How long does adoption take?",
    blurb:
      "Realistic timelines for every path. Not the marketing version.",
  },
];

const states = [
  { href: "/states/california", name: "California" },
  { href: "/states/texas", name: "Texas" },
  { href: "/states/florida", name: "Florida" },
  { href: "/states/new-york", name: "New York" },
  { href: "/states/illinois", name: "Illinois" },
  { href: "/states/pennsylvania", name: "Pennsylvania" },
  { href: "/states/ohio", name: "Ohio" },
  { href: "/states/georgia", name: "Georgia" },
];

const referenceLinks = [
  {
    href: "/glossary",
    title: "Glossary",
    blurb: "Plain definitions for the 100+ terms you'll run into.",
  },
  {
    href: "/worksheets",
    title: "Cost worksheets",
    blurb: "Spreadsheets for budgeting and comparing the cost of each path.",
  },
  {
    href: "/checklists",
    title: "Checklists",
    blurb: "What to actually do in your first 30, 60, and 90 days.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homepageFaq} />
      <section className="px-6 pb-16 pt-20 sm:pb-24 sm:pt-32">
          <div className="mx-auto max-w-6xl">
            <div>
                <h1 className="font-serif text-[2.75rem] leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
                  Adoption is one of the most overwhelming research projects of
                  your life.
                </h1>
                <p className="mt-7 max-w-2xl text-xl leading-relaxed text-warm-700">
                  Adoption doesn&rsquo;t come with a map. We made one.
                  Every path explained, costs broken down, the full
                  process, and everything you need to actually get
                  through it.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link
                    href="/start"
                    className="inline-flex h-13 items-center rounded-full bg-terracotta-500 px-7 py-3 text-base font-medium text-cream-50 transition hover:bg-terracotta-600"
                  >
                    Find your pathway
                  </Link>
                  <Link
                    href="/guides"
                    className="text-base text-warm-700 underline decoration-stone-400 underline-offset-4 transition hover:text-ink hover:decoration-ink"
                  >
                    Or start with the guides
                  </Link>
                </div>

                <p className="mt-5 text-sm text-warm-500">
                  Free. Takes 15 minutes. No agency will contact you. We don&rsquo;t
                  sell your information.
                </p>
              </div>
          </div>
        </section>

        <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Three paths to adoption.
              </h2>
              <p className="mt-4 text-lg text-warm-700">
                They are not interchangeable. The difference between them can
                mean tens of thousands of dollars and several years.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paths.map((path) => (
                <Link
                  key={path.href}
                  href={path.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl bg-cream-50 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={path.image}
                      alt={path.imageAlt}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl leading-tight text-ink">
                      {path.name}
                    </h3>
                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between border-b border-stone-400/40 pb-2">
                        <dt className="text-warm-500">Cost</dt>
                        <dd className="font-medium text-ink">{path.cost}</dd>
                      </div>
                      <div className="flex justify-between border-b border-stone-400/40 pb-2">
                        <dt className="text-warm-500">Timeline</dt>
                        <dd className="font-medium text-ink">{path.timeline}</dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-sm leading-relaxed text-warm-700">
                      {path.blurb}
                    </p>
                    <span className="mt-auto pt-5 text-sm font-medium text-teal-600 transition group-hover:text-teal-700">
                      Read about this path →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-50 px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
              <div>
                <p className="font-serif text-lg text-ink">
                  Not sure which one is right for you?
                </p>
                <p className="mt-1 text-warm-700">
                  The finder takes about 15 minutes. It ranks the paths for
                  your situation.
                </p>
              </div>
              <Link
                href="/start"
                className="mt-4 inline-flex h-11 items-center rounded-full border border-ink px-5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50 sm:mt-0"
              >
                Take the finder →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Tools.
            </h2>
            <p className="mt-4 text-lg text-warm-700">
              Built to help you make decisions, find money, and get the
              paperwork done.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[
                {
                  href: "/start",
                  title: "Pathway Finder",
                  blurb: "Answer 10 questions. Get a ranked recommendation for which adoption path fits your situation, finances, and timeline.",
                  cta: "Find your path →",
                },
                {
                  href: "/cost-calculator",
                  title: "Cost Calculator",
                  blurb: "Select your path and situation. Get a line-by-line cost estimate and your net cost after the tax credit and employer benefit.",
                  cta: "Estimate your costs →",
                },
                {
                  href: "/grant-finder",
                  title: "Grant Finder",
                  blurb: "Tell us your situation. We'll find every adoption grant you qualify for and generate a personal statement draft for each one.",
                  cta: "Find your grants →",
                },
                {
                  href: "/profile-book",
                  title: "Profile Book Builder",
                  blurb: "Write your sections, upload your photos, choose your layout, and download a print-ready PDF. The book birth mothers read when choosing a family.",
                  cta: "Build your book →",
                },
              ].map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col rounded-xl border border-stone-400/40 bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <h3 className="font-serif text-xl text-ink">{tool.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-warm-700">
                    {tool.blurb}
                  </p>
                  <span className="mt-5 text-sm font-medium text-teal-600 transition group-hover:text-teal-700">
                    {tool.cta}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  Long-form, regularly updated.
                </h2>
                <p className="mt-4 text-lg text-warm-700">
                  Plain-language guides to the questions everyone asks first.
                  And the ones nobody warns you about.
                </p>
              </div>
              <Link
                href="/guides"
                className="hidden whitespace-nowrap text-sm font-medium text-teal-600 hover:text-teal-700 sm:inline"
              >
                All guides →
              </Link>
            </div>

            <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {featuredGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group block border-t border-ink/80 pt-6 transition"
                >
                  <h3 className="font-serif text-2xl leading-tight text-ink transition group-hover:text-teal-700 sm:text-3xl">
                    {guide.title}
                  </h3>
                  <p className="mt-4 text-warm-700">{guide.blurb}</p>
                  <span className="mt-5 inline-block text-sm font-medium text-teal-600 group-hover:text-teal-700">
                    Read guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-warm-300/40 bg-cream-100 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Adoption by state.
              </h2>
              <p className="mt-4 text-lg text-warm-700">
                Laws, costs, and resources vary widely. Find what applies where
                you live.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-stone-400/40 sm:grid-cols-4">
              {states.map((state) => (
                <Link
                  key={state.href}
                  href={state.href}
                  className="bg-cream-50 px-5 py-5 text-base text-ink transition hover:bg-white hover:text-teal-700"
                >
                  {state.name} →
                </Link>
              ))}
            </div>

            <p className="mt-6 text-sm text-warm-500">
              More states added regularly.{" "}
              <Link
                href="/states"
                className="underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                See all
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-10 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-12">
              <div className="flex aspect-square w-40 shrink-0 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-warm-200 sm:w-44">
                <span
                  className="select-none font-serif text-8xl italic leading-none text-terracotta-500"
                  style={{ transform: "translateY(3px)" }}
                >
                  J
                </span>
              </div>
              <div>
                <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  Built by someone going through it.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-warm-700">
                  I&rsquo;m Jess. I started this because I spent six months
                  trying to figure out the adoption process and realized the
                  information was all out there, just scattered across thirty
                  different sites. This is the site I wish I&rsquo;d had.
                </p>
                <p className="mt-4 font-serif text-xl italic text-warm-700">
                  Jess
                </p>
                <Link
                  href="/about"
                  className="mt-5 inline-block text-sm font-medium text-teal-600 hover:text-teal-700"
                >
                  Read more about why this exists →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Reference library.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-warm-700">
              For when you don&rsquo;t need to read a whole guide. Just look
              something up.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {referenceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block border-t-2 border-ink/80 pt-5"
                >
                  <h3 className="font-serif text-xl text-ink transition group-hover:text-teal-700">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-warm-700">{item.blurb}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-warm-300/40 px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Get one email when something is worth your time.
            </h2>
            <p className="mt-4 text-lg text-warm-700">
              New guides, policy changes that affect adoption, and the
              occasional founder note. No spam, ever.
            </p>
            <NewsletterForm formId="home-newsletter-email" />
          </div>
        </section>
    </>
  );
}
