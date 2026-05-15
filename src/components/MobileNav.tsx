"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/guides", label: "Guides" },
  { href: "/cost-calculator", label: "Cost Calculator" },
  { href: "/profile-book", label: "Profile Book" },
  { href: "/about", label: "About" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Hamburger button — visible only on mobile */}
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg transition hover:bg-cream-200 sm:hidden"
      >
        <span className={`block h-0.5 w-5 bg-ink transition-all duration-200 ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`block h-0.5 w-5 bg-ink transition-all duration-200 ${open ? "opacity-0" : ""}`} />
        <span className={`block h-0.5 w-5 bg-ink transition-all duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-ink/20 backdrop-blur-sm sm:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-down menu */}
      <div
        className={`fixed inset-x-0 top-[57px] z-40 border-b border-warm-300/40 bg-cream-50/95 backdrop-blur-md transition-all duration-200 sm:hidden ${
          open ? "translate-y-0 opacity-100" : "-translate-y-4 pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="border-b border-warm-300/40 py-4 text-base text-ink hover:text-teal-700"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/start"
            className="mt-4 rounded-full bg-terracotta-500 px-5 py-3 text-center text-sm font-medium text-cream-50 transition hover:bg-terracotta-600"
          >
            Find your path
          </Link>
        </nav>
      </div>
    </>
  );
}
