"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

type Props = {
  formId?: string;
};

export function NewsletterForm({ formId = "newsletter-email" }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }
      setStatus("success");
      setMessage(data.message ?? "You're on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Couldn't reach the server. Try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <p className="mt-8 font-serif text-lg italic text-warm-700">{message}</p>
    );
  }

  const submitting = status === "loading";

  return (
    <div className="mt-8">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
      >
        <label htmlFor={formId} className="sr-only">
          Email address
        </label>
        <input
          id={formId}
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={submitting}
          className="h-12 w-full rounded-full border border-stone-400/60 bg-cream-50 px-5 text-ink placeholder:text-warm-500 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:opacity-60 sm:w-80"
        />
        <button
          type="submit"
          disabled={submitting || !email}
          className="inline-flex h-12 items-center justify-center rounded-full bg-teal-600 px-6 text-sm font-medium text-cream-50 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Subscribe"}
        </button>
      </form>
      {status === "error" && message ? (
        <p className="mt-3 text-sm text-terracotta-600" role="alert">
          {message}
        </p>
      ) : null}
    </div>
  );
}
