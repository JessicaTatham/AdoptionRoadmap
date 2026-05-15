import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="font-serif text-6xl text-terracotta-500">404</p>
      <h1 className="mt-4 font-serif text-3xl tracking-tight text-ink">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-4 text-warm-600">
        You might have followed a broken link or mistyped the address.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-terracotta-500 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
        >
          Back to home
        </Link>
        <Link
          href="/guides"
          className="rounded-full border border-stone-400/60 px-6 py-3 text-sm text-ink transition hover:border-ink"
        >
          Browse guides
        </Link>
      </div>
    </div>
  );
}
