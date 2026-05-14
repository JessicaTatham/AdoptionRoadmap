import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Adoption grants: who gives money, how much, and how to apply",
  description:
    "A complete guide to adoption grants — eligibility, award amounts, deadlines, and direct application links.",
};


const SLUG = "adoption-grants";
const TITLE = "Adoption grants";
const SECTION = "Money";

export default function AdoptionGrantsPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "adoption-grants", title: "Adoption grants", description: metadata?.description as string ?? "", section: "Money" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Adoption grants", url: "https://adoptionroadmap.com/guides/adoption-grants" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">
              Guides
            </Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">
            Guide
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            Adoption grants: who gives money, how much, and how to apply
          </h1>
          <div className="mt-6">
            <Link
              href="/grant-finder"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
            >
              Find your grants and get application templates →
            </Link>
          </div>
          <p className="mt-6 text-sm text-warm-500">10 min read · Last updated May 2026</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <div className="space-y-6 text-lg leading-relaxed text-warm-700">
          <p>
            Several foundations award grants specifically to adoptive families.
            Most people either don&rsquo;t know they exist or apply to one and
            stop. The right strategy is to apply to every grant you qualify for
            at the same time — there&rsquo;s no penalty for doing so, the
            review cycles don&rsquo;t overlap in ways that cause problems, and
            combined awards can cover $20,000 to $40,000 of your costs.
          </p>
          <p>
            A few things to know upfront: several of the larger grants are
            faith-based and have explicit restrictions on family structure.
            Those are flagged clearly below. If you&rsquo;re a single parent or
            an LGBTQ+ family, your best options are Gift of Adoption, A Child
            Waits, and Help Us Adopt, all of which have explicit non-discrimination
            policies.
          </p>
        </div>

        {/* OPEN TO ALL */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">
          Open to all families
        </h2>

        {/* GIFT OF ADOPTION */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Gift of Adoption
            </h3>
            <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              Up to $15,000
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            One of the more accessible grants, with no application deadline and
            an explicit policy welcoming all family structures. Average award
            is $6,409. Covers domestic, international, and relative/kinship
            adoptions.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                US citizens with an approved home study from a licensed agency.
                For international, must use a Hague-accredited agency. For
                domestic adoptions of children over age one, or relative/kinship
                adoptions, no home study is required.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">When to apply</dt>
              <dd className="text-warm-700">
                After your home study is complete and you have a match. The
                adoption must be expected to finalize within six months of your
                application.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Documents needed</dt>
              <dd className="text-warm-700">
                Completed application, most recent tax return, two months of
                pay stubs (or bank statements if self-employed), approved home
                study, two reference letters.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Application fee</dt>
              <dd className="text-warm-700">$50, non-refundable.</dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Deadlines</dt>
              <dd className="text-warm-700">
                Rolling — no fixed cycles. Reviewed once you have a match and
                the adoption is expected within six months.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">None.</dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Explicitly eligible. Grant awarded &ldquo;without regard to
                marital status or sexual orientation.&rdquo;
              </dd>
            </div>
          </dl>
          <a
            href="https://www.cognitoforms.com/GiftOfAdoption1/GrantApplicationRequest"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Apply to Gift of Adoption →
          </a>
        </div>

        {/* A CHILD WAITS */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              A Child Waits Foundation
            </h3>
            <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              Up to $8,000
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            No application deadlines, no faith requirement, and awards made
            weekly. Covers domestic and international adoption. No application
            fee.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                US or Canadian citizens with a completed home study. Must apply
                before finalization. For domestic adoptions, apply after
                termination of parental rights is signed and the revocation
                period ends. For international, apply after home study —
                a referral is preferred but not required.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Documents needed</dt>
              <dd className="text-warm-700">
                Five forms (family info, financial statement, adoption expenses,
                grants and fundraising, consent checklist) plus home study,
                most recent tax return with all schedules, current pay stub,
                child&rsquo;s photo and medical records, a family photo, and a
                cover letter covering your motivation, how the grant helps, and
                what other funding you&rsquo;ve pursued.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Deadlines</dt>
              <dd className="text-warm-700">
                None. Applications accepted year-round at any stage after
                home study. Contact them approximately two weeks after submission
                to confirm everything is complete.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">
                None. Explicitly states: &ldquo;We do not require recommendation
                letters or a statement of faith.&rdquo;
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Explicitly eligible. Awards grants regardless of &ldquo;race,
                age, ethnicity, religion, gender, marital status, sexual
                orientation or disability.&rdquo;
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://www.achildwaits.org/domestic-grant-application"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
            >
              Apply (domestic) →
            </a>
            <a
              href="https://www.achildwaits.org/international-grant-application"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
            >
              Apply (international) →
            </a>
          </div>
        </div>

        {/* HELP US ADOPT */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Help Us Adopt
            </h3>
            <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              Up to $30,000
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            The highest potential award on this list. Six cycles per year.
            $150,000 awarded per cycle across all recipients. Covers domestic,
            international, and foster care adoption.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                At least one US citizen. Current approved home study required.
                Adoption not yet finalized and child not yet placed (with a
                foster care exception). Cannot be simultaneously pregnant,
                trying to conceive, or undergoing infertility treatment. Priority
                given to applicants without existing children and those with
                prior failed or disrupted placements.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Documents needed</dt>
              <dd className="text-warm-700">
                Online application, expense sheet, personal statement, current
                home study, previous two years of tax returns.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Deadlines</dt>
              <dd className="text-warm-700">
                Six cycles per year. Deadlines: January 4, March 1, May 3,
                July 5, September 6, November 1. Award notifications
                approximately 8 weeks after each deadline.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">None.</dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Explicitly eligible. Accepts applications &ldquo;from couples
                and individuals regardless of race, religion, gender, ethnicity,
                marital status or sexual orientation.&rdquo;
              </dd>
            </div>
          </dl>
          <a
            href="https://fs12.formsite.com/helpusadopt/application/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Apply to Help Us Adopt →
          </a>
        </div>

        {/* NATIONAL ADOPTION FOUNDATION */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              National Adoption Foundation
            </h3>
            <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              $500–$2,000
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            Smallest award on the list, but the application is one page and
            takes very little time. Worth submitting alongside larger
            applications. Does not cover foster care or relative adoptions.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                Home study completed or in progress. Domestic agency, private,
                or international adoptions only. No foster care or relative
                adoptions.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Documents needed</dt>
              <dd className="text-warm-700">
                One-page application and home study (completed or in progress).
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Deadlines</dt>
              <dd className="text-warm-700">
                Board meets quarterly in the last week of March, June,
                September, and December. Only successful applicants are
                notified, within 15 days of each quarter&rsquo;s close.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">None.</dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Explicitly eligible. No exclusions on sexual orientation, family
                structure, income, age, race, or ethnicity.
              </dd>
            </div>
          </dl>
          <a
            href="https://www.fundyouradoption.org/adoption-grant-application"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Apply to National Adoption Foundation →
          </a>
        </div>

        {/* FAITH-BASED */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Faith-based grants
        </h2>
        <p className="mt-4 text-warm-700">
          The grants below require a statement of faith or a letter from a
          church. Some have explicit restrictions on family structure. Read the
          eligibility sections carefully before investing time in an application.
        </p>

        {/* SHOW HOPE */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Show Hope
            </h3>
            <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              $8,000–$12,000
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            One of the largest faith-based grants available. Four cycles per
            year, with a minimum 90-day review after each deadline. Covers
            domestic and international adoption through licensed 501(c)(3)
            nonprofit agencies only. Does not cover foster care, independent
            adoptions, or embryo adoption.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                At least one US citizen parent. Approved home study required
                before applying. Must be working with a licensed 501(c)(3)
                nonprofit agency. Application must be submitted before
                placement.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Documents needed</dt>
              <dd className="text-warm-700">
                Online application only. Prior year IRS tax forms, net worth
                details, annual budget, approved home study, agency contact,
                and two online references — one from your pastor, one from
                your agency caseworker.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Deadlines</dt>
              <dd className="text-warm-700">
                January 5, March 31, June 30, September 30. Decision letters
                sent by postal mail then email, minimum 90 days after each
                deadline. Funds sent to the placing agency approximately 20
                business days after you request disbursement.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">
                YES. Applicants must agree with Show Hope&rsquo;s Statement of
                Faith and its &ldquo;Biblical Context for Understanding
                Marriage, Gender, and Sexuality&rdquo; document.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Single parents are explicitly eligible. LGBTQ+ families are
                almost certainly not eligible given the required agreement with
                the organization&rsquo;s position on marriage and sexuality.
                Contact adoptionaid@showhope.org to confirm before applying.
              </dd>
            </div>
          </dl>
          <a
            href="https://showhope.org/our-work/adoption-aid/apply-for-an-adoption-aid-grant/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Apply to Show Hope →
          </a>
        </div>

        {/* LIFESONG */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Lifesong for Orphans
            </h3>
            <span className="shrink-0 rounded-full bg-warm-200 px-3 py-1 text-xs font-medium text-warm-700">
              Matching grant — avg $2,500
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            A dollar-for-dollar matching grant, not a direct award. Lifesong
            matches what you fundraise, up to a cap. Average matching grant is
            approximately $2,500, meaning you raise $2,500 and they match it.
            Primarily international adoption, though contact them to confirm
            domestic coverage.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                Must be a practicing Christian. Home study completed before
                applying. Application must be received before the child is
                placed in your home. One application per adoption.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Documents needed</dt>
              <dd className="text-warm-700">
                Lifesong application, letter of support from your home church,
                proof of completed home study, financial documentation.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Deadlines</dt>
              <dd className="text-warm-700">
                Rolling. Decision in 4 to 6 weeks from submission.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">
                YES. Must be a practicing Christian. Church letter required.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Lifesong&rsquo;s stated goal is to support children being
                adopted into &ldquo;traditional, 2-parent Christian
                families.&rdquo; Single parents and LGBTQ+ families are likely
                not eligible. Contact them directly at 309-747-4527 to confirm.
              </dd>
            </div>
          </dl>
          <a
            href="https://lifesong.org/adoption/apply/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Apply to Lifesong →
          </a>
        </div>

        {/* BOTH HANDS */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Both Hands Foundation
            </h3>
            <span className="shrink-0 rounded-full bg-warm-200 px-3 py-1 text-xs font-medium text-warm-700">
              Fundraising model — avg $23,000 raised
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            Not a grant in the traditional sense. Both Hands is a fundraising
            infrastructure — families organize a volunteer service project for
            a local widow, donors give to their adoption cause through the
            Both Hands platform. The foundation provides coaching, a $1,000
            supply grant for project day, and $3,000 in matching funds for
            2026 projects. Families have raised an average of $23,000 over
            the past three years.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">What you do</dt>
              <dd className="text-warm-700">
                Apply, assemble a volunteer team of 10 or more people, identify
                a local widow for the service project, execute the project, and
                raise funds through the Both Hands donor platform.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">
                YES. Explicitly a Christian ministry rooted in James 1:27.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Not addressed publicly. Given the organization&rsquo;s Christian
                mission, confirm directly before investing time in the project.
              </dd>
            </div>
          </dl>
          <a
            href="https://bothhands.org/apply/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Apply to Both Hands →
          </a>
        </div>

        {/* SPECIALIZED */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Specialized programs
        </h2>

        {/* BRITTANY'S HOPE */}
        <div className="mt-10 border-t border-warm-300/40 pt-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl tracking-tight text-ink">
              Brittany&rsquo;s Hope Foundation
            </h3>
            <span className="shrink-0 rounded-full bg-warm-200 px-3 py-1 text-xs font-medium text-warm-700">
              Matching grant — international special needs only
            </span>
          </div>
          <p className="mt-4 text-warm-700">
            International special needs adoption only, and only through one of
            Brittany&rsquo;s Hope&rsquo;s six affiliate agencies. If you
            qualify, the organization will match whatever you fundraise. Their
            total giving since founding is over $7.1 million. The catch is the
            affiliate agency requirement — you cannot apply independently.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Eligibility</dt>
              <dd className="text-warm-700">
                Must be adopting internationally. The child must be designated
                special needs (physical or mental disability, age 5 or older,
                sibling group, or a child who has experienced abuse, neglect,
                or prenatal substance exposure). Must be enrolled with one of
                their six affiliate agencies.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">How to start</dt>
              <dd className="text-warm-700">
                Contact Brittany&rsquo;s Hope directly to confirm your agency
                is affiliated before doing anything else. Phone: 717-367-9614.
                Email: grants@brittanyshope.org.
              </dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">Faith requirement</dt>
              <dd className="text-warm-700">None stated publicly.</dd>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <dt className="font-medium text-ink">LGBTQ+ / single parents</dt>
              <dd className="text-warm-700">
                Not addressed publicly. Confirm with the organization directly.
              </dd>
            </div>
          </dl>
          <a
            href="https://brittanyshope.org/adoption-grants/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream-50"
          >
            Learn more at Brittany&rsquo;s Hope →
          </a>
        </div>

        {/* NOT A GRANT */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          Often confused for grants
        </h2>

        <div className="mt-6 space-y-6">
          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-serif text-xl text-ink">
              Abba Fund — zero-interest loans
            </h3>
            <p className="mt-3 text-warm-700 text-sm">
              The Abba Fund offers zero-interest adoption loans, not grants.
              Repayment is expected, typically over three years. Loan amounts
              run $6,000 to $8,000. Eligibility is limited to married Christian
              couples — single parents and LGBTQ+ families are not eligible
              through the general fund.
            </p>
            <a
              href="https://abbafund.org/application/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-teal-600 hover:text-teal-700"
            >
              Learn more about Abba Fund loans →
            </a>
          </div>

          <div className="rounded-lg border border-stone-400/40 p-5">
            <h3 className="font-serif text-xl text-ink">
              Dave Thomas Foundation — no family grants
            </h3>
            <p className="mt-3 text-warm-700 text-sm">
              The Dave Thomas Foundation does not offer direct grants to
              adoptive families. Their programs fund adoption caseworkers and
              employer benefit programs, not individual families. If you see
              a resource list pointing you to Dave Thomas Foundation as a
              grant source, that&rsquo;s outdated or inaccurate.
            </p>
          </div>
        </div>

        {/* STATE PROGRAMS */}
        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          State programs
        </h2>
        <p className="mt-4 text-warm-700">
          State adoption assistance programs are not grants in the traditional
          sense — they are ongoing monthly payments and one-time reimbursements
          for families who adopt children from the state foster care system with
          a special needs designation. Private, domestic infant, and
          international adoptions are generally not eligible.
        </p>

        <div className="mt-8 space-y-6">
          {[
            {
              state: "Ohio",
              details:
                "One of the most generous state programs in the country. One-time adoption grant of $10,000 for standard foster adoptions, $15,000 for foster-to-adopt, and $20,000 for special needs. Ohio residents only. Processed through the Ohio Department of Job and Family Services.",
            },
            {
              state: "Texas",
              details:
                "Monthly subsidy of $400 to $545 per month depending on the child's service level. Non-recurring reimbursement up to $1,200 per child for court costs and attorney fees. State employees and school employees receive a one-time benefit of up to $10,000 per child adopted from Texas child welfare. A newer income-based grant program (for household incomes up to $250,000) may also be available — verify current status with the Texas Comptroller's office.",
            },
            {
              state: "New York",
              details:
                "Monthly subsidy at 100% of the applicable foster care board rate. Specialized rate approximately $2,069/month; Exceptional approximately $3,137/month; Extraordinary approximately $3,817/month (2024-2025 rates). Subsidy continues to age 21. Contact the ACS Adoption/KinGAP Subsidy Information Line: 212-676-2825.",
            },
            {
              state: "California",
              details:
                "Adoption Assistance Program (AAP) provides a negotiated monthly rate, Medi-Cal coverage, and reimbursement of adoption expenses. Rates and eligibility depend on the child's needs. Agreement must be reached before finalization.",
            },
            {
              state: "Florida",
              details:
                "Monthly subsidy up to approximately $5,000 annually (negotiated based on child's needs). Non-recurring reimbursement up to $1,000 for attorney fees, court costs, travel, and health exams. State and school employees can receive a one-time benefit up to $10,000.",
            },
            {
              state: "Illinois",
              details:
                "Non-recurring reimbursement up to $2,250 per child for attorney fees, court costs, GAL fees, travel, and medical exams. Monthly subsidy up to the applicable DCFS foster family home rate. Medicaid included. Post-secondary education benefits: tuition waiver at Illinois public colleges for eligible youth.",
            },
          ].map(({ state, details }) => (
            <div key={state} className="border-t border-warm-300/40 pt-5">
              <h3 className="font-serif text-xl text-ink">{state}</h3>
              <p className="mt-2 text-warm-700 text-sm">{details}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-stone-400/40 bg-cream-100 px-5 py-5">
          <p className="text-sm text-warm-700">
            <strong className="text-ink">All state subsidy programs:</strong>{" "}
            require the child to be adopted from the state foster care system
            with a special needs designation. They do not apply to private
            domestic, domestic infant, or international adoptions. Contact your
            state&rsquo;s child welfare agency directly for current rates,
            since amounts are updated regularly.
          </p>
        </div>

        <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">
          How to approach this
        </h2>
        <p className="mt-5 text-warm-700">
          Apply to every grant you qualify for at the same time. Review cycles
          don&rsquo;t conflict with each other, and if you receive multiple
          awards, you keep all of them. Gift of Adoption, A Child Waits, and
          Help Us Adopt can realistically combine to $30,000 or more for a
          single adoption — on top of the federal tax credit.
        </p>
        <p className="mt-4 text-warm-700">
          Most grants require your home study before you can apply. Use the
          time before your home study is approved to prepare your documents
          and draft your personal statements so you can submit immediately
          after approval.
        </p>
        <p className="mt-4 text-warm-700">
          Grant funds typically go to your agency or attorney, not directly to
          you. This is an IRS requirement. Make sure your agency is expecting
          the payment and knows how to receive it before you request
          disbursement.
        </p>

        <div className="mt-10">
          <Link
            href="/guides/how-much-does-adoption-cost"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            ← Back to the full cost guide
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">
            New guides, policy changes, and the occasional founder note. No
            spam.
          </p>
          <NewsletterForm formId="guide-grants-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
