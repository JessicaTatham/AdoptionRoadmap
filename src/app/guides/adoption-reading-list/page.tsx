import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "What to read before and after you adopt",
  description:
    "An annotated reading list that centers adoptee perspectives -- memoirs, research, children's books, podcasts, and communities. Curated and honest, not exhaustive.",
};

type BookEntry = {
  title: string;
  author: string;
  year: string;
  publisher?: string;
  description: string;
  whyItMatters: string;
  readItIf: string;
};

const essentialMemoirs: BookEntry[] = [
  {
    title: "All You Can Ever Know",
    author: "Nicole Chung",
    year: "2018",
    publisher: "Catapult",
    description:
      "A Korean woman adopted by white parents in Oregon searches for her birth family after becoming pregnant with her first child. Named Best Book of the Year by more than 20 outlets.",
    whyItMatters:
      "Chung holds genuine love for her adoptive parents alongside clear-eyed awareness of what they could not give her. Neither defensive nor bitter. It is the rare adoption memoir that makes room for the whole truth.",
    readItIf:
      "You are new to adoptee perspectives and want the best possible entry point.",
  },
  {
    title: "The Language of Blood",
    author: "Jane Jeong Trenka",
    year: "2003",
    publisher: "Minnesota Historical Society Press",
    description:
      "Adopted from Korea to rural Minnesota in the 1970s, Trenka writes about cultural erasure, racial isolation, and the political reality that Korean adoption was an industrial-scale program enabled by poverty. She later co-founded TRACK (Truth and Reconciliation for the Adoption Community of Korea) and returned to live in Korea.",
    whyItMatters:
      "Foundational. It names the structural forces that made adoption possible in ways most adoption literature ignores entirely.",
    readItIf:
      "You want to understand international adoption as a systemic phenomenon, not just a family story.",
  },
  {
    title: "I Would Meet You Anywhere",
    author: "Susan Kiyo Ito",
    year: "2023",
    publisher: "Ohio State University Press",
    description:
      "A biracial Japanese American adoptee finds her birth mother in her twenties, then spends decades navigating a relationship with someone who alternates between seeking closeness and pulling away. Finalist, National Book Critics Circle Award.",
    whyItMatters:
      "Most reunion narratives end at the moment of reunion. This one covers what comes after -- the ambivalence, the slow work, the grief that doesn't resolve on a timeline.",
    readItIf:
      "You are in reunion, or preparing for it, and want an honest account of what the years beyond first contact can look like.",
  },
  {
    title: "The Girl I Am, Was, and Never Will Be",
    author: "Shannon Gibney",
    year: "2023",
    publisher: "Dutton",
    description:
      "A Black woman adopted transracially writes her memoir as speculative fiction -- imagining parallel lives, the self that was not adopted, ancestral selves. Printz Honor.",
    whyItMatters:
      "Refuses the rescue narrative structurally, not just rhetorically. The form is the argument.",
    readItIf:
      "You want to read a transracial adoptee memoir that does something formally interesting and does not ask you to feel grateful on anyone's behalf.",
  },
];

const adoptiveParentBooks: BookEntry[] = [
  {
    title: "The Girls Who Went Away",
    author: "Ann Fessler",
    year: "2006",
    publisher: "Penguin Press",
    description:
      "Fessler, herself an adoptee, interviewed over 100 women who surrendered babies before Roe v. Wade. Documents how rarely relinquishment was a free choice.",
    whyItMatters:
      "The most thorough available evidence against the narrative that birth mothers simply chose adoption. It is not a polemic -- it is testimony, at scale.",
    readItIf:
      "You have told yourself, or believe, that your child's birth mother freely chose placement.",
  },
  {
    title: "What White Parents Should Know About Transracial Adoption",
    author: "Melissa Guida-Richards",
    year: "2021",
    publisher: "North Atlantic Books",
    description:
      "Guida-Richards is a transracial, transnational, late-discovery adoptee -- she was not told she was Latina until age 19. Practical rather than theoretical.",
    whyItMatters:
      "Covers what colorblind parenting costs a child across decades, from the perspective of someone who lived those decades.",
    readItIf:
      "You have adopted, or are considering adopting, a child of a different race and want a first book that is specific and actionable.",
  },
  {
    title: "You Should Be Grateful",
    author: "Angela Tucker",
    year: "2023",
    publisher: "Beacon Press",
    description:
      "A Black woman adopted from foster care by white parents. The title is the microaggression she has heard throughout her life. Introduces the concept of the \"sondersphere\" -- the web of relationships an adoptee navigates that adoptive parents often do not see.",
    whyItMatters:
      "Kirkus called it \"a captivating memoir.\" Tucker is also the host of The Adoptee Next Door podcast, which means her framework here extends well beyond the book.",
    readItIf:
      "You want to understand what the experience of a Black adoptee in a white family actually looks like over time.",
  },
];

const traumaBooks: BookEntry[] = [
  {
    title: "The Connected Child",
    author: "Karyn Purvis, David Cross, and Wendy Sunshine",
    year: "2007",
    description:
      "The foundational manual for TBRI (Trust-Based Relational Intervention). Explains why children from hard places hoard food, lie, push away affection, and how to respond practically.",
    whyItMatters:
      "Genuinely useful. Note that it frames children primarily as problems to be solved -- pair it with adoptee perspectives so you have the full picture.",
    readItIf:
      "You are parenting a child with significant early trauma history and want research-based strategies.",
  },
  {
    title: "What Happened to You?",
    author: "Bruce Perry and Oprah Winfrey",
    year: "2021",
    publisher: "Flatiron",
    description:
      "The most accessible entry on trauma neuroscience. The central reframe: from \"what's wrong with you?\" to \"what happened to you?\" Perry's earlier book, The Boy Who Was Raised as a Dog, goes deeper through case studies if you want more.",
    whyItMatters:
      "Readable without being dumbed down. Changes how you understand behavior in children who have experienced loss and early adversity.",
    readItIf:
      "You want the neuroscience of trauma without a graduate-level textbook.",
  },
];

type PictureBook = {
  title: string;
  author: string;
  year: string;
  description: string;
  ageRange?: string;
};

const pictureBooks: PictureBook[] = [
  {
    title: "A Mother for Choco",
    author: "Keiko Kasza",
    year: "1992",
    description:
      "A bird searches for a mother who looks like him. A mama bear claims him alongside children of different species. Normalizes families that do not match, without sentimentality or making the child feel chosen.",
    ageRange: "Ages 3-6",
  },
  {
    title: "For Black Girls Like Me",
    author: "Mariama Lockington",
    year: "2019",
    description:
      "Eleven-year-old Makeda is Black and adopted by white parents. When her family moves, she loses the one friend who understood her. Five starred reviews. Written by a Black transracial adoptee from her own experience -- not by someone imagining what that experience might be like.",
    ageRange: "Ages 8-12",
  },
  {
    title: "When We Became Ours",
    author: "Edited by Shannon Gibney and Nicole Chung",
    year: "2023",
    description:
      "The first YA anthology written entirely by adoptees, for adoptees. Sixteen stories across domestic, international, transracial, open, and closed adoptions. Shows the range without pretending there is one adoptee experience.",
    ageRange: "Young adult",
  },
];


const SLUG = "adoption-reading-list";
const TITLE = "What to read";
const SECTION = "Deeper";

export default function AdoptionReadingListPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "adoption-reading-list", title: "What to read", description: metadata?.description as string ?? "", section: "Deeper" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "What to read", url: "https://adoptionroadmap.com/guides/adoption-reading-list" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">Guides</Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">Guide</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            What to read before and after you adopt
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            An annotated reading list that centers adoptee perspectives. Curated and honest, not exhaustive.
          </p>
          <p className="mt-4 text-sm text-warm-500">12 min read · Last updated May 2026</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* Intro */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            Most agency reading lists are written by adoptive parents or adoption professionals.
            That creates a lopsided picture -- the books tend to make prospective adoptive parents
            feel capable and positive, which is useful for agencies and not always useful for
            the people who were actually adopted.
          </p>
          <p>
            This list is deliberately biased toward books written by people who were adopted.
            That gap is the point.
          </p>
        </div>

        {/* Section 1: Essential adoptee memoirs */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Section 1: Essential adoptee memoirs
        </h2>
        <p className="mt-4 text-warm-700">
          Start here. These four books cover the range of adoptee experience better than anything else
          currently in print.
        </p>

        <div className="mt-8 space-y-10">
          {essentialMemoirs.map((book) => (
            <div key={book.title} className="rounded-lg border border-stone-400/40 p-6">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <h3 className="font-serif text-xl font-medium text-ink">{book.title}</h3>
                <span className="text-warm-400">--</span>
                <span className="text-warm-600">{book.author}</span>
              </div>
              <p className="mt-0.5 text-xs text-warm-500 uppercase tracking-[0.12em]">
                {book.year}{book.publisher ? `, ${book.publisher}` : ""}
              </p>
              <p className="mt-3 text-warm-700">{book.description}</p>
              <div className="mt-4 space-y-2 border-t border-stone-200 pt-4">
                <p className="text-sm text-warm-700">
                  <span className="font-medium text-ink">Why it matters: </span>
                  {book.whyItMatters}
                </p>
                <p className="text-sm text-warm-700">
                  <span className="font-medium text-ink">Read it if: </span>
                  {book.readItIf}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section 2: For adoptive parents */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Section 2: For adoptive parents -- books that actually matter
        </h2>
        <p className="mt-4 text-warm-700">
          These books are included not because they celebrate adoption but because they tell the
          truth about things adoptive parents need to understand.
        </p>

        <div className="mt-8 space-y-10">
          {adoptiveParentBooks.map((book) => (
            <div key={book.title} className="rounded-lg border border-stone-400/40 p-6">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <h3 className="font-serif text-xl font-medium text-ink">{book.title}</h3>
                <span className="text-warm-400">--</span>
                <span className="text-warm-600">{book.author}</span>
              </div>
              <p className="mt-0.5 text-xs text-warm-500 uppercase tracking-[0.12em]">
                {book.year}{book.publisher ? `, ${book.publisher}` : ""}
              </p>
              <p className="mt-3 text-warm-700">{book.description}</p>
              <div className="mt-4 space-y-2 border-t border-stone-200 pt-4">
                <p className="text-sm text-warm-700">
                  <span className="font-medium text-ink">Why it matters: </span>
                  {book.whyItMatters}
                </p>
                <p className="text-sm text-warm-700">
                  <span className="font-medium text-ink">Read it if: </span>
                  {book.readItIf}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section 3: Trauma and attachment */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Section 3: Trauma and attachment -- books that are actually useful
        </h2>
        <p className="mt-4 text-warm-700">
          There are dozens of books on adoption and attachment. These two are worth your time.
        </p>

        <div className="mt-8 space-y-10">
          {traumaBooks.map((book) => (
            <div key={book.title} className="rounded-lg border border-stone-400/40 p-6">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <h3 className="font-serif text-xl font-medium text-ink">{book.title}</h3>
                <span className="text-warm-400">--</span>
                <span className="text-warm-600">{book.author}</span>
              </div>
              <p className="mt-0.5 text-xs text-warm-500 uppercase tracking-[0.12em]">
                {book.year}{book.publisher ? `, ${book.publisher}` : ""}
              </p>
              <p className="mt-3 text-warm-700">{book.description}</p>
              <div className="mt-4 space-y-2 border-t border-stone-200 pt-4">
                <p className="text-sm text-warm-700">
                  <span className="font-medium text-ink">Why it matters: </span>
                  {book.whyItMatters}
                </p>
                <p className="text-sm text-warm-700">
                  <span className="font-medium text-ink">Read it if: </span>
                  {book.readItIf}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section 4: Children's books */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Section 4: Children&rsquo;s books
        </h2>
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">A note on the &ldquo;chosen child&rdquo; narrative</p>
          <p className="mt-1 text-sm text-amber-700">
            Most adoption picture books center the idea that the child was especially chosen and
            wanted. This creates a specific psychological problem: it inverts the adoptee&rsquo;s actual
            situation without holding the loss. A child who needs to perform gratitude for being
            chosen cannot easily grieve what they lost. Use chosen-child books sparingly, and
            alongside books that do not organize themselves around the child feeling lucky.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {pictureBooks.map((book) => (
            <div key={book.title} className="rounded-lg border border-stone-400/40 p-5">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <h3 className="font-serif text-lg font-medium text-ink">{book.title}</h3>
                <span className="text-warm-400">--</span>
                <span className="text-sm text-warm-600">{book.author}, {book.year}</span>
              </div>
              {book.ageRange && (
                <p className="mt-0.5 text-xs text-warm-500 uppercase tracking-[0.12em]">{book.ageRange}</p>
              )}
              <p className="mt-3 text-sm text-warm-700">{book.description}</p>
            </div>
          ))}
        </div>

        {/* Section 5: What to avoid or approach carefully */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Section 5: What to avoid or approach carefully
        </h2>

        <div className="mt-6 space-y-6">
          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-medium text-ink">
              The Primal Wound <span className="font-normal text-warm-500">-- Nancy Verrier</span>
            </h3>
            <p className="mt-2 text-warm-700">
              Many adoptees have found it validating. That matters and is worth knowing. The
              problem: Verrier is not an adoptee. Her claims rely on almost no research and include
              scientifically unsupported assertions -- she claims, for instance, that people can
              remember attempted abortions under hypnosis. She presents her theory as universal
              and inescapable. It is not science.
            </p>
            <p className="mt-2 text-sm text-warm-600">
              Read it if an adoptee in your life has found it meaningful and you want to understand
              why. Do not use it as your primary framework.
            </p>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-medium text-ink">The chosen child picture books</h3>
            <p className="mt-2 text-warm-700">
              Well-intentioned. The message that you were specially chosen creates specific problems
              over time. Use them alongside books that do not require the child to feel grateful for
              existing.
            </p>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-medium text-ink">Agency reading lists</h3>
            <p className="mt-2 text-warm-700">
              Deliberately weighted toward books that make adoptive parents feel positive and
              capable. Not bad books, necessarily. But they will not tell you the full story.
              They are not designed to.
            </p>
          </div>
        </div>

        {/* Section 6: Podcasts and communities */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Section 6: Podcasts and communities
        </h2>
        <p className="mt-4 text-warm-700">
          Books are a starting point. These communities and ongoing resources go further.
        </p>

        <div className="mt-8 space-y-5">
          {[
            {
              name: "Adoptees On",
              url: "adopteeson.com",
              host: "Hosted by Haley Radke, an adult adoptee.",
              description:
                "Interviews adoptees about their experiences. Explicitly centers adoptee perspectives. Running since 2016. If you listen to one adoption podcast, make it this one.",
            },
            {
              name: "The Adoptee Next Door",
              url: null,
              host: "Hosted by Angela Tucker.",
              description:
                "Covers transracial adoption, race, identity, and the specific experience of Black adoptees in white families. Tucker's book and podcast work together.",
            },
            {
              name: "Who Am I Really?",
              url: "whoamireallypodcast.com",
              host: null,
              description:
                "Individual adoptees tell their own stories. 200+ episodes. The archive is the point -- the range of experience is the whole argument.",
            },
            {
              name: "Harlow's Monkey",
              url: "harlows-monkey.com",
              host: "Adoptee-run blog running since 2006.",
              description:
                "The reading list here is heavily weighted toward adoptee-authored sources. Use it to find books agencies will never recommend.",
            },
            {
              name: "InterCountry Adoptee Voices",
              url: "intercountryadopteevoices.com",
              host: "Founded 1998.",
              description:
                "The most comprehensive international adoptee advocacy network. Essential if you have adopted internationally.",
            },
            {
              name: "Pact, An Adoption Alliance",
              url: "pactadopt.org",
              host: null,
              description:
                "Monthly support groups for adoptive parents of children of color. Explicitly race-conscious. One of the few adoptive parent communities that operates from an adoptee-centered framework.",
            },
          ].map((resource) => (
            <div key={resource.name} className="rounded-lg border border-stone-400/40 p-5">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="font-medium text-ink">{resource.name}</h3>
                {resource.url && (
                  <span className="text-xs text-warm-500">{resource.url}</span>
                )}
              </div>
              {resource.host && (
                <p className="mt-0.5 text-sm text-warm-500">{resource.host}</p>
              )}
              <p className="mt-2 text-sm text-warm-700">{resource.description}</p>
            </div>
          ))}
        </div>

        {/* Closing */}
        <div className="mt-14 border-t border-warm-300/40 pt-10">
          <p className="text-lg font-medium text-ink">
            Start with Nicole Chung. Read Angela Tucker. Listen to Adoptees On. Then come back and read the harder books.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/guides/transracial-adoption" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            &larr; Transracial adoption guide
          </Link>
          <Link href="/guides" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            All guides &rarr;
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, resources, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="guide-reading-list-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
