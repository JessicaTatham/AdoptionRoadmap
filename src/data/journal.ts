export type JournalEntry = {
  slug: string;
  title: string;
  date: string;
  blurb: string;
};

export const journalEntries: JournalEntry[] = [
  {
    slug: "before-we-get-into-it",
    title: "Before we get into it",
    date: "May 13, 2026",
    blurb: "Why I'm writing this down.",
  },
  {
    slug: "orientation",
    title: "I took the first step. They spent 90 minutes trying to talk me out of it.",
    date: "May 13, 2026",
    blurb: "What orientation actually felt like.",
  },
];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((e) => e.slug === slug);
}
