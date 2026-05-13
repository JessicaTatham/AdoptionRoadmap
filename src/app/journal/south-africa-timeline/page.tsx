import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "South Africa Adoption Timeline",
  description: "A personal reference for the South Africa adoption process.",
};

const stages = [
  {
    number: 1,
    title: "Initial Application",
    body: "A short letter explaining why you want to adopt, plus basic information about yourself: income, household composition, living situation. If accepted, you are invited to orientation.",
  },
  {
    number: 2,
    title: "Orientation",
    body: "A 90-minute session that walks through the full process: paperwork, legal steps, waiting periods, and the emotional realities of adoptive parenting.",
  },
  {
    number: 3,
    title: "Paperwork and Medical",
    items: [
      "Letter explaining why you want to adopt",
      "Financial records",
      "Police affidavit",
      "Background check for all household members",
      "Letters of recommendation (one family member, one friend, one professional)",
      "Medical visit including HIV test",
    ],
  },
  {
    number: 4,
    title: "Screenings",
    body: "Two interview-style assessments to evaluate your readiness as an adoptive parent.",
  },
  {
    number: 5,
    title: "3-Day Workshop and Home Visit",
    body: "These happen around the same time, though the order may vary. The workshop runs 8am to 4pm for three consecutive weekdays, so you will need to take time off work. Topics include adoptive parenting, childhood trauma, and transracial families. The home visit is a separate assessment where a social worker comes to your home to evaluate your living environment.",
  },
  {
    number: 6,
    title: "Approval and Waiting for a Match",
    body: "Once approved, you wait for a child whose profile matches your specified criteria. When a match is found, you are called into the office and the child's case is presented to you. You can accept or decline.",
  },
  {
    number: 7,
    title: "Pre-Placement Visitation",
    body: "If you accept the match, a court date is scheduled. While waiting for it, you have visitations with the baby and are taught how to care for them by the Safety Parent, the foster family who has been looking after the child. You learn their routines, what they like, how to feed and settle them.",
  },
  {
    number: 8,
    title: "First Court Date",
    body: "The child is placed in your care. They are fully yours and cannot be removed. However, you cannot travel internationally with the child yet and cannot obtain a passport for them.",
  },
  {
    number: 9,
    title: "Waiting for Second Court Date",
    body: "This period can last up to two years. The child is yours in every practical sense but the adoption is not yet legally finalized. No international travel during this time.",
  },
  {
    number: 10,
    title: "Second Court Date",
    body: "The adoption is legally finalized. You can now obtain a passport for the child and travel internationally.",
  },
];

export default function SouthAfricaTimelinePage() {
  return (
    <article>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/journal" className="hover:text-ink">
              Journal
            </Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">
            Personal Reference
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            South Africa Adoption Timeline
          </h1>
          <p className="mt-6 text-lg text-warm-700">
            A personal reference based on information from my orientation. This
            is the process as I understand it so far, not official legal advice.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <ol className="space-y-12">
          {stages.map((stage) => (
            <li key={stage.number} className="border-t border-warm-300/40 pt-8">
              <div className="flex gap-6">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-200 font-serif text-sm text-warm-500">
                  {stage.number}
                </span>
                <div>
                  <h2 className="font-serif text-2xl tracking-tight text-ink">
                    {stage.title}
                  </h2>
                  {stage.body && (
                    <p className="mt-4 text-warm-700">{stage.body}</p>
                  )}
                  {stage.items && (
                    <ul className="mt-4 space-y-2 text-warm-700">
                      {stage.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 border-t border-warm-300/40 pt-10">
          <h2 className="font-serif text-2xl tracking-tight text-ink">
            Birth parent waiting periods
          </h2>
          <p className="mt-5 text-warm-700">
            These run in parallel with your process and affect when a child can
            be placed:
          </p>
          <ul className="mt-6 space-y-5 text-warm-700">
            <li>
              <strong className="text-ink">Birth mother:</strong> 60 days from
              when she relinquishes the child.
            </li>
            <li>
              <strong className="text-ink">Birth father:</strong> 60 days from
              when he is contacted.
            </li>
            <li>
              <strong className="text-ink">
                If the father cannot be located:
              </strong>{" "}
              A notice goes in a newspaper. He has 90 days to respond. If he is
              found on day 89, the 60-day clock starts from that point.
            </li>
            <li>
              <strong className="text-ink">Important:</strong> Once a
              parent&rsquo;s 60-day clock starts, it does not restart.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}
