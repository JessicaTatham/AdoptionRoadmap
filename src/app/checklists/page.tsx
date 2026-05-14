import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adoption checklists",
  description: "What to actually do in your first 30, 60, and 90 days.",
};

const checklists = [
  {
    period: "First 30 days",
    subtitle: "Getting oriented",
    items: [
      "Read the guides on all three adoption paths — understand the real differences before narrowing in",
      "Take the 15-minute Pathway Finder to see which path fits your situation",
      "Contact your state's child welfare agency to request information on foster care adoption",
      "Research 3–5 adoption agencies if you are considering domestic infant or international",
      "Order certified copies of your birth certificate and marriage/divorce certificates if applicable",
      "Check your employer's adoption benefits policy — call HR directly",
      "Open a separate savings account or spreadsheet to track adoption-related expenses",
      "Read at least one book written by an adult adoptee",
      "Find an adoption-competent therapist or support group in your area",
    ],
  },
  {
    period: "Days 31–60",
    subtitle: "Starting the process",
    items: [
      "Select an agency or state program and submit your initial application",
      "Schedule your medical physical and TB test",
      "Submit FBI fingerprint-based background check",
      "Request child abuse and neglect registry clearances for every state you have lived in for the past 5 years",
      "Begin gathering financial documents: last 2–3 years of tax returns, pay stubs, bank statements",
      "Alert your personal references that they will be contacted",
      "Begin writing your personal autobiography if required",
      "Start or enroll in your PRIDE or required pre-service training",
      "Research the adoption tax credit and plan when you will claim expenses",
      "Look into adoption grants and identify which ones you qualify for",
    ],
  },
  {
    period: "Days 61–90",
    subtitle: "Getting deeper in",
    items: [
      "Complete first home study interviews",
      "Schedule home study home visit and conduct a safety walkthrough: smoke detectors, locked medications, firearm storage",
      "Complete the Child Comfort Scale or openness profile with your agency",
      "Complete all required training hours",
      "Research open adoption and decide what level of openness you are comfortable with",
      "If pursuing international adoption: identify a Hague-accredited agency and begin USCIS I-800A or I-600A filing",
      "Apply to 2–3 adoption grants simultaneously",
      "Create a simple budget for total expected costs by path",
      "Ask your agency for their disruption policy in writing",
      "Build your support network: who will help when you get a placement call",
    ],
  },
];

export default function ChecklistsPage() {
  return (
    <>
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <span className="text-ink">Checklists</span>
          </nav>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Checklists
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-warm-700">
            What to actually do in your first 30, 60, and 90 days — in roughly the right order.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <p className="text-warm-600">
          These overlap with each other — some day-31 items depend on day-1 decisions.
          Use them as a guide, not a strict sequence.
        </p>

        <div className="mt-12 space-y-14">
          {checklists.map(({ period, subtitle, items }) => (
            <div key={period}>
              <div className="border-t-2 border-ink pt-6">
                <h2 className="font-serif text-2xl text-ink">{period}</h2>
                <p className="mt-1 text-warm-500">{subtitle}</p>
              </div>
              <ul className="mt-6 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded border border-stone-400/60" />
                    <span className="text-warm-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-warm-300/40 pt-8">
          <p className="text-warm-500">
            More detailed checklists for specific paths — foster care, domestic infant, and international — coming soon.
          </p>
        </div>
      </div>
    </>
  );
}
