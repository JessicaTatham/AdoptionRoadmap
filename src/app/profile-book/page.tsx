import type { Metadata } from "next";
import { ProfileBookBuilder } from "@/components/ProfileBookBuilder";

export const metadata: Metadata = {
  title: "Profile Book Builder",
  description:
    "Build your adoption profile book. Write each section, upload photos, choose your layout, and download a print-ready PDF.",
};

export default function ProfileBookPage() {
  return (
    <>
      <div className="border-b border-warm-300/40 bg-cream-100 px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Profile book builder
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-warm-700">
                Write each section, upload photos, pick a layout for each page,
                and download a print-ready PDF. Everything runs in your browser
                — nothing is uploaded anywhere.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-warm-500">
              <span>10 guided sections</span>
              <span>6 page layouts</span>
              <span>5 style themes</span>
              <span>Portrait or landscape</span>
              <span>PDF download</span>
            </div>
          </div>
        </div>
      </div>
      <ProfileBookBuilder />
    </>
  );
}
