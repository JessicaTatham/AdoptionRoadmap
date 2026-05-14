"use client";

import { useState } from "react";

type Answers = {
  whoYouAre: string;
  yourStory: string;
  specificMoment: string;
  dailyLife: string;
  hopes: string;
  toThemDirectly: string;
};

const QUESTIONS = [
  {
    key: "whoYouAre" as const,
    label: "Who are you?",
    prompt: "Describe yourself in 2–3 sentences — not a resume, but who you actually are. What do you do, what do you care about, what would your closest friend say about you?",
    placeholder: "I'm a landscape architect who spends weekends in the garden and takes too many photos of clouds. My friends would say I'm the person who remembers everyone's birthday and always shows up with food...",
    rows: 4,
  },
  {
    key: "yourStory" as const,
    label: "Your story",
    prompt: "How did you come to this point — whether that's a relationship story, your path to adoption, or what your life looks like now? 2–3 sentences.",
    placeholder: "Marco and I met at a tiny bookshop in 2016 — we both reached for the same book. We've been adopting the same taste in literature and disagreeing about it ever since...",
    rows: 4,
  },
  {
    key: "specificMoment" as const,
    label: "A specific moment",
    prompt: "Describe one real, specific moment or story that shows who you are. Not a summary — an actual scene. The more particular, the better.",
    placeholder: "Last fall my niece had a meltdown at a pumpkin patch because the 'perfect' pumpkin was too heavy to carry. We sat on the ground for twenty minutes weighing options until she found one that was both perfect AND liftable...",
    rows: 5,
  },
  {
    key: "dailyLife" as const,
    label: "Daily life",
    prompt: "What does a typical Saturday morning look like in your home? Help paint a concrete picture — sounds, smells, what actually happens.",
    placeholder: "Saturday mornings start with coffee and the garden, then the farmers market around 9. By noon we're usually making something elaborate for lunch that we didn't plan on making...",
    rows: 4,
  },
  {
    key: "hopes" as const,
    label: "Your hopes for the child",
    prompt: "What do you most hope for the child you'll raise? What will you make sure they always know? Be specific — not 'all the love in the world' but the actual things.",
    placeholder: "I want them to know they can change their mind — about what they like, who they are, what they want to do with their life. I want them to see the world before they decide what to think of it...",
    rows: 4,
  },
  {
    key: "toThemDirectly" as const,
    label: "To the expectant parent",
    prompt: "What would you like to say directly to the person reading this letter? What do you want her to know?",
    placeholder: "I've thought about you a lot. I don't know what's brought you to this moment, but I know it took courage to get here...",
    rows: 4,
  },
];

export function LetterAssistant({
  name,
  familyStructure,
  onAccept,
  onClose,
}: {
  name: string;
  familyStructure: "single" | "partnered";
  onAccept: (letter: string) => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"questions" | "generating" | "review">("questions");
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  function setAnswer(key: keyof Answers, value: string) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  const allAnswered = QUESTIONS.every((q) => (answers[q.key] ?? "").trim().length >= 5);

  async function generate() {
    setStep("generating");
    setError(null);
    try {
      const res = await fetch("/api/profile-book/letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, name, familyStructure }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setDraft(data.letter);
      setStep("review");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStep("questions");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center">
      <div className="flex h-[90vh] w-full max-w-2xl flex-col rounded-t-2xl bg-white sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div>
            <p className="font-serif text-lg text-ink">Letter assistant</p>
            <p className="text-xs text-warm-500">
              {step === "questions" && "Answer 6 questions — Claude will draft your letter"}
              {step === "generating" && "Writing your letter…"}
              {step === "review" && "Review and edit before adding to your book"}
            </p>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-warm-400 hover:bg-cream-100 hover:text-ink">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {step === "questions" && (
            <div className="space-y-6 px-6 py-6">
              {QUESTIONS.map((q, i) => (
                <div key={q.key}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-sm text-warm-400">{i + 1}</span>
                    <label className="font-medium text-ink">{q.label}</label>
                  </div>
                  <p className="mt-1 text-sm text-warm-600">{q.prompt}</p>
                  <textarea
                    value={answers[q.key] ?? ""}
                    onChange={(e) => setAnswer(q.key, e.target.value)}
                    rows={q.rows}
                    placeholder={q.placeholder}
                    className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-ink placeholder:text-warm-200 focus:border-ink focus:outline-none"
                  />
                </div>
              ))}

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
              )}
            </div>
          )}

          {step === "generating" && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="mb-5 h-10 w-10 animate-spin rounded-full border-4 border-stone-200 border-t-terracotta-500" />
              <p className="font-serif text-xl text-ink">Writing your letter…</p>
              <p className="mt-2 text-sm text-warm-500">Takes about 15 seconds.</p>
            </div>
          )}

          {step === "review" && (
            <div className="px-6 py-6">
              <p className="mb-3 text-sm text-warm-600">
                This is a draft — edit it until it sounds exactly like you before adding it to your book.
              </p>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={28}
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm leading-relaxed text-ink focus:border-ink focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-stone-200 px-6 py-4">
          {step === "questions" && (
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-warm-500">
                {QUESTIONS.filter((q) => (answers[q.key] ?? "").trim().length >= 5).length} / {QUESTIONS.length} answered
              </p>
              <button
                onClick={generate}
                disabled={!allAnswered}
                className="rounded-full bg-terracotta-500 px-6 py-2.5 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600 disabled:opacity-40"
              >
                Generate my letter →
              </button>
            </div>
          )}

          {step === "review" && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setStep("questions")}
                className="text-sm text-warm-500 hover:text-ink"
              >
                ← Back to questions
              </button>
              <div className="flex gap-3">
                <button
                  onClick={generate}
                  className="rounded-full border border-stone-400 px-4 py-2 text-sm text-warm-700 hover:border-ink hover:text-ink"
                >
                  Regenerate
                </button>
                <button
                  onClick={() => { onAccept(draft); onClose(); }}
                  className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-cream-50 hover:bg-warm-700"
                >
                  Add to my book
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
